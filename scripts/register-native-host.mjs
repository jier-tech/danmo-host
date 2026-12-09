#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { verifyLauncher } from './verify-native-launcher.mjs';

const HOST_NAME = 'com.danmo.host';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const gatewayDir = path.resolve(__dirname, '..');
const nativeHostDir = path.join(gatewayDir, 'native-host');
const bundledEntry = path.join(gatewayDir, 'dist', 'remote-gateway.cjs');
const compiledEntry = path.join(gatewayDir, 'dist', 'cli.js');
const cliEntry = fs.existsSync(bundledEntry) ? bundledEntry : compiledEntry;
const chromeRegistryKey = `Software\\Google\\Chrome\\NativeMessagingHosts\\${HOST_NAME}`;
const edgeRegistryKey = `Software\\Microsoft\\Edge\\NativeMessagingHosts\\${HOST_NAME}`;
const windowsManifest = path.join(nativeHostDir, `${HOST_NAME}.json`);
const windows = process.platform === 'win32';
const VALID_BROWSERS = new Set(['auto', 'chrome', 'chromium', 'brave', 'edge', 'arc', 'all']);
const EXTENSION_ORIGIN_RE = /^chrome-extension:\/\/[a-p]{32}\/$/;

function parseArgs(argv) {
  let extensionId = '';
  let browser = 'auto';
  let uninstall = false;
  let check = false;
  let verifyInstall = false;
  let replaceOrigins = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--uninstall') uninstall = true;
    else if (arg === '--check') check = true;
    else if (arg === '--verify-install') verifyInstall = true;
    else if (arg === '--replace-origins') replaceOrigins = true;
    else if (arg === '--extension-id' && argv[i + 1]) {
      extensionId = argv[i + 1].trim();
      i += 1;
    } else if (arg.startsWith('--extension-id=')) {
      extensionId = arg.slice('--extension-id='.length).trim();
    } else if (arg === '--browser' && argv[i + 1]) {
      browser = argv[i + 1].trim().toLowerCase();
      i += 1;
    } else if (arg.startsWith('--browser=')) {
      browser = arg.slice('--browser='.length).trim().toLowerCase();
    }
  }
  if (!VALID_BROWSERS.has(browser)) {
    throw new Error(`Unsupported --browser "${browser}". Expected one of: ${[...VALID_BROWSERS].join(', ')}.`);
  }
  return { extensionId, browser, uninstall, check, verifyInstall, replaceOrigins };
}

function getPosixBrowserSpecs() {
  const home = os.homedir();
  if (process.platform === 'darwin') {
    const appSupport = path.join(home, 'Library', 'Application Support');
    return [
      { id: 'chrome', profileDir: path.join(appSupport, 'Google', 'Chrome'), manifestPath: path.join(appSupport, 'Google', 'Chrome', 'NativeMessagingHosts', `${HOST_NAME}.json`), systemPath: `/Library/Google/Chrome/NativeMessagingHosts/${HOST_NAME}.json` },
      { id: 'chromium', profileDir: path.join(appSupport, 'Chromium'), manifestPath: path.join(appSupport, 'Chromium', 'NativeMessagingHosts', `${HOST_NAME}.json`), systemPath: `/Library/Application Support/Chromium/NativeMessagingHosts/${HOST_NAME}.json` },
      { id: 'brave', profileDir: path.join(appSupport, 'BraveSoftware', 'Brave-Browser'), manifestPath: path.join(appSupport, 'BraveSoftware', 'Brave-Browser', 'NativeMessagingHosts', `${HOST_NAME}.json`) },
      { id: 'edge', profileDir: path.join(appSupport, 'Microsoft Edge'), manifestPath: path.join(appSupport, 'Microsoft Edge', 'NativeMessagingHosts', `${HOST_NAME}.json`) },
      { id: 'arc', profileDir: path.join(appSupport, 'Arc', 'User Data'), manifestPath: path.join(appSupport, 'Arc', 'User Data', 'NativeMessagingHosts', `${HOST_NAME}.json`) }
    ];
  }
  const xdgConfig = process.env.XDG_CONFIG_HOME || path.join(home, '.config');
  return [
    { id: 'chrome', profileDir: path.join(xdgConfig, 'google-chrome'), manifestPath: path.join(xdgConfig, 'google-chrome', 'NativeMessagingHosts', `${HOST_NAME}.json`), systemPath: `/etc/opt/chrome/native-messaging-hosts/${HOST_NAME}.json` },
    { id: 'chromium', profileDir: path.join(xdgConfig, 'chromium'), manifestPath: path.join(xdgConfig, 'chromium', 'NativeMessagingHosts', `${HOST_NAME}.json`), systemPath: `/etc/chromium/native-messaging-hosts/${HOST_NAME}.json` },
    { id: 'brave', profileDir: path.join(xdgConfig, 'BraveSoftware', 'Brave-Browser'), manifestPath: path.join(xdgConfig, 'BraveSoftware', 'Brave-Browser', 'NativeMessagingHosts', `${HOST_NAME}.json`) },
    { id: 'edge', profileDir: path.join(xdgConfig, 'microsoft-edge'), manifestPath: path.join(xdgConfig, 'microsoft-edge', 'NativeMessagingHosts', `${HOST_NAME}.json`) }
  ];
}

function resolvePosixTargets(browser) {
  const specs = getPosixBrowserSpecs();
  if (browser === 'all') return specs;
  if (browser !== 'auto') {
    const match = specs.filter((s) => s.id === browser);
    if (match.length === 0) {
      throw new Error(`Browser "${browser}" is not applicable on ${process.platform}.`);
    }
    return match;
  }
  const detected = specs.filter((s) => fs.existsSync(s.profileDir));
  return detected.length > 0 ? detected : [specs[0]];
}

function resolveWindowsRegistryKeys(browser) {
  if (browser === 'edge') return [edgeRegistryKey];
  if (browser === 'all') return [chromeRegistryKey, edgeRegistryKey];
  if (browser === 'auto') {
    const keys = [chromeRegistryKey];
    const localAppData = process.env.LOCALAPPDATA;
    if (localAppData && fs.existsSync(path.join(localAppData, 'Microsoft', 'Edge'))) {
      keys.push(edgeRegistryKey);
    }
    return keys;
  }
  return [chromeRegistryKey];
}

function buildPosixLauncherPath(nodePath) {
  const home = os.homedir();
  const entries = [
    path.dirname(nodePath),
    ...(process.env.PATH || '').split(':'),
    ...(process.platform === 'darwin' ? ['/opt/homebrew/bin', '/opt/homebrew/sbin'] : []),
    '/usr/local/bin',
    path.join(home, '.local', 'bin'),
    path.join(home, '.cargo', 'bin'),
    path.join(home, '.volta', 'bin'),
    '/usr/bin',
    '/bin'
  ];
  const seen = new Set();
  const cleaned = [];
  for (const raw of entries) {
    const entry = raw.trim();
    if (!entry || entry.includes('\n') || entry.includes('\r') || seen.has(entry)) continue;
    seen.add(entry);
    cleaned.push(entry);
  }
  return cleaned.join(':');
}

function mergeAllowedOrigins(existingManifestPath, newExtensionId, replaceOrigins) {
  const targetOrigin = `chrome-extension://${newExtensionId}/`;
  if (replaceOrigins || !existingManifestPath || !fs.existsSync(existingManifestPath)) {
    return [targetOrigin];
  }
  try {
    const prev = JSON.parse(fs.readFileSync(existingManifestPath, 'utf8'));
    const existing = Array.isArray(prev?.allowed_origins)
      ? prev.allowed_origins.filter((o) => typeof o === 'string' && EXTENSION_ORIGIN_RE.test(o))
      : [];
    return [...new Set([...existing, targetOrigin])];
  } catch {
    return [targetOrigin];
  }
}

function uninstallHost(browser) {
  if (windows) {
    for (const key of browser === 'edge' ? [edgeRegistryKey] : [chromeRegistryKey, edgeRegistryKey]) {
      const regKey = `HKCU\\${key}`;
      try {
        execFileSync('reg', ['delete', regKey, '/f'], { stdio: 'inherit' });
      } catch {
        console.log(`[danmo-host] Registry key not found or already removed: ${regKey}`);
      }
    }
  } else {
    const targets = browser === 'auto' ? getPosixBrowserSpecs() : resolvePosixTargets(browser);
    for (const target of targets) {
      if (fs.existsSync(target.manifestPath)) {
        fs.unlinkSync(target.manifestPath);
        console.log(`[danmo-host] Removed manifest (${target.id}): ${target.manifestPath}`);
      }
    }
  }
  console.log('[danmo-host] Uninstall complete.');
}

function installHost(extensionId, browser, replaceOrigins) {
  if (!fs.existsSync(cliEntry)) {
    throw new Error(`Gateway bundle not found at ${cliEntry}. Ensure dist/remote-gateway.cjs exists.`);
  }

  fs.mkdirSync(nativeHostDir, { recursive: true });

  const nodePath = process.execPath;
  let launcherPath;

  if (windows) {
    launcherPath = path.join(nativeHostDir, 'run-gateway.cmd');
    const escapePercent = (value) => value.replaceAll('%', '%%');
    const cmdScript = `@echo off\r\nsetlocal DisableDelayedExpansion\r\n"${escapePercent(nodePath)}" "${escapePercent(cliEntry)}" --native\r\n`;
    fs.writeFileSync(launcherPath, cmdScript, 'utf8');
  } else {
    launcherPath = path.join(nativeHostDir, 'run-gateway.sh');
    const shellQuote = (value) => "'" + value.replaceAll("'", "'\"'\"'") + "'";
    const mergedPath = buildPosixLauncherPath(nodePath);
    const shScript =
      `#!/bin/sh\n` +
      `export PATH=${shellQuote(mergedPath)}:"$PATH"\n` +
      `exec ${shellQuote(nodePath)} ${shellQuote(cliEntry)} --native\n`;
    fs.writeFileSync(launcherPath, shScript, { mode: 0o755 });
    fs.chmodSync(launcherPath, 0o755);
  }

  if (windows) {
    const manifestPath = windowsManifest;
    const manifest = {
      name: HOST_NAME,
      description: 'Danmo Host — Local Lightweight Gateway (WebSocket + CLI Adapters + MCP Server)',
      path: launcherPath,
      type: 'stdio',
      allowed_origins: mergeAllowedOrigins(manifestPath, extensionId, replaceOrigins)
    };
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');

    const keys = resolveWindowsRegistryKeys(browser);
    console.log(`[danmo-host] Registered Windows Native Messaging Host (${HOST_NAME}):`);
    for (const key of keys) {
      const regKey = `HKCU\\${key}`;
      execFileSync('reg', ['add', regKey, '/ve', '/t', 'REG_SZ', '/d', manifestPath, '/f'], {
        stdio: 'inherit'
      });
      console.log(`  Registry : ${regKey}`);
    }
    console.log(`  Manifest : ${manifestPath}`);
    console.log(`  Launcher : ${launcherPath}`);
    console.log(`  Entry    : ${cliEntry}`);
  } else {
    const targets = resolvePosixTargets(browser);
    for (const target of targets) {
      fs.mkdirSync(path.dirname(target.manifestPath), { recursive: true });
      const manifest = {
        name: HOST_NAME,
        description: 'Danmo Host — Local Lightweight Gateway (WebSocket + CLI Adapters + MCP Server)',
        path: launcherPath,
        type: 'stdio',
        allowed_origins: mergeAllowedOrigins(target.manifestPath, extensionId, replaceOrigins)
      };
      fs.writeFileSync(target.manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
      console.log(`[danmo-host] Registered Native Messaging Host (${target.id}): ${target.manifestPath}`);
    }
    console.log(`[danmo-host] Launcher (PATH snapshot enabled): ${launcherPath}`);
    console.log(`[danmo-host] Entry: ${cliEntry}`);
  }
}

function findRegisteredManifest(browser) {
  if (!windows) {
    const targets = browser === 'auto' ? getPosixBrowserSpecs() : resolvePosixTargets(browser);
    for (const target of targets) {
      if (fs.existsSync(target.manifestPath)) return target.manifestPath;
      if (target.systemPath && fs.existsSync(target.systemPath)) return target.systemPath;
    }
    return undefined;
  }

  const regKeys = browser === 'edge' ? [edgeRegistryKey] : [chromeRegistryKey, edgeRegistryKey];
  for (const key of regKeys) {
    for (const hive of ['HKCU', 'HKLM']) {
      for (const view of ['32', '64']) {
        let result;
        try {
          result = execFileSync('reg.exe', ['query', `${hive}\\${key}`, '/ve', `/reg:${view}`], {
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
            windowsHide: true
          });
        } catch (err) {
          if (err.status === 1) continue;
          throw err;
        }
        const manifestPath = /^\s*[^\r\n]*?\s+REG_SZ\s+([^\r\n]+)/m.exec(result)?.[1]?.trim();
        if (manifestPath) return manifestPath;
        throw new Error(`Invalid registry value in ${hive}\\${key} (${view}-bit view). Expected a REG_SZ manifest path.`);
      }
    }
  }
}

async function checkHost(extensionId, browser) {
  const manifestPath = findRegisteredManifest(browser);
  if (!manifestPath) throw new Error(`Chrome Native Host (${HOST_NAME}) is not registered. Run the installer with your extension ID.`);
  if (!path.isAbsolute(manifestPath) || !fs.existsSync(manifestPath)) {
    throw new Error(`Registered manifest is missing or its path is invalid: ${manifestPath}`);
  }
  console.log(`[danmo-host] Registration OK: ${manifestPath}`);

  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  if (manifest.name !== HOST_NAME || manifest.type !== 'stdio' || typeof manifest.path !== 'string' || !manifest.path) {
    throw new Error('Native Host manifest has an invalid name, type or launcher path.');
  }
  if (!Array.isArray(manifest.allowed_origins) || !manifest.allowed_origins.includes(`chrome-extension://${extensionId}/`)) {
    throw new Error('Native Host manifest does not allow this extension ID. Re-run install with the ID shown in its side panel.');
  }
  console.log(`[danmo-host] Extension ID authorized: ${extensionId}`);

  const launcher = windows ? path.resolve(path.dirname(manifestPath), manifest.path) : manifest.path;
  if (!path.isAbsolute(launcher) || !fs.statSync(launcher, { throwIfNoEntry: false })?.isFile()) {
    throw new Error(`Native Host launcher is missing or its path is invalid: ${launcher}`);
  }
  const expectedLauncher = path.join(nativeHostDir, windows ? 'run-gateway.cmd' : 'run-gateway.sh');
  if (path.relative(expectedLauncher, launcher)) {
    throw new Error(`Chrome points to a different installation: ${launcher}. Re-run install from the directory you want to use.`);
  }
  await verifyLauncher(launcher);
  console.log('[danmo-host] Native handshake and local gateway health OK. In Chrome, click Verify and connect.');
}

try {
  const { extensionId, browser, uninstall, check, verifyInstall, replaceOrigins } = parseArgs(process.argv.slice(2));
  if (uninstall) uninstallHost(browser);
  else {
    if (!/^[a-p]{32}$/.test(extensionId)) {
      throw new Error('Provide the 32-character Chrome extension ID using --extension-id.');
    }
    if (!check) installHost(extensionId, browser, replaceOrigins);
    if (check || verifyInstall) await checkHost(extensionId, browser);
  }
} catch (err) {
  console.error(`[danmo-host] ${err.message}`);
  process.exitCode = 1;
}
