'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

const DEVICE_ID_PATTERN = /\b[0-9a-f]{24}\b/i;
const SERIAL_PORT_PATTERN = /^COM\d+$/i;
const SECURITY_OPTIONS = new Set([
  'NONE',
  'WEP',
  'WPA2_AES',
  'WPA2_TKIP',
  'WPA2_AES+TKIP',
  'WPA_AES',
  'WPA_TKIP',
  'WPA_AES+TKIP'
]);

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function spawnCapture(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: options.cwd,
      env: options.env,
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe']
    });
    let stdout = '';
    let stderr = '';
    let finished = false;
    const timeout = setTimeout(() => {
      if (finished) return;
      child.kill();
      reject(new Error(options.timeoutMessage || 'The operation timed out'));
    }, options.timeout || 20_000);

    child.stdout.on('data', (chunk) => {
      if (stdout.length < 32_768) stdout += chunk.toString('utf8');
    });
    child.stderr.on('data', (chunk) => {
      if (stderr.length < 32_768) stderr += chunk.toString('utf8');
    });
    child.on('error', (error) => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      reject(error);
    });
    child.on('close', (code) => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      resolve({ code, stdout, stderr });
    });
  });
}

function readJson(pathname, fallback) {
  try {
    return JSON.parse(fs.readFileSync(pathname, 'utf8'));
  } catch {
    return fallback;
  }
}

function createOnboarding(options) {
  const codeRoot = options.codeRoot || options.root;
  const dataRoot = options.dataRoot || options.root;
  const cloudRequest = options.cloudRequest;
  const ownedDevices = options.ownedDevices;
  const cloudConfigPath = path.join(dataRoot, '.mary-local-cloud.json');
  const cloudDataDir = path.join(dataRoot, 'local-cloud', 'data');
  const onboardingPath = path.join(dataRoot, 'local-cloud', 'onboarding.json');
  let operationInProgress = '';

  function particleCliPath() {
    const candidates = [
      path.join(codeRoot, 'node_modules', 'particle-cli', 'src', 'index.js'),
      path.join(dataRoot, '.particle-tools', 'node_modules', 'particle-cli', 'src', 'index.js')
    ];
    return candidates.find((candidate) => fs.existsSync(candidate)) || '';
  }

  function serialPortPackage() {
    const candidates = [
      path.join(codeRoot, 'node_modules', 'serialport'),
      path.join(dataRoot, '.particle-tools', 'node_modules', 'serialport')
    ];
    for (const candidate of candidates) {
      try {
        return require(candidate);
      } catch {
        // Try the next bundled location.
      }
    }
    return null;
  }

  function cloudConfig() {
    return readJson(cloudConfigPath, null);
  }

  function onboardingRecord() {
    return readJson(onboardingPath, {
      layout: '',
      serialPort: '',
      deviceId: '',
      trustedAt: null,
      wifiConfiguredAt: null,
      completedAt: null
    });
  }

  function writeOnboardingRecord(patch) {
    const record = {
      ...onboardingRecord(),
      ...patch,
      updatedAt: new Date().toISOString()
    };
    fs.mkdirSync(path.dirname(onboardingPath), { recursive: true });
    fs.writeFileSync(onboardingPath, `${JSON.stringify(record, null, 2)}\n`, {
      mode: 0o600
    });
    return record;
  }

  function likelyParticlePort(port) {
    const haystack = [
      port.path,
      port.manufacturer,
      port.friendlyName,
      port.pnpId,
      port.vendorId,
      port.productId
    ]
      .filter(Boolean)
      .join(' ');
    return (
      /particle|spark|photon|\bp1\b/i.test(haystack) ||
      String(port.vendorId || '').toUpperCase() === '2B04' ||
      /VID_2B04/i.test(haystack)
    );
  }

  async function listSerialPorts() {
    const serialport = serialPortPackage();
    if (!serialport || !serialport.SerialPort || !serialport.SerialPort.list) {
      return [];
    }
    const ports = await serialport.SerialPort.list();
    return ports
      .filter((port) => SERIAL_PORT_PATTERN.test(String(port.path || '')))
      .map((port) => ({
        path: String(port.path),
        manufacturer: String(port.manufacturer || ''),
        friendlyName: String(port.friendlyName || ''),
        pnpId: String(port.pnpId || ''),
        vendorId: String(port.vendorId || ''),
        productId: String(port.productId || ''),
        likelyParticle: likelyParticlePort(port)
      }))
      .sort((left, right) => Number(right.likelyParticle) - Number(left.likelyParticle));
  }

  async function savedNetworks() {
    try {
      const result = await spawnCapture('netsh.exe', ['wlan', 'show', 'profiles'], {
        timeout: 10_000,
        timeoutMessage: 'Windows took too long to list Wi-Fi networks'
      });
      const networks = [];
      for (const line of result.stdout.split(/\r?\n/)) {
        const match = line.match(/All User Profile\s*:\s*(.+)$/i);
        if (!match) continue;
        const ssid = match[1].trim();
        if (
          /^MARY-/i.test(ssid) ||
          /(?:^|[-_ ])5G(?:HZ)?$/i.test(ssid) ||
          !ssid ||
          networks.includes(ssid)
        ) continue;
        networks.push(ssid);
      }
      return networks;
    } catch {
      return [];
    }
  }

  async function status() {
    const [ports, networks, devices] = await Promise.all([
      listSerialPorts(),
      savedNetworks(),
      ownedDevices().catch(() => [])
    ]);
    const config = cloudConfig();
    const record = onboardingRecord();
    const device = record.deviceId
      ? devices.find((item) => item.id === record.deviceId)
      : null;

    return {
      toolsReady: Boolean(particleCliPath() && serialPortPackage()),
      localCloudReady: Boolean(
        config &&
        config.lanAddress &&
        fs.existsSync(path.join(cloudDataDir, 'default_key.pub.pem'))
      ),
      localEndpoint: config ? `${config.lanAddress}:${config.devicePort || 5683}` : '',
      ports,
      networks,
      operationInProgress,
      record,
      connectedDevices: devices
        .filter((item) => item.connected)
        .map((item) => ({ id: item.id, name: item.name || 'Mary' })),
      device: device
        ? {
            id: device.id,
            name: device.name || 'Mary',
            connected: Boolean(device.connected)
          }
        : null
    };
  }

  function validSerialPort(value) {
    const serialPort = String(value || '').toUpperCase();
    if (!SERIAL_PORT_PATTERN.test(serialPort)) {
      throw new Error('Select a valid Mary USB connection');
    }
    return serialPort;
  }

  async function assertPortPresent(serialPort) {
    const ports = await listSerialPorts();
    const match = ports.find((port) => port.path.toUpperCase() === serialPort);
    if (!match) {
      throw new Error('Mary is not detected on that USB connection');
    }
    return match;
  }

  async function setSerialBaud(serialPort, baud) {
    await spawnCapture(
      'mode.com',
      [`${serialPort}:`, `BAUD=${baud}`, 'PARITY=N', 'DATA=8', 'STOP=1'],
      { timeout: 5000, timeoutMessage: 'Windows could not change Mary’s USB mode' }
    ).catch(() => {});
  }

  async function enterListeningMode(serialPort) {
    await setSerialBaud(serialPort, 9600);
    await delay(500);
    await setSerialBaud(serialPort, 28800);
    await delay(2800);
  }

  async function runParticle(args, timeout, timeoutMessage) {
    const cli = particleCliPath();
    if (!cli) {
      throw new Error('The bundled Particle USB tools are not installed');
    }
    return spawnCapture(process.execPath, [cli, ...args], {
      cwd: root,
      timeout,
      timeoutMessage
    });
  }

  async function identify(input) {
    const serialPort = validSerialPort(input.serialPort);
    await assertPortPresent(serialPort);
    operationInProgress = 'identifying';
    try {
      await enterListeningMode(serialPort);
      const result = await runParticle(
        ['serial', 'identify', '--port', serialPort],
        20_000,
        'Mary did not answer the USB identity request'
      );
      const deviceId = `${result.stdout}\n${result.stderr}`.match(DEVICE_ID_PATTERN)?.[0]?.toLowerCase();
      if (result.code !== 0 || !deviceId) {
        throw new Error(
          'Mary was detected, but its identity was not returned. Leave USB connected, restore cabinet power if required, and retry.'
        );
      }
      const layout = ['early-hidden-usb', 'two-button', 'unsure'].includes(input.layout)
        ? input.layout
        : 'unsure';
      const record = writeOnboardingRecord({ layout, serialPort, deviceId });
      return { deviceId, serialPort, record };
    } finally {
      operationInProgress = '';
    }
  }

  function exportServerKey() {
    const sourcePath = path.join(cloudDataDir, 'default_key.pub.pem');
    const outputPath = path.join(cloudDataDir, 'default_key.pub.der');
    if (!fs.existsSync(sourcePath)) {
      throw new Error('The local server key is not ready yet; restart Mary Local Control and retry');
    }
    const publicKey = crypto.createPublicKey(fs.readFileSync(sourcePath));
    const der = publicKey.export({ type: 'spki', format: 'der' });
    fs.writeFileSync(outputPath, der, { mode: 0o600 });
    return outputPath;
  }

  async function trustLocalServer(input) {
    if (input.confirmed !== true) {
      throw new Error('Confirm that this is your cabinet before changing its server connection');
    }
    const record = onboardingRecord();
    const serialPort = validSerialPort(input.serialPort || record.serialPort);
    const selected = await assertPortPresent(serialPort);
    if (!selected.likelyParticle) {
      throw new Error('The selected USB connection does not identify itself as a Particle controller');
    }
    const particlePorts = (await listSerialPorts()).filter((port) => port.likelyParticle);
    if (particlePorts.length !== 1) {
      throw new Error('Connect only one Mary or Particle device while installing the local server key');
    }
    const config = cloudConfig();
    if (!config || !config.lanAddress) {
      throw new Error('The local Mary server has not selected a home-network address');
    }

    operationInProgress = 'installing-trust';
    try {
      const serverKey = exportServerKey();
      const result = await runParticle(
        [
          'keys',
          'server',
          serverKey,
          '--host',
          config.lanAddress,
          '--port',
          String(config.devicePort || 5683)
        ],
        90_000,
        'Installing the local server key took too long'
      );
      if (result.code !== 0 || !/new keys in place/i.test(`${result.stdout}\n${result.stderr}`)) {
        throw new Error(
          'Mary did not accept the local server key. Keep USB connected and retry; a visible yellow cabinet light is not required.'
        );
      }

      // The key command intentionally leaves classic Particle devices in DFU.
      // Ask the USB controller to restart; cabinets that do not support this
      // command can be power-cycled before the Wi-Fi step.
      await runParticle(['usb', 'reset', '--all'], 15_000, 'USB reset timed out').catch(() => {});
      await delay(2500);
      writeOnboardingRecord({ trustedAt: new Date().toISOString(), serialPort });
      return {
        trusted: true,
        localEndpoint: `${config.lanAddress}:${config.devicePort || 5683}`
      };
    } finally {
      operationInProgress = '';
    }
  }

  async function configureWifi(input) {
    const record = onboardingRecord();
    const serialPort = validSerialPort(input.serialPort || record.serialPort);
    await assertPortPresent(serialPort);
    const credentials = {
      network: String(input.network || '').trim(),
      security: String(input.security || ''),
      password: String(input.password || '')
    };
    if (!credentials.network || credentials.network.length > 32) {
      throw new Error('Select or enter a valid 2.4 GHz Wi-Fi network');
    }
    if (!SECURITY_OPTIONS.has(credentials.security)) {
      throw new Error('Select a valid Wi-Fi security type');
    }
    if (
      credentials.security !== 'NONE' &&
      (!credentials.password || credentials.password.length > 63)
    ) {
      throw new Error('Enter a valid Wi-Fi password');
    }
    if (input.is24GhzConfirmed !== true) {
      throw new Error('Confirm that the selected Wi-Fi network supports 2.4 GHz');
    }

    operationInProgress = 'configuring-wifi';
    const tempPath = path.join(
      os.tmpdir(),
      `mary-onboarding-${process.pid}-${crypto.randomBytes(8).toString('hex')}.json`
    );
    fs.writeFileSync(tempPath, JSON.stringify(credentials), {
      mode: 0o600,
      flag: 'wx'
    });
    try {
      await enterListeningMode(serialPort);
      const result = await runParticle(
        ['serial', 'wifi', '--port', serialPort, '--file', tempPath],
        50_000,
        'Sending the Wi-Fi settings took too long'
      );
      if (
        result.code !== 0 ||
        !/Done! Your device should now restart\./i.test(`${result.stdout}\n${result.stderr}`)
      ) {
        throw new Error(
          'Mary left listening mode before Wi-Fi setup finished. Keep USB connected, restore cabinet power if required, and retry.'
        );
      }
      writeOnboardingRecord({
        serialPort,
        wifiConfiguredAt: new Date().toISOString()
      });
      return { configured: true };
    } finally {
      operationInProgress = '';
      try {
        fs.unlinkSync(tempPath);
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
    }
  }

  async function claim(input) {
    const record = onboardingRecord();
    const deviceId = String(input.deviceId || record.deviceId || '').toLowerCase();
    if (!DEVICE_ID_PATTERN.test(deviceId)) {
      throw new Error('Mary’s 24-character device ID has not been read yet');
    }

    const devices = await ownedDevices().catch(() => []);
    const existing = devices.find((device) => device.id === deviceId);
    if (!existing) {
      try {
        await cloudRequest('/v1/devices', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: deviceId }),
          timeout: 5000
        });
      } catch (error) {
        if (!/already claimed/i.test(error.message)) throw error;
      }
    }
    const latest = (await ownedDevices()).find((device) => device.id === deviceId);
    const connected = Boolean(latest && latest.connected);
    writeOnboardingRecord({
      deviceId,
      completedAt: connected ? new Date().toISOString() : null
    });
    return {
      claimed: true,
      connected,
      device: latest
        ? { id: latest.id, name: latest.name || 'Mary', connected }
        : { id: deviceId, name: 'Mary', connected: false }
    };
  }

  function reset() {
    const record = {
      layout: '',
      serialPort: '',
      deviceId: '',
      trustedAt: null,
      wifiConfiguredAt: null,
      completedAt: null,
      updatedAt: new Date().toISOString()
    };
    fs.mkdirSync(path.dirname(onboardingPath), { recursive: true });
    fs.writeFileSync(onboardingPath, `${JSON.stringify(record, null, 2)}\n`, {
      mode: 0o600
    });
    return { reset: true, record };
  }

  return {
    status,
    identify,
    trustLocalServer,
    configureWifi,
    claim,
    reset,
    writeOnboardingRecord
  };
}

module.exports = { createOnboarding };
