'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const root = __dirname;
const localDir = path.join(root, 'local-cloud');
const pidPath = path.join(localDir, 'control.pid');

fs.mkdirSync(localDir, { recursive: true });

const stdout = fs.openSync(path.join(localDir, 'control.out.log'), 'a');
const stderr = fs.openSync(path.join(localDir, 'control.err.log'), 'a');
const child = spawn(process.execPath, [path.join(root, 'mary-control.js')], {
  cwd: root,
  detached: true,
  stdio: ['ignore', stdout, stderr],
  windowsHide: true
});

fs.closeSync(stdout);
fs.closeSync(stderr);
fs.writeFileSync(pidPath, `${child.pid}\n`);
child.unref();

console.log(`Mary local controller started (PID ${child.pid}).`);
