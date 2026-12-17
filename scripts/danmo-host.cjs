#!/usr/bin/env node
'use strict';
// Standalone POSIX host manager. Also shipped inside the native gateway for offline SSH.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { spawn, spawnSync } = require('node:child_process');
const sleep = require('node:timers/promises').setTimeout;
const repo = 'jier-tech/danmo-host';
const bundle = 'remote-gateway.cjs';
const tagPattern = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const hashPattern = /^[a-f0-9]{16}$/;
const sha = data => crypto.createHash('sha256').update(data).digest('hex');
const home = path.join(os.homedir(), '.danmo-server');
const bin = path.join(os.homedir(), '.local', 'bin', 'danmo-host');
const fail = message => { throw new Error(message); };

function read(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (err) { if (err.code !== 'ENOENT') throw err; }
}

function atomic(file, data, mode = 0o600) {
  const tmp = file + '.' + crypto.randomUUID();
  try {
    fs.writeFileSync(tmp, data, { flag: 'wx', mode });
    fs.renameSync(tmp, file);
  } finally { fs.rmSync(tmp, { force: true }); }
}

async function download(url, max) {
  const res = await fetch(url, { signal: AbortSignal.timeout(25000), cache: 'no-store' });
  if (!res.ok || !res.body) fail('GitHub HTTP ' + res.status + ' · ' + url.split('/').pop());
  const chunks = [];
  let length = 0;
  for await (const chunk of res.body) {
    if ((length += chunk.length) > max) fail('GitHub asset too large');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

function validate(meta) {
  if (!meta || !tagPattern.test('v' + meta.version) || !Number.isInteger(meta.protocolVersion) ||
      !/^[a-f0-9]{64}$/.test(meta.sha256) || meta.hash !== meta.sha256.slice(0, 16) ||
      !Number.isInteger(meta.size) || meta.size <= 0 || meta.size > 16 * 1024 * 1024) fail('Invalid Host metadata');
  return meta;
}

async function release(tag = 'latest') {
  if (typeof tag !== 'string' || (!['latest', 'main'].includes(tag) && !tagPattern.test(tag))) fail('Expected vMAJOR.MINOR.PATCH, latest or main');
  const base = tag === 'main' ? 'https://raw.githubusercontent.com/' + repo + '/main/dist/' :
    'https://github.com/' + repo + '/releases/' + (tag === 'latest' ? 'latest/download/' : 'download/' + tag + '/');
  const raw = await download(base + 'remote-gateway.meta.json', 16384);
  const meta = validate(JSON.parse(raw));
  if (tagPattern.test(tag) && tag !== 'v' + meta.version) fail('Release version mismatch');
  if (tag !== 'main') {
    const sums = (await download(base + 'SHA256SUMS', 16384)).toString().split(/\r?\n/);
    if (!sums.includes(meta.sha256 + '  ' + bundle) ||
        !sums.includes(sha(raw) + '  remote-gateway.meta.json')) fail('Release checksum mismatch');
  }
  return { meta, base };
}

async function artifact(info) {
  const data = await download(info.base + bundle, info.meta.size);
  if (data.length !== info.meta.size || sha(data) !== info.meta.sha256) fail('Host checksum mismatch');
  return data;
}

function compatible(meta, client) {
  if (!client) return true;
  const [a, b] = client.version.split('.');
  const [x, y] = meta.version.split('.');
  return client.protocolVersion === meta.protocolVersion && a === x && (a !== '0' || b === y);
}

async function health(state) {
  if (!state || !Number.isInteger(state.pid) || state.pid <= 1 || !Number.isInteger(state.port) ||
      state.port < 1 || state.port > 65535 || !hashPattern.test(state.hash)) return;
  try {
    const res = await fetch('http://127.0.0.1:' + state.port + '/health', {
      signal: AbortSignal.timeout(1500), redirect: 'error'
    });
    const data = await res.json();
    if (res.ok && data.ok && data.status?.pid === state.pid && data.bundleHash === state.hash) return data.status;
  } catch {}
}

async function stop(state) {
  const status = await health(state);
  if (!status) fail('Cannot verify running process');
  if (status.activeSessions || status.activeDeployments) fail('Host busy · retry after active tasks finish');
  process.kill(state.pid, 'SIGTERM');
  for (let i = 0; i < 50; i++) {
    await sleep(100);
    try { process.kill(state.pid, 0); } catch (err) { if (err.code === 'ESRCH') return; }
    if (i > 2 && !await health(state)) return;
  }
  fail('Host did not stop');
}

async function launch(dir, meta, settings) {
  const file = path.join(dir, meta.hash, bundle);
  const stateFile = path.join(dir, 'state.json');
  const fd = fs.openSync(path.join(dir, 'server.log'), 'a', 0o600);
  const env = { ...process.env, DANMO_GATEWAY_TOKEN: settings.token };
  delete env.DANMO_HOST_REQUEST;
  env.PATH = [path.dirname(process.execPath), ...['.local/bin', '.cargo/bin', '.volta/bin', '.npm-global/bin',
    '.local/share/pnpm'].map(p => path.join(os.homedir(), p)), '/opt/homebrew/bin', '/usr/local/bin', env.PATH].join(path.delimiter);
  let child;
  try {
    child = spawn(process.execPath, [file, '--remote-server', '--host', '127.0.0.1',
      '--port', String(settings.port), '--idle-ms', String(settings.idleMs), '--state-file', stateFile,
      '--bundle-hash', meta.hash], { cwd: dir, detached: true, stdio: ['ignore', fd, fd], env, windowsHide: true });
  } finally { fs.closeSync(fd); }
  let error;
  child.on('error', e => { error = e; });
  child.unref();
  try {
    for (let i = 0; i < 100; i++) {
      await sleep(120);
      if (error) throw error;
      if (child.exitCode !== null || child.signalCode) break;
      const state = read(stateFile);
      if (state?.pid !== child.pid || state.hash !== meta.hash) continue;
      const status = await health(state);
      if (!status) continue;
      if (settings.fixed && state.port !== settings.port) fail('Configured port unavailable');
      if (state.token !== settings.token || status.version !== meta.version ||
          status.protocolVersion !== meta.protocolVersion) fail('Running Host version or protocol mismatch');
      return state;
    }
    fail('Host startup failed · check server.log');
  } catch (err) {
    if (child.pid && child.exitCode === null) {
      child.kill('SIGTERM');
      for (let i = 0; i < 30 && child.exitCode === null && !child.signalCode; i++) await sleep(100);
    }
    throw err;
  }
}

function installCli(dir) {
  const file = path.join(dir, 'danmo-host.cjs');
  if (file !== __filename) {
    if (fs.existsSync(file) && !fs.readFileSync(file, 'utf8').includes('// Standalone POSIX host manager.'))
      fail('Unmanaged danmo-host.cjs in target directory');
    atomic(file, fs.readFileSync(__filename), 0o700);
  }
  if (dir !== home || process.platform === 'win32') return;
  const marker = '# Danmo managed remote CLI\n';
  fs.mkdirSync(path.dirname(bin), { recursive: true });
  if (fs.existsSync(bin) && !fs.readFileSync(bin, 'utf8').includes(marker)) return;
  const quote = s => "'" + s.replaceAll("'", "'\\''") + "'";
  atomic(bin, '#!/bin/sh\n' + marker + 'exec ' + quote(process.execPath) + ' ' + quote(file) + ' "$@"\n', 0o700);
}

async function manage(opts) {
  const dir = opts.dir?.startsWith('~/') ? path.resolve(os.homedir(), opts.dir.slice(2)) : path.resolve(opts.dir || home);
  const action = opts.action;
  const configFile = path.join(dir, 'host.json');
  const stateFile = path.join(dir, 'state.json');
  const lock = path.join(dir, '.host.lock');
  const write = !['status', 'version', 'logs', 'check', 'probe'].includes(action);
  if (write) {
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    try { fs.writeFileSync(lock, String(process.pid), { flag: 'wx', mode: 0o600 }); }
    catch { fail('Host locked · check ' + lock); }
  }
  try {
    const config = read(configFile) || {};
    let state = read(stateFile);
    let status = await health(state);
    const busy = Boolean(status?.activeSessions || status?.activeDeployments);
    let current = config.current;
    function file(meta) {
      if (!hashPattern.test(meta?.hash)) fail('Invalid build hash');
      return path.join(dir, meta.hash, bundle);
    }
    function valid(meta) {
      const name = file(meta);
      return fs.existsSync(name) && fs.statSync(name).size === meta.size && sha(fs.readFileSync(name)) === meta.sha256;
    }
    if (status && current?.hash !== state.hash) {
      const name = file(state);
      const data = fs.readFileSync(name);
      current = validate({ version: status.version, protocolVersion: status.protocolVersion, hash: state.hash,
        size: data.length, sha256: sha(data) });
    }
    const report = () => ({ ok: true, current, previous: config.previous, pinned: !!config.pinned,
      running: !!status, busy, port: state?.port || config.port, serverDir: dir, nodeVersion: process.version });
    if (['status', 'version'].includes(action)) return report();
    if (action === 'logs') {
      const log = path.join(dir, 'server.log');
      const fd = fs.openSync(log, 'r');
      try {
        const size = fs.fstatSync(fd).size;
        const buf = Buffer.alloc(Math.min(8192, size));
        fs.readSync(fd, buf, 0, buf.length, size - buf.length);
        return { ...report(), logs: buf.toString().replaceAll(state?.token || config.token || '\0', '[redacted]') };
      } finally { fs.closeSync(fd); }
    }
    let meta = opts.meta;
    let source;
    if (['check', 'install', 'update'].includes(action) && !meta) {
      source = await release(opts.tag);
      meta = source.meta;
      if (action === 'check') return { ...report(), latest: meta, available: meta.hash !== current?.hash };
    }
    if (action === 'probe') {
      const keep = current && !opts.force && (config.pinned || opts.auto === false || busy);
      const chosen = keep ? current : meta;
      if (!compatible(chosen, opts.client)) fail('Incompatible remote Host · update or unpin first');
      const present = valid(chosen);
      if (!present && chosen.hash !== meta.hash) fail('Selected build missing or damaged · redeploy');
      const reuse = !!(status && present && state.hash === chosen.hash && !opts.force &&
        (!opts.port || opts.port === state.port) && config.current && fs.existsSync(path.join(dir, 'danmo-host.cjs')));
      return { ...report(), selected: chosen, bundlePresent: present, reuse, pid: state?.pid,
        token: reuse ? state.token : undefined, port: state?.port };
    }
    if (['pin', 'unpin'].includes(action)) {
      if (!config.current) fail('Deploy Host first');
      config.pinned = action === 'pin';
      atomic(configFile, JSON.stringify(config));
      return report();
    }
    if (state && !status && Number.isInteger(state.pid) && state.pid > 1) {
      try { process.kill(state.pid, 0); fail('Cannot verify existing Host PID · inspect state.json'); }
      catch (err) { if (err.code !== 'ESRCH') throw err; }
    }
    if (action === 'stop') {
      if (status) await stop(state);
      return { ok: true, running: false };
    }
    if (action === 'uninstall') {
      if (!opts.confirm) fail('Use uninstall --yes to confirm');
      if (!config.current) fail('No managed Host here');
      if (status) await stop(state);
      for (const item of [config.current, config.previous].filter(Boolean)) {
        if (valid(item)) fs.unlinkSync(file(item));
      }
      const manager = path.join(dir, 'danmo-host.cjs');
      if (fs.existsSync(manager) && fs.readFileSync(manager, 'utf8').includes('// Standalone POSIX host manager.')) fs.unlinkSync(manager);
      for (const name of ['host.json', 'state.json']) fs.rmSync(path.join(dir, name), { force: true });
      if (dir === home && fs.existsSync(bin) && fs.readFileSync(bin, 'utf8').includes('# Danmo managed remote CLI\n')) fs.unlinkSync(bin);
      return { ok: true, running: false, removed: true };
    }
    if (action === 'rollback') meta = config.previous;
    if (action === 'restart') meta = current;
    if (!meta) fail('No installed build for ' + action);
    validate(meta);
    if (!compatible(meta, opts.client)) fail('Incompatible Host version or protocol');
    if (opts.tag && tagPattern.test(opts.tag) && opts.tag !== 'v' + meta.version) fail('Release version mismatch');
    if ((action === 'install' || action === 'update') && (!opts.tag || opts.tag === 'latest') && current &&
        meta.version.localeCompare(current.version, 'en', { numeric: true }) < 0)
      fail('Stable release is older · specify an explicit version to downgrade');
    if (action === 'sync' && config.pinned && current?.hash !== meta.hash && !opts.force) fail('Host version locked');
    if (busy && (opts.force || action === 'restart' || meta.hash !== state.hash || (opts.port && opts.port !== state.port)))
      fail('Host busy · retry after active tasks finish');
    if (source && !valid(meta)) {
      fs.mkdirSync(path.dirname(file(meta)), { recursive: true, mode: 0o700 });
      atomic(file(meta), await artifact(source));
    }
    if (!valid(meta)) fail('Host checksum mismatch');
    if (spawnSync(process.execPath, ['--check', file(meta)], { windowsHide: true }).status !== 0) fail('Invalid gateway syntax');
    if (action === 'install' && opts.token && (state?.token || config.token) && opts.token !== (state?.token || config.token))
      fail('Existing Host uses a different token. Keep its token or use a separate directory.');
    const settings = {
      token: state?.token || config.token || opts.token || crypto.randomBytes(24).toString('hex'),
      port: opts.port || state?.port || config.port || 0,
      idleMs: config.idleMs ?? (action === 'install' ? 0 : 1800000),
      fixed: config.fixed ?? (action === 'install' && !!opts.port)
    };
    if (opts.port !== undefined && (!Number.isInteger(opts.port) || opts.port < 0 || opts.port > 65535)) fail('Invalid port');
    if (settings.port && (!Number.isInteger(settings.port) || settings.port < 1 || settings.port > 65535)) fail('Invalid port');
    const changed = current?.hash !== meta.hash;
    const restart = !status || changed || opts.force || action === 'restart' || settings.port !== state.port;
    const previous = changed ? current : config.previous;
    const pinned = action === 'rollback' || action === 'update' || (action === 'install' && !!opts.tag) ||
      (!opts.force && !!config.pinned);
    installCli(dir);
    if (restart && status) await stop(state);
    const old = state;
    try {
      if (restart) state = await launch(dir, meta, settings);
      atomic(configFile, JSON.stringify({ ...settings, port: state.port, current: meta, previous, pinned }));
    } catch (err) {
      if (restart && state !== old && await health(state)) await stop(state);
      if (restart && current && valid(current)) {
        const restored = await launch(dir, current, { ...settings, port: old?.port || config.port || 0 });
        atomic(configFile, JSON.stringify({ ...config, token: restored.token, port: restored.port, current, pinned: true }));
        fail(err.message + ' · restored ' + current.hash);
      }
      throw err;
    }
    if (changed && config.previous && ![current?.hash, meta.hash].includes(config.previous.hash)) {
      try { if (valid(config.previous)) fs.unlinkSync(file(config.previous)); } catch {}
    }
    return { ok: true, current: meta, previous, running: true, pinned, port: state.port,
      pid: state.pid, token: action === 'sync' ? state.token : undefined };
  } finally { if (write) fs.rmSync(lock, { force: true }); }
}

module.exports = { manage, release, artifact, compatible };
if (require.main === module) {
  const rpc = process.env.DANMO_HOST_REQUEST;
  async function main() {
    if (rpc) return manage(JSON.parse(Buffer.from(rpc, 'base64').toString()));
    const [action = 'status', arg] = process.argv.slice(2).filter(value => value !== '--json');
    const commands = ['install', 'version', 'status', 'check', 'update', 'restart', 'logs', 'rollback', 'pin', 'unpin', 'uninstall'];
    if (!commands.includes(action)) fail('danmo-host ' + commands.join(' | '));
    const tag = ['install', 'update', 'check'].includes(action) ? arg : undefined;
    const dir = process.env.DANMO_HOST_DIR || (action === 'install' ? home : __dirname);
    const result = await manage({ action, tag, dir, confirm: arg === '--yes',
      token: process.env.DANMO_GATEWAY_TOKEN, port: Number(process.env.DANMO_HOST_PORT || 0) });
    if (action === 'install') console.error('Listening on 127.0.0.1:' + result.port + '. Token stored in host.json (owner only).');
    return result;
  }
  main().then(result => {
    if (rpc) console.log('DANMO_RESULT:' + JSON.stringify(result));
    else if ('logs' in result) console.log(result.logs);
    else if (process.argv.includes('--json')) console.log(JSON.stringify(result, null, 2));
    else {
      const name = m => m ? 'v' + m.version + ' (' + m.hash + ')' : '—';
      console.log(result.removed ? 'Host removed' : [
        'Danmo Host ' + name(result.current), result.running ? 'running · 127.0.0.1:' + result.port : 'stopped',
        result.pinned && 'pinned', result.busy && 'busy', result.latest && 'GitHub ' + name(result.latest)
      ].filter(Boolean).join(' · '));
    }
  }).catch(err => {
    if (rpc) console.log('DANMO_RESULT:' + JSON.stringify({ ok: false, reason: err.message }));
    else console.error(err.message);
    process.exitCode = 1;
  });
}
