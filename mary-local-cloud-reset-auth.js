'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const cloudDir = path.join(root, 'local-cloud');
const configPath = path.join(root, '.mary-local-cloud.json');
const settingsPath = path.join(cloudDir, 'settings.json');
const pidPath = path.join(cloudDir, 'cloud.pid');

function unlinkIfPresent(filePath) {
  try {
    fs.unlinkSync(filePath);
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error;
    }
  }
}

function assertCloudIsStopped() {
  if (!fs.existsSync(pidPath)) {
    return;
  }

  const pid = Number.parseInt(fs.readFileSync(pidPath, 'utf8').trim(), 10);
  if (!Number.isInteger(pid)) {
    return;
  }

  try {
    process.kill(pid, 0);
    throw new Error(
      `Mary local cloud is still running as PID ${pid}. Stop it before rotating authentication.`
    );
  } catch (error) {
    if (error.code !== 'ESRCH') {
      throw error;
    }
  }
}

function main() {
  assertCloudIsStopped();

  const config = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, 'utf8'))
    : {};

  config.adminUsername ||= 'mary-local-admin';
  config.adminPassword = crypto.randomBytes(32).toString('base64url');

  fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, {
    mode: 0o600
  });

  // These two databases contain only local cloud user/authentication state.
  // Device identities, device keys, firmware, and the trusted server key are
  // deliberately preserved.
  unlinkIfPresent(path.join(cloudDir, 'data', 'db', 'users.db'));
  unlinkIfPresent(path.join(cloudDir, 'data', 'db', 'organizations.db'));
  unlinkIfPresent(settingsPath);
  unlinkIfPresent(path.join(cloudDir, 'logs', 'cloud.out.log'));
  unlinkIfPresent(path.join(cloudDir, 'logs', 'cloud.err.log'));
  unlinkIfPresent(pidPath);

  console.log('Rotated Mary local-cloud authentication and removed private diagnostic logs.');
  console.log('Preserved all device data and server cryptographic keys.');
}

main();
