'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { cloudDir: CLOUD_DIR, codeRoot: ROOT, dataRoot } = require('./mary-paths');

const CONFIG_PATH = path.join(dataRoot, '.mary-local-cloud.json');
const SETTINGS_PATH = path.join(CLOUD_DIR, 'settings.json');
const PRELOAD_PATH = path.join(ROOT, 'mary-local-api-loopback.js');
const SERVER_MAIN = require.resolve('@brewskey/spark-server/dist/main.js');

function privateIPv4Candidates() {
  const output = [];

  for (const [name, entries] of Object.entries(os.networkInterfaces())) {
    if (/vethernet|virtual|hyper-v|wsl|default switch|loopback/i.test(name)) {
      continue;
    }

    for (const entry of entries || []) {
      if (entry.family !== 'IPv4' || entry.internal) {
        continue;
      }

      const address = entry.address;
      const isPrivate =
        address.startsWith('10.') ||
        address.startsWith('192.168.') ||
        /^172\.(1[6-9]|2\d|3[01])\./.test(address);

      if (isPrivate) {
        output.push({ name, address });
      }
    }
  }

  return output;
}

function chooseLanAddress(savedAddress) {
  const explicit = process.env.MARY_LAN_IP;
  const candidates = privateIPv4Candidates();

  if (explicit && net.isIPv4(explicit)) {
    return explicit;
  }

  if (savedAddress && candidates.some((item) => item.address === savedAddress)) {
    return savedAddress;
  }

  const ethernet = candidates.find(
    (item) => /^ethernet$/i.test(item.name) && item.address.startsWith('192.168.')
  );
  if (ethernet) {
    return ethernet.address;
  }

  const homeLan = candidates.find((item) => item.address.startsWith('192.168.'));
  if (homeLan) {
    return homeLan.address;
  }

  if (candidates.length === 1) {
    return candidates[0].address;
  }

  const choices = candidates.map((item) => `${item.name}: ${item.address}`);
  throw new Error(
    'Unable to select the home-network address safely. Set MARY_LAN_IP to ' +
      `the correct IPv4 address. Candidates: ${choices.join(', ') || 'none'}`
  );
}

function loadOrCreateConfig() {
  let config = {};

  if (fs.existsSync(CONFIG_PATH)) {
    config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  }

  config.adminUsername ||= 'mary-local-admin';
  config.adminPassword ||= crypto.randomBytes(24).toString('base64url');
  config.lanAddress = chooseLanAddress(config.lanAddress);
  config.apiPort ||= 8080;
  config.devicePort ||= 5683;

  fs.writeFileSync(CONFIG_PATH, `${JSON.stringify(config, null, 2)}\n`, {
    mode: 0o600
  });

  return config;
}

function writeSettings(config) {
  fs.mkdirSync(CLOUD_DIR, { recursive: true });

  const settings = {
    DEFAULT_ADMIN_USERNAME: config.adminUsername,
    DEFAULT_ADMIN_PASSWORD: config.adminPassword,
    ACCESS_TOKEN_LIFETIME: 31536000,
    ALLOW_DEVICE_TO_PROVIDE_PEM: true,
    SHOW_VERBOSE_DEVICE_LOGS: false,
    TCP_DEVICE_SERVER_CONFIG: {
      HOST: config.lanAddress,
      PORT: config.devicePort,
      ENABLE_SYSTEM_FIRWMARE_AUTOUPDATES: false
    },
    EXPRESS_SERVER_CONFIG: {
      PORT: config.apiPort,
      SSL_CERTIFICATE_FILEPATH: null,
      SSL_PRIVATE_KEY_FILEPATH: null,
      USE_SSL: false
    },
    DB_CONFIG: {
      DB_TYPE: 'nedb',
      PATH: path.join(CLOUD_DIR, 'data', 'db')
    }
  };

  fs.writeFileSync(SETTINGS_PATH, `${JSON.stringify(settings, null, 2)}\n`, {
    mode: 0o600
  });
}

function main() {
  const config = loadOrCreateConfig();
  writeSettings(config);

  console.log(`Mary local cloud device endpoint: ${config.lanAddress}:${config.devicePort}`);
  console.log(`Mary local cloud API: http://127.0.0.1:${config.apiPort}`);
  console.log('Device OS auto-updates: disabled');

  const existingNodeOptions = process.env.NODE_OPTIONS
    ? `${process.env.NODE_OPTIONS} `
    : '';

  const child = spawn(process.execPath, [SERVER_MAIN], {
    cwd: CLOUD_DIR,
    env: {
      ...process.env,
      LOG_LEVEL: process.env.LOG_LEVEL || 'warn',
      NODE_OPTIONS: `${existingNodeOptions}--require=${PRELOAD_PATH}`,
      NODE_PORT: String(config.apiPort)
    },
    // The upstream server prints its full settings object and HTTP bodies to
    // stdout even at reduced log levels. Discard that stream because it can
    // contain local authentication secrets. Keep stderr for actionable errors.
    stdio: ['inherit', 'ignore', 'inherit'],
    windowsHide: true
  });

  const forwardSignal = (signal) => {
    if (!child.killed) {
      child.kill(signal);
    }
  };

  process.on('SIGINT', () => forwardSignal('SIGINT'));
  process.on('SIGTERM', () => forwardSignal('SIGTERM'));

  child.on('exit', (code, signal) => {
    if (signal) {
      console.error(`Mary local cloud stopped by ${signal}`);
      process.exitCode = 1;
      return;
    }
    process.exitCode = code ?? 1;
  });
}

main();
