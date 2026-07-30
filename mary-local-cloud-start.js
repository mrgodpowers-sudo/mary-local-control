'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const root = __dirname;
const cloudDir = path.join(root, 'local-cloud');
const logsDir = path.join(cloudDir, 'logs');
const pidPath = path.join(cloudDir, 'cloud.pid');

fs.mkdirSync(logsDir, { recursive: true });

const stdout = fs.openSync(path.join(logsDir, 'cloud.out.log'), 'a');
const stderr = fs.openSync(path.join(logsDir, 'cloud.err.log'), 'a');

const child = spawn(process.execPath, [path.join(root, 'mary-local-cloud.js')], {
  cwd: root,
  detached: true,
  stdio: ['ignore', stdout, stderr],
  windowsHide: true
});

fs.closeSync(stdout);
fs.closeSync(stderr);
fs.writeFileSync(pidPath, `${child.pid}\n`);
child.unref();

console.log(`Mary local cloud started (PID ${child.pid}).`);
