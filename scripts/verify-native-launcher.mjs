import { spawn } from 'node:child_process';
import path from 'node:path';

function nativeFrame(message) {
  const body = Buffer.from(JSON.stringify(message));
  const header = Buffer.alloc(4);
  header.writeUInt32LE(body.length);
  return Buffer.concat([header, body]);
}

function readHandshake(child, exited) {
  return new Promise((resolve, reject) => {
    let buffer = Buffer.alloc(0);
    const timeout = setTimeout(() => finish(new Error('Native handshake timed out.')), 6_000);
    const finish = (error, gateway) => {
      clearTimeout(timeout);
      child.stdout.off('data', onData);
      if (error) reject(error);
      else resolve(gateway);
    };
    const onData = (chunk) => {
      buffer = Buffer.concat([buffer, chunk]);
      if (buffer.length < 4) return;
      const length = buffer.readUInt32LE();
      if (length < 1 || length > 1024 * 1024) {
        finish(new Error('Launcher returned an invalid Native Messaging frame.'));
        return;
      }
      if (buffer.length < 4 + length) return;
      try {
        const message = JSON.parse(buffer.subarray(4, 4 + length).toString('utf8'));
        if (message.type !== 'gateway.ready') throw new Error(message.message ?? 'Expected gateway.ready.');
        finish(null, message.gateway);
      } catch (err) {
        finish(err);
      }
    };
    child.stdout.on('data', onData);
    exited.then((detail) => finish(new Error(detail)));
  });
}

export async function verifyLauncher(launcher) {
  const windows = process.platform === 'win32';
  const child = spawn(
    windows ? process.env.ComSpec || 'cmd.exe' : launcher,
    windows ? ['/d', '/c', 'run-gateway.cmd'] : [],
    {
      cwd: path.dirname(launcher),
      env: { ...process.env, EX_AGENT_IDLE_MS: '5000' },
      windowsHide: true
    }
  );
  let stderr = '';
  child.stderr.setEncoding('utf8').on('data', (chunk) => {
    stderr = (stderr + chunk).slice(-3000);
  });
  // Early process exit is also reported through the handshake promise.
  child.stdin.on('error', () => {});
  const exited = new Promise((resolve) => {
    child.once('error', (err) => resolve(err.message));
    child.once('close', (code, signal) => resolve(`Launcher exited before the handshake (${signal ?? code}).`));
  });

  try {
    const handshake = readHandshake(child, exited);
    child.stdin.write(nativeFrame({ type: 'ignite' }));
    const gateway = await handshake;
    const port = gateway?.port;
    if (!Number.isInteger(port) || port < 1 || port > 65535 ||
        gateway.healthUrl !== `http://127.0.0.1:${port}/health`) {
      throw new Error('Native Host returned an invalid local gateway health URL.');
    }
    const response = await fetch(gateway.healthUrl, { signal: AbortSignal.timeout(3_000) });
    if (!response.ok || (await response.json()).ok !== true) {
      throw new Error(`Gateway health check failed (HTTP ${response.status}).`);
    }
  } catch (err) {
    throw new Error(stderr.trim() ? `${err.message}\n${stderr.trim()}` : err.message);
  } finally {
    child.stdin.end(nativeFrame({ type: 'shutdown' }));
    const killTimer = setTimeout(() => child.kill(), 2_000);
    await exited;
    clearTimeout(killTimer);
  }
}
