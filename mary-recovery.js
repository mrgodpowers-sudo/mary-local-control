'use strict';

const crypto = require('crypto');
const http = require('http');
const os = require('os');

const MARY_HOST = '192.168.0.1';
const PORT = Number(process.env.MARY_RECOVERY_PORT || 3177);
const EXPLICIT_LOCAL_ADDRESS = process.env.MARY_LOCAL_ADDRESS || '';

function candidateLocalAddresses() {
  const candidates = [];

  for (const [name, addresses] of Object.entries(os.networkInterfaces())) {
    for (const address of addresses || []) {
      if (
        address.family === 'IPv4' &&
        !address.internal &&
        address.address.startsWith('192.168.0.')
      ) {
        candidates.push({
          name,
          address: address.address,
          preferred: /wi-?fi|wireless|wlan/i.test(name),
        });
      }
    }
  }

  return candidates.sort((a, b) => Number(b.preferred) - Number(a.preferred));
}

function localAddress() {
  if (EXPLICIT_LOCAL_ADDRESS) return EXPLICIT_LOCAL_ADDRESS;

  const candidates = candidateLocalAddresses();
  const wireless = candidates.find((candidate) => candidate.preferred);
  if (wireless) return wireless.address;

  throw new Error(
    'No Mary Wi-Fi address was found. Connect to MARY-XXXXXX and restart this helper.'
  );
}

function maryRequest(path, options = {}) {
  const body = options.body || '';

  return new Promise((resolve, reject) => {
    const request = http.request(
      {
        hostname: MARY_HOST,
        port: 80,
        path,
        method: options.method || 'GET',
        localAddress: localAddress(),
        timeout: 10_000,
        headers: body
          ? {
              'Content-Type':
                options.contentType || 'application/x-www-form-urlencoded',
              'Content-Length': Buffer.byteLength(body),
            }
          : {},
      },
      (response) => {
        const chunks = [];
        response.on('data', (chunk) => chunks.push(chunk));
        response.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8');
          if (response.statusCode < 200 || response.statusCode >= 300) {
            reject(
              new Error(
                `Mary returned HTTP ${response.statusCode}: ${text.slice(0, 160)}`
              )
            );
            return;
          }
          resolve(text);
        });
      }
    );

    request.on('timeout', () => request.destroy(new Error('Mary request timed out')));
    request.on('error', reject);
    if (body) request.write(body);
    request.end();
  });
}

function parseJson(text, label) {
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`${label} returned an unexpected response`);
  }
}

function scanItems(scanResponse) {
  if (Array.isArray(scanResponse)) return scanResponse;
  if (Array.isArray(scanResponse.scans)) return scanResponse.scans;
  return [];
}

function base64url(buffer) {
  return buffer
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function stripLeadingZeros(buffer) {
  let firstNonZero = 0;
  while (firstNonZero < buffer.length - 1 && buffer[firstNonZero] === 0) {
    firstNonZero += 1;
  }
  return buffer.subarray(firstNonZero);
}

function encryptPassword(publicKeyResponse, password) {
  const keyBlob = publicKeyResponse && publicKeyResponse.b;
  if (typeof keyBlob !== 'string' || keyBlob.length < 324) {
    throw new Error('Mary returned an invalid public key');
  }

  // These offsets are the ones used by both official Mary Android versions.
  const modulus = stripLeadingZeros(Buffer.from(keyBlob.slice(56, 314), 'hex'));
  const exponent = stripLeadingZeros(Buffer.from(keyBlob.slice(318, 324), 'hex'));
  const publicKey = crypto.createPublicKey({
    key: {
      kty: 'RSA',
      n: base64url(modulus),
      e: base64url(exponent),
    },
    format: 'jwk',
  });

  return crypto
    .publicEncrypt(
      {
        key: publicKey,
        padding: crypto.constants.RSA_PKCS1_PADDING,
      },
      Buffer.from(password, 'utf8')
    )
    .toString('hex');
}

function sendJson(response, status, value) {
  const body = JSON.stringify(value);
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
  });
  response.end(body);
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    request.on('data', (chunk) => {
      size += chunk.length;
      if (size > 16_384) {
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

const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Mary Recovery</title>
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
      <h1>Connect Mary to Wi-Fi</h1>
      <p class="muted">
        This page runs only on your computer. Your Wi-Fi password is encrypted
        with Mary's temporary public key and is never saved.
      </p>
      <form id="form">
        <label for="network">2.4 GHz Wi-Fi network</label>
        <select id="network" required><option>Scanning…</option></select>
        <label for="password">Wi-Fi password</label>
        <input id="password" type="password" autocomplete="current-password" required>
        <button id="submit" type="submit">Configure and connect Mary</button>
      </form>
      <div id="message" role="status"></div>
    </section>
  </main>
  <script>
    const network = document.querySelector('#network');
    const password = document.querySelector('#password');
    const form = document.querySelector('#form');
    const submit = document.querySelector('#submit');
    const message = document.querySelector('#message');
    let networks = [];

    function show(text, error = false) {
      message.textContent = text;
      message.className = error ? 'error' : '';
    }

    async function load() {
      try {
        const response = await fetch('/api/status', { cache: 'no-store' });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Unable to reach Mary');
        networks = data.networks;
        network.innerHTML = '';
        for (const item of networks) {
          const option = document.createElement('option');
          option.value = item.ssid;
          option.textContent = item.ssid + ' (' + item.rssi + ' dBm)';
          network.appendChild(option);
        }
        show('Mary found. Device ID: ' + data.deviceId);
      } catch (error) {
        network.innerHTML = '<option>Mary not found</option>';
        show(error.message, true);
      }
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const selected = networks.find((item) => item.ssid === network.value);
      if (!selected) return show('Select a Wi-Fi network.', true);

      submit.disabled = true;
      show('Encrypting the password and configuring Mary…');
      try {
        const response = await fetch('/api/configure', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ssid: selected.ssid,
            sec: selected.sec,
            ch: selected.ch,
            password: password.value,
          }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Setup failed');
        password.value = '';
        submit.textContent = 'Configuration sent';
        show(
          'Configuration sent. Mary should stop blinking blue, then blink green while joining Wi-Fi, and finally breathe cyan when connected to Particle Cloud. If Mary returns to dark-blue blinking, reconnect to MARY-XXXXXX and reload this page to retry.'
        );
      } catch (error) {
        show(error.message, true);
        submit.disabled = false;
      }
    });

    load();
  </script>
</body>
</html>`;

const server = http.createServer(async (request, response) => {
  try {
    if (request.method === 'GET' && request.url === '/') {
      response.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      response.end(page);
      return;
    }

    if (request.method === 'GET' && request.url === '/api/status') {
      const [identityText, scanText] = await Promise.all([
        maryRequest('/device-id'),
        maryRequest('/scan-ap'),
      ]);
      const identity = parseJson(identityText, 'Device identity');
      const networks = scanItems(parseJson(scanText, 'Wi-Fi scan'))
        .filter((item) => typeof item.ssid === 'string' && item.ssid)
        .map((item) => ({
          ssid: item.ssid,
          rssi: Number(item.rssi),
          sec: Number(item.sec),
          ch: Number(item.ch),
        }));

      sendJson(response, 200, {
        deviceId: String(identity.id || '').toLowerCase(),
        claimedFlag: String(identity.c || '0'),
        networks,
      });
      return;
    }

    if (request.method === 'POST' && request.url === '/api/configure') {
      const input = await readJsonBody(request);
      const ssid = String(input.ssid || '');
      const password = String(input.password || '');
      const sec = Number(input.sec);
      const ch = Number(input.ch);

      if (!ssid || ssid.length > 32 || !password || password.length > 63) {
        throw new Error('Enter a valid Wi-Fi network and password');
      }
      if (!Number.isFinite(sec) || !Number.isFinite(ch)) {
        throw new Error('The selected Wi-Fi network is invalid');
      }

      const scan = scanItems(
        parseJson(await maryRequest('/scan-ap'), 'Wi-Fi scan')
      );
      const selected = scan.find(
        (item) =>
          item.ssid === ssid &&
          Number(item.sec) === sec &&
          Number(item.ch) === ch
      );
      if (!selected) {
        throw new Error('That Wi-Fi network is no longer visible; refresh and retry');
      }

      const publicKeyResponse = parseJson(
        await maryRequest('/public-key'),
        'Public key'
      );
      const encryptedPassword = encryptPassword(publicKeyResponse, password);
      const configurePayload = JSON.stringify({
        idx: 0,
        ssid,
        sec,
        ch,
        pwd: encryptedPassword,
      });
      const configureResult = parseJson(
        await maryRequest('/configure-ap', {
          method: 'POST',
          body: configurePayload,
        }),
        'Wi-Fi configuration'
      );

      if (Number(configureResult.r) !== 0) {
        throw new Error(`Mary rejected the Wi-Fi configuration (${configureResult.r})`);
      }

      const connectResult = parseJson(
        await maryRequest('/connect-ap', {
          method: 'POST',
          body: JSON.stringify({ idx: 0 }),
        }),
        'Wi-Fi connection'
      );

      if (Number(connectResult.r) !== 0) {
        throw new Error(`Mary could not start the Wi-Fi connection (${connectResult.r})`);
      }

      sendJson(response, 200, {
        configured: true,
        connectResult,
      });
      return;
    }

    sendJson(response, 404, { error: 'Not found' });
  } catch (error) {
    sendJson(response, 500, { error: error.message || 'Unexpected error' });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Mary Recovery is available at http://127.0.0.1:${PORT}`);
});
