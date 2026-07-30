'use strict';

const { execFile } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const cloudDir = path.join(root, 'local-cloud');
const logPath = path.join(cloudDir, 'logs', 'cloud-watch.jsonl');
const pidPath = path.join(cloudDir, 'cloud-watch.pid');
const dbDir = path.join(cloudDir, 'data', 'db');
const watchedDatabases = ['deviceAttributes.db', 'deviceKeys.db'];
const durationMs = Number(process.env.MARY_WATCH_DURATION_MS || 10 * 60 * 1000);
const startedAt = Date.now();
const observedConnections = new Set();
const observedSizes = new Map();
let netstatRunning = false;

fs.mkdirSync(path.dirname(logPath), { recursive: true });
fs.writeFileSync(logPath, '');
fs.writeFileSync(pidPath, `${process.pid}\n`);

function record(event, details = {}) {
  fs.appendFileSync(
    logPath,
    `${JSON.stringify({ time: new Date().toISOString(), event, ...details })}\n`
  );
}

function readDatabaseSizes() {
  for (const filename of watchedDatabases) {
    const filePath = path.join(dbDir, filename);
    const size = fs.existsSync(filePath) ? fs.statSync(filePath).size : 0;
    const previous = observedSizes.get(filename);

    if (previous === undefined) {
      observedSizes.set(filename, size);
      continue;
    }

    if (size !== previous) {
      observedSizes.set(filename, size);
      record('device-database-changed', { filename, previousSize: previous, size });
    }
  }
}

function inspectConnections() {
  if (netstatRunning) {
    return;
  }

  netstatRunning = true;
  execFile('netstat.exe', ['-ano', '-p', 'tcp'], { windowsHide: true }, (error, stdout) => {
    netstatRunning = false;
    if (error) {
      record('netstat-error', { code: error.code ?? null });
      return;
    }

    for (const rawLine of stdout.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line.includes(':5683') || /\bLISTENING\b/.test(line)) {
        continue;
      }

      const fields = line.split(/\s+/);
      const connection = {
        protocol: fields[0] || null,
        local: fields[1] || null,
        remote: fields[2] || null,
        state: fields[3] || null
      };
      const key = JSON.stringify(connection);
      if (!observedConnections.has(key)) {
        observedConnections.add(key);
        record('cloud-port-connection', connection);
      }
    }
  });
}

function finish(reason) {
  clearInterval(connectionTimer);
  clearInterval(databaseTimer);
  record('watch-finished', { reason });
  try {
    fs.unlinkSync(pidPath);
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw error;
    }
  }
  process.exit(0);
}

record('watch-started', { durationSeconds: Math.round(durationMs / 1000) });
readDatabaseSizes();
inspectConnections();

const connectionTimer = setInterval(inspectConnections, 250);
const databaseTimer = setInterval(readDatabaseSizes, 500);
const stopTimer = setTimeout(() => finish('timeout'), durationMs);

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    clearTimeout(stopTimer);
    finish(signal);
  });
}
