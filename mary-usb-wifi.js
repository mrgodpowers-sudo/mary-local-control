'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { cloudDir, codeRoot, dataRoot } = require('./mary-paths');

const port = Number(process.env.MARY_USB_WIFI_PORT || 3178);
const serialPort = process.env.MARY_SERIAL_PORT || 'COM7';
const particleCliCandidates = [
  path.join(codeRoot, 'node_modules', 'particle-cli', 'src', 'index.js'),
  path.join(dataRoot, '.particle-tools', 'node_modules', 'particle-cli', 'src', 'index.js')
];
const particleCli = particleCliCandidates.find((candidate) => fs.existsSync(candidate)) || '';
const pidPath = path.join(cloudDir, 'usb-wifi.pid');
let configuring = false;

const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Mary USB Wi-Fi Setup</title>
  <style>
    :root { color-scheme: dark; font-family: system-ui, sans-serif; }
    body { margin: 0; background: #101712; color: #eef7ef; }
    main { max-width: 600px; margin: 48px auto; padding: 24px; }
    section { background: #19251c; border: 1px solid #38513c; border-radius: 18px; padding: 24px; }
    h1 { margin-top: 0; }
    label { display: block; margin: 18px 0 7px; }
    select, input, button { box-sizing: border-box; width: 100%; padding: 12px; border-radius: 10px; font: inherit; }
    select, input { border: 1px solid #527359; background: #0f1711; color: #fff; }
    button { margin-top: 22px; border: 0; background: #77d486; color: #071109; font-weight: 700; cursor: pointer; }
    button:disabled { opacity: .55; cursor: wait; }
    .muted { color: #b5c8b8; line-height: 1.45; }
    #message { min-height: 1.5em; margin-top: 18px; white-space: pre-wrap; }
    .error { color: #ff9c9c; }
  </style>
</head>
<body>
  <main>
    <section>
      <h1>Configure Mary over USB</h1>
      <p class="muted">
        Select your 2.4 GHz home Wi-Fi network. Do not select a network ending
        in “5G”. The password is used once by Particle’s USB setup tool and is
        deleted immediately.
      </p>
      <form id="form">
        <label for="network">2.4 GHz Wi-Fi network</label>
        <select id="network" required><option>Loading saved networks…</option></select>
        <label for="security">Security</label>
        <select id="security">
          <option value="WPA2_AES">WPA2 AES (recommended)</option>
          <option value="WPA2_AES+TKIP">WPA2 AES + TKIP</option>
          <option value="WPA2_TKIP">WPA2 TKIP</option>
          <option value="WPA_AES">WPA AES</option>
          <option value="WPA_TKIP">WPA TKIP</option>
          <option value="NONE">Unsecured</option>
        </select>
        <label for="password">Wi-Fi password</label>
        <input id="password" type="password" autocomplete="current-password" required>
        <button id="submit" type="submit">Send Wi-Fi settings over USB</button>
      </form>
      <div id="message" role="status"></div>
    </section>
  </main>
  <script>
    const form = document.querySelector('#form');
    const network = document.querySelector('#network');
    const security = document.querySelector('#security');
    const password = document.querySelector('#password');
    const submit = document.querySelector('#submit');
    const message = document.querySelector('#message');

    function show(text, error = false) {
      message.textContent = text;
      message.className = error ? 'error' : '';
    }

    async function loadNetworks() {
      const response = await fetch('/api/networks', { cache: 'no-store' });
      const data = await response.json();
      network.innerHTML = '';
      for (const ssid of data.networks) {
        const option = document.createElement('option');
        option.value = ssid;
        option.textContent = ssid;
        network.appendChild(option);
      }
      if (!data.networks.length) {
        network.innerHTML = '<option value="">No saved networks found</option>';
      }
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      submit.disabled = true;
      show('Sending settings to Mary over USB…');
      try {
        const response = await fetch('/api/configure', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            network: network.value,
            security: security.value,
            password: password.value
          })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'USB setup failed');
        password.value = '';
        submit.textContent = 'Wi-Fi settings sent';
        show('Success. Keep USB connected and return to Codex.');
      } catch (error) {
        show(error.message, true);
        submit.disabled = false;
      }
    });

    loadNetworks().catch((error) => show(error.message, true));
  </script>
</body>
</html>`;

function sendJson(response, status, value) {
  const body = JSON.stringify(value);
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body)
  });
  response.end(body);
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    request.on('data', (chunk) => {
      size += chunk.length;
      if (size > 8192) {
        reject(new Error('Request is too large'));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch {
        reject(new Error('Invalid request'));
      }
    });
    request.on('error', reject);
  });
}

function savedNetworks() {
  return new Promise((resolve) => {
    const child = spawn('netsh.exe', ['wlan', 'show', 'profiles'], {
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'ignore']
    });
    let output = '';
    child.stdout.on('data', (chunk) => {
      output += chunk.toString('utf8');
    });
    child.on('close', () => {
      const networks = [];
      for (const line of output.split(/\r?\n/)) {
        const match = line.match(/All User Profile\s*:\s*(.+)$/i);
        if (!match) continue;
        const ssid = match[1].trim();
        if (/^MARY-/i.test(ssid) || /(?:^|[-_ ])5G(?:HZ)?$/i.test(ssid)) continue;
        if (!networks.includes(ssid)) networks.push(ssid);
      }
      resolve(networks);
    });
    child.on('error', () => resolve([]));
  });
}

function setSerialBaud(baud) {
  return new Promise((resolve) => {
    const child = spawn(
      'mode.com',
      [
        `${serialPort}:`,
        `BAUD=${baud}`,
        'PARITY=N',
        'DATA=8',
        'STOP=1'
      ],
      {
        windowsHide: true,
        stdio: 'ignore'
      }
    );
    child.on('close', resolve);
    child.on('error', resolve);
  });
}

async function enterListeningMode() {
  await setSerialBaud(9600);
  await new Promise((resolve) => setTimeout(resolve, 500));
  await setSerialBaud(28800);
  await new Promise((resolve) => setTimeout(resolve, 3500));
}

async function configureWifi(credentials) {
  const tempPath = path.join(
    os.tmpdir(),
    `mary-wifi-${process.pid}-${crypto.randomBytes(8).toString('hex')}.json`
  );

  fs.writeFileSync(tempPath, JSON.stringify(credentials), {
    mode: 0o600,
    flag: 'wx'
  });

  await enterListeningMode();

  return new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [
        particleCli,
        'serial',
        'wifi',
        '--port',
        serialPort,
        '--file',
        tempPath
      ],
      {
        cwd: codeRoot,
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'pipe']
      }
    );
    let output = '';
    let errors = '';
    const timer = setTimeout(() => {
      child.kill();
      reject(new Error('USB Wi-Fi setup timed out'));
    }, 45000);

    child.stdout.on('data', (chunk) => {
      output += chunk.toString('utf8');
    });
    child.stderr.on('data', (chunk) => {
      errors += chunk.toString('utf8');
    });
    child.on('error', reject);
    child.on('close', (code) => {
      clearTimeout(timer);
      if (code === 0 && /Done! Your device should now restart\./i.test(output)) {
        resolve();
        return;
      }
      const safeMessage = /timed out|listening mode/i.test(`${output}\n${errors}`)
        ? 'Mary left listening mode; put it back into listening mode and retry'
        : 'Particle USB Wi-Fi setup failed';
      reject(new Error(safeMessage));
    });
  }).finally(() => {
    try {
      fs.unlinkSync(tempPath);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  });
}

const server = http.createServer(async (request, response) => {
  try {
    if (request.method === 'GET' && request.url === '/') {
      response.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store'
      });
      response.end(page);
      return;
    }

    if (request.method === 'GET' && request.url === '/api/networks') {
      sendJson(response, 200, { networks: await savedNetworks() });
      return;
    }

    if (request.method === 'POST' && request.url === '/api/configure') {
      if (configuring) {
        sendJson(response, 409, { error: 'Wi-Fi setup is already running' });
        return;
      }

      const input = await readJsonBody(request);
      const credentials = {
        network: String(input.network || ''),
        security: String(input.security || ''),
        password: String(input.password || '')
      };
      const securityOptions = new Set([
        'NONE',
        'WPA2_AES',
        'WPA2_TKIP',
        'WPA2_AES+TKIP',
        'WPA_AES',
        'WPA_TKIP'
      ]);

      if (!credentials.network || credentials.network.length > 32) {
        throw new Error('Select a valid Wi-Fi network');
      }
      if (!securityOptions.has(credentials.security)) {
        throw new Error('Select a valid security type');
      }
      if (
        credentials.security !== 'NONE' &&
        (!credentials.password || credentials.password.length > 63)
      ) {
        throw new Error('Enter a valid Wi-Fi password');
      }

      configuring = true;
      try {
        await configureWifi(credentials);
        sendJson(response, 200, { configured: true });
      } finally {
        configuring = false;
      }
      return;
    }

    sendJson(response, 404, { error: 'Not found' });
  } catch (error) {
    sendJson(response, 500, { error: error.message || 'Unexpected error' });
  }
});

fs.mkdirSync(path.dirname(pidPath), { recursive: true });
fs.writeFileSync(pidPath, `${process.pid}\n`);

server.listen(port, '127.0.0.1', () => {
  console.log(`Mary USB Wi-Fi setup is available at http://127.0.0.1:${port}`);
});
