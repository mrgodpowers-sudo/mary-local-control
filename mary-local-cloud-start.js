'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { cloudDir, codeRoot } = require('./mary-paths');

const logsDir = path.join(cloudDir, 'logs');
const pidPath = path.join(cloudDir, 'cloud.pid');

fs.mkdirSync(logsDir, { recursive: true });

const stdout = fs.openSync(path.join(logsDir, 'cloud.out.log'), 'a');
const stderr = fs.openSync(path.join(logsDir, 'cloud.err.log'), 'a');

const child = spawn(process.execPath, [path.join(codeRoot, 'mary-local-cloud.js')], {
  cwd: codeRoot,
  detached: true,
  stdio: ['ignore', stdout, stderr],
  windowsHide: true
});

fs.closeSync(stdout);
fs.closeSync(stderr);
fs.writeFileSync(pidPath, `${child.pid}\n`);
child.unref();

console.log(`Mary local cloud started (PID ${child.pid}).`);
