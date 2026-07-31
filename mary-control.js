'use strict';

const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { createOnboarding } = require('./mary-onboarding');
const { cloudDir, codeRoot, dataRoot } = require('./mary-paths');

const uiDir = path.join(codeRoot, 'control-ui');
const cloudConfigPath = path.join(dataRoot, '.mary-local-cloud.json');
const pidPath = path.join(cloudDir, 'control.pid');
const automationPath = path.join(cloudDir, 'automation.json');
const profilesPath = path.join(cloudDir, 'device-profiles.json');
const activityPath = path.join(cloudDir, 'activity.json');
const growPlansPath = path.join(cloudDir, 'grow-plans.json');
const host = process.env.MARY_CONTROL_HOST || '127.0.0.1';
const port = Number(process.env.MARY_CONTROL_PORT || 3180);
const cloudApi = 'http://127.0.0.1:8080';
const activity = readActivity();
let cachedToken = '';
let tokenExpiresAt = 0;
let deviceIoQueue = Promise.resolve();
const waterPumpRuns = new Map();

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8'
};

const defaultAutomation = {
  recipe: 'custom',
  startTime: '08:00',
  endTime: '20:00',
  brightness: 35,
  spectrum: 'balanced',
  fadeMinutes: 10,
  dayTemperature: 25,
  nightTemperature: 20,
  airflow: 500,
  pumpRatio: 0,
  appliedAt: null
};

function readActivity() {
  try {
    const stored = JSON.parse(fs.readFileSync(activityPath, 'utf8'));
    return Array.isArray(stored) ? stored.slice(0, 40) : [];
  } catch {
    return [];
  }
}

function serializeDeviceIo(task) {
  const run = deviceIoQueue.then(task, task);
  deviceIoQueue = run.catch(() => {});
  return run;
}

function readAutomationStore() {
  try {
    const stored = JSON.parse(fs.readFileSync(automationPath, 'utf8'));
    if (stored && stored.devices && typeof stored.devices === 'object') {
      return stored;
    }
    return { devices: {}, legacy: stored };
  } catch {
    return { devices: {} };
  }
}

function readAutomation(deviceID) {
  const store = readAutomationStore();
  return {
    ...defaultAutomation,
    ...(store.devices[deviceID] || store.legacy || {})
  };
}

function writeAutomation(deviceID, automation) {
  const store = readAutomationStore();
  delete store.legacy;
  store.devices[deviceID] = automation;
  fs.writeFileSync(automationPath, `${JSON.stringify(store, null, 2)}\n`);
}

function readGrowPlanStore() {
  try {
    const stored = JSON.parse(fs.readFileSync(growPlansPath, 'utf8'));
    return stored && stored.devices && typeof stored.devices === 'object'
      ? stored
      : { devices: {} };
  } catch {
    return { devices: {} };
  }
}

function readGrowPlan(deviceID) {
  return readGrowPlanStore().devices[deviceID] || null;
}

function writeGrowPlan(deviceID, plan) {
  const store = readGrowPlanStore();
  store.devices[deviceID] = plan;
  fs.writeFileSync(growPlansPath, `${JSON.stringify(store, null, 2)}\n`);
}

function readProfiles() {
  try {
    const stored = JSON.parse(fs.readFileSync(profilesPath, 'utf8'));
    return stored && stored.devices ? stored : { devices: {} };
  } catch {
    return { devices: {} };
  }
}

function deviceProfile(deviceID) {
  const profiles = readProfiles();
  return {
    waterHardwareEnabled: false,
    ...profiles.devices[deviceID]
  };
}

function writeDeviceProfile(deviceID, profile) {
  const profiles = readProfiles();
  profiles.devices[deviceID] = {
    ...deviceProfile(deviceID),
    ...profile
  };
  fs.writeFileSync(profilesPath, `${JSON.stringify(profiles, null, 2)}\n`);
  return profiles.devices[deviceID];
}

function timeParts(value, label) {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(value || ''));
  if (!match) {
    throw new Error(`${label} must be a valid 24-hour time`);
  }
  return {
    hours: Number(match[1]),
    minutes: Number(match[2])
  };
}

function localTimeToUtcSeconds(value, label) {
  const { hours, minutes } = timeParts(value, label);
  const now = new Date();
  const localDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    hours,
    minutes,
    0,
    0
  );
  const localSeconds = hours * 3600 + minutes * 60;
  return (localSeconds + localDate.getTimezoneOffset() * 60 + 86400) % 86400;
}

function validatedAutomation(input) {
  const recipe = String(input.recipe || 'custom');
  if (!['custom', 'gentle-start', 'leafy-greens', 'vegetative', 'flowering'].includes(recipe)) {
    throw new Error('Select a valid grow recipe');
  }
  const startTime = String(input.startTime || '');
  const endTime = String(input.endTime || '');
  timeParts(startTime, 'Start time');
  timeParts(endTime, 'End time');
  if (startTime === endTime) {
    throw new Error('Start and end times must be different');
  }

  const brightness = integer(input.brightness, 10, 100, 'Scheduled brightness');
  const spectrum = String(input.spectrum || '');
  if (!['balanced', 'vegetative', 'flowering'].includes(spectrum)) {
    throw new Error('Select a valid light spectrum');
  }

  const dayTemperature = integer(
    input.dayTemperature ?? defaultAutomation.dayTemperature,
    18,
    30,
    'Day temperature'
  );
  const nightTemperature = integer(
    input.nightTemperature ?? defaultAutomation.nightTemperature,
    15,
    28,
    'Night temperature'
  );
  const airflow = integer(
    input.airflow ?? defaultAutomation.airflow,
    200,
    1200,
    'Airflow'
  );
  if (![200, 500, 1200].includes(airflow)) {
    throw new Error('Select Low, Normal, or Maximum airflow');
  }
  const pumpRatio = integer(
    input.pumpRatio ?? defaultAutomation.pumpRatio,
    0,
    100,
    'Air-pump schedule'
  );
  if (![0, 50, 100].includes(pumpRatio)) {
    throw new Error('Select Off, 30 minutes per hour, or Always On for root aeration');
  }

  return {
    ...defaultAutomation,
    recipe,
    startTime,
    endTime,
    brightness,
    spectrum,
    dayTemperature,
    nightTemperature,
    airflow,
    pumpRatio,
    appliedAt: null
  };
}

function scheduleProtocol(config) {
  const intensity = Math.round((config.brightness / 100) * 255)
    .toString(16)
    .padStart(2, '0')
    .toUpperCase()
    .repeat(3);
  const off = '000000';
  const cold = config.spectrum === 'flowering' ? off : intensity;
  const warm = config.spectrum === 'vegetative' ? off : intensity;
  const sunrise = localTimeToUtcSeconds(config.startTime, 'Start time');
  const sunset = localTimeToUtcSeconds(config.endTime, 'End time');

  return [
    {
      functionName: 'updPhzInfo',
      argument: 'cyc_info,MARY_LOCAL_V1,1'
    },
    {
      functionName: 'updPhzInfo',
      argument: [
        'phz_info',
        0,
        1,
        365,
        cold,
        warm,
        sunrise,
        sunset,
        config.fadeMinutes,
        config.dayTemperature,
        config.nightTemperature,
        config.airflow,
        config.pumpRatio,
        // Passing_Plt_Ht accepts 0..84 in firmware 4014. Zero disables
        // height-triggered phase advancement.
        0
      ].join(',')
    },
    {
      functionName: 'updPhzInfo',
      argument: 'new_info_upload_completed,0'
    }
  ];
}

function timeAfter(startTime, hours) {
  const { hours: startHours, minutes } = timeParts(startTime, 'Lights-on time');
  const totalMinutes = (startHours * 60 + minutes + hours * 60) % 1440;
  return `${String(Math.floor(totalMinutes / 60)).padStart(2, '0')}:${String(totalMinutes % 60).padStart(2, '0')}`;
}

function textValue(value, maximumLength, label) {
  const result = String(value || '').trim();
  if (result.length > maximumLength) {
    throw new Error(`${label} is too long`);
  }
  return result;
}

function validatedGrowPhase(input, index) {
  const ids = [
    'germination',
    'seedling',
    'early-vegetative',
    'vegetative',
    'transition',
    'early-flower',
    'flower',
    'hardening',
    'flush'
  ];
  const id = String(input.id || '');
  if (!ids.includes(id)) throw new Error(`Phase ${index + 1} has an invalid identifier`);

  const lightHours = integer(input.lightHours, 0, 24, `${id} light duration`);
  if (![0, 12, 18].includes(lightHours)) {
    throw new Error(`${id} must use 0, 12, or 18 light hours`);
  }
  const brightness = integer(input.brightness, 0, 100, `${id} brightness`);
  if (lightHours === 0 && brightness !== 0) {
    throw new Error(`${id} must use zero brightness when its lights are off`);
  }
  if (lightHours > 0 && brightness < 10) {
    throw new Error(`${id} brightness must be at least 10%`);
  }
  const spectrum = String(input.spectrum || '');
  if (!['balanced', 'vegetative', 'flowering'].includes(spectrum)) {
    throw new Error(`${id} has an invalid spectrum`);
  }
  const minimumDays = integer(input.minimumDays, 1, 36_500, `${id} minimum duration`);
  const maximumDays = integer(input.maximumDays, minimumDays, 36_500, `${id} maximum duration`);
  const extensionWeeks = integer(
    input.extensionWeeks ?? 0,
    0,
    5_200,
    `${id} extension`
  );
  const dayTemperature = integer(input.dayTemperature, 18, 30, `${id} day temperature`);
  const nightTemperature = integer(input.nightTemperature, 15, 28, `${id} night temperature`);
  const airflow = integer(input.airflow, 200, 1200, `${id} airflow`);
  if (![200, 500, 850, 1200].includes(airflow)) {
    throw new Error(`${id} must use a supported airflow level`);
  }
  const pumpRatio = integer(input.pumpRatio, 0, 100, `${id} root-aeration schedule`);
  if (![0, 50, 100].includes(pumpRatio)) {
    throw new Error(`${id} has an invalid root-aeration schedule`);
  }
  const triggerHeightCm = integer(
    input.triggerHeightCm ?? 0,
    0,
    50,
    `${id} flowering trigger height`
  );
  if (triggerHeightCm > 0 && triggerHeightCm < 20) {
    throw new Error(`${id} flowering trigger height must be off or between 20 and 50 cm`);
  }
  if (triggerHeightCm > 0 && id !== 'vegetative') {
    throw new Error('The automatic flowering-height trigger belongs on the vegetative phase');
  }
  const lightsOn = lightHours ? String(input.lightsOn || '') : '00:00';
  if (lightHours) timeParts(lightsOn, `${id} lights-on time`);

  return {
    id,
    name: textValue(input.name || id, 40, `${id} name`),
    minimumDays,
    maximumDays,
    extensionWeeks,
    manualAdvance: id === 'germination',
    lightHours,
    lightsOn,
    lightsOff: lightHours ? timeAfter(lightsOn, lightHours) : '00:00',
    brightness,
    spectrum,
    dayTemperature,
    nightTemperature,
    airflow,
    pumpRatio,
    triggerHeightCm,
    note: textValue(input.note, 240, `${id} note`)
  };
}

function validatedGrowPlan(input) {
  const allowedPlantProfiles = [
    'cannabis-photoperiod',
    'cannabis-autoflower',
    'leafy-greens',
    'culinary-herbs',
    'fruiting-vegetables',
    'strawberries',
    'custom'
  ];
  const plantProfile = String(input.plantProfile || 'cannabis-photoperiod');
  if (!allowedPlantProfiles.includes(plantProfile)) {
    throw new Error('Select a valid plant profile');
  }
  const allowedPlantCategories = [
    'cannabis',
    'leafy-greens',
    'herbs',
    'fruiting-crops',
    'strawberries',
    'custom'
  ];
  const plantCategory = String(input.plantCategory || 'cannabis');
  if (!allowedPlantCategories.includes(plantCategory)) {
    throw new Error('Select a valid plant category');
  }
  const floweringType = String(input.floweringType || '');
  if (!['photoperiod', 'autoflower'].includes(floweringType)) {
    throw new Error('Select photoperiod or autoflower');
  }
  const origin = String(input.origin || '');
  if (!['seed', 'pre-germinated-seed', 'clone'].includes(origin)) {
    throw new Error('Select a valid starting material');
  }
  const cultivarType = String(input.cultivarType || 'other');
  if (!['hybrid', 'indica', 'sativa', 'other'].includes(cultivarType)) {
    throw new Error('Select a valid cultivar type');
  }
  if (!Array.isArray(input.phases) || input.phases.length < 1 || input.phases.length > 9) {
    throw new Error('A grow plan must contain between 1 and 9 phases');
  }
  const phases = input.phases.map(validatedGrowPhase);
  if (new Set(phases.map((phase) => phase.id)).size !== phases.length) {
    throw new Error('A grow plan cannot repeat phases');
  }
  if (
    floweringType === 'autoflower' &&
    phases.some((phase) => phase.id === 'transition')
  ) {
    throw new Error('Autoflower plans do not use a photoperiod transition phase');
  }
  if (
    floweringType === 'autoflower' &&
    phases.some((phase) => phase.triggerHeightCm > 0)
  ) {
    throw new Error('Autoflower plans do not use the photoperiod flowering-height trigger');
  }

  return {
    version: 2,
    plantProfile,
    plantCategory,
    cultivar: textValue(input.cultivar, 80, 'Cultivar name'),
    cultivarType,
    floweringType,
    origin,
    seedState:
      origin === 'pre-germinated-seed' && ['taproot', 'emerged'].includes(input.seedState)
        ? input.seedState
        : null,
    startingPhase: phases[0].id,
    lightsOn: phases.find((phase) => phase.lightHours)?.lightsOn || '00:00',
    triggerHeightCm:
      phases.find((phase) => phase.id === 'vegetative')?.triggerHeightCm || 0,
    phases,
    createdAt: input.createdAt || new Date().toISOString(),
    appliedAt: null
  };
}

function ledPhaseValues(phase) {
  const intensity = Math.round((phase.brightness / 100) * 255)
    .toString(16)
    .padStart(2, '0')
    .toUpperCase()
    .repeat(3);
  const off = '000000';
  return {
    cold: phase.lightHours === 0 || phase.spectrum === 'flowering' ? off : intensity,
    warm: phase.lightHours === 0 || phase.spectrum === 'vegetative' ? off : intensity
  };
}

function growPlanProtocol(plan) {
  const commands = [
    {
      functionName: 'updPhzInfo',
      argument: `cyc_info,MARY_LOCAL_GUIDED_V1,${plan.phases.length}`
    }
  ];

  plan.phases.forEach((phase, index) => {
    const lights = ledPhaseValues(phase);
    commands.push({
      functionName: 'updPhzInfo',
      argument: [
        'phz_info',
        index,
        phase.manualAdvance ? 365 : phase.minimumDays,
        phase.manualAdvance ? 365 : phase.maximumDays,
        lights.cold,
        lights.warm,
        localTimeToUtcSeconds(phase.lightsOn, `${phase.id} lights-on time`),
        localTimeToUtcSeconds(phase.lightsOff, `${phase.id} lights-off time`),
        10,
        phase.dayTemperature,
        phase.nightTemperature,
        phase.airflow,
        phase.pumpRatio,
        // Height is the optional passing condition between MinDur and
        // MaxDur. Zero disables it; MaxDur remains the forced fallback.
        phase.triggerHeightCm
      ].join(',')
    });
  });
  commands.push({
    functionName: 'updPhzInfo',
    argument: 'new_info_upload_completed,0'
  });
  return commands;
}

function growPlanPreview(input) {
  const plan = validatedGrowPlan(input);
  return {
    plan,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'local time',
    phaseCount: plan.phases.length,
    waterPumpScheduled: false,
    germinationRequiresConfirmation: plan.phases[0]?.id === 'germination',
    commands: growPlanProtocol(plan).map((command) => ({
      functionName: command.functionName,
      recordType: command.argument.split(',')[0]
    }))
  };
}

function recordActivity(kind, message) {
  activity.unshift({
    time: new Date().toISOString(),
    kind,
    message
  });
  activity.splice(40);
  try {
    fs.writeFileSync(activityPath, `${JSON.stringify(activity, null, 2)}\n`);
  } catch {
    // Control actions still succeed if the optional local audit file cannot be written.
  }
}

function cloudConfig() {
  return JSON.parse(fs.readFileSync(cloudConfigPath, 'utf8'));
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(options.timeout || 10_000)
  });
  const text = await response.text();
  let body = {};
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { error: 'Unexpected local-cloud response' };
  }

  if (!response.ok) {
    const error = new Error(body.error || `Local cloud returned HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return body;
}

async function accessToken(force = false) {
  if (!force && cachedToken && Date.now() < tokenExpiresAt) {
    return cachedToken;
  }

  const config = cloudConfig();
  const form = new URLSearchParams({
    client_id: 'CLI2',
    client_secret: 'client_secret_here',
    grant_type: 'password',
    username: config.adminUsername,
    password: config.adminPassword
  });
  const login = await fetchJson(`${cloudApi}/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form,
    timeout: 5000
  });

  if (!login.access_token) {
    throw new Error('Local cloud did not issue an access token');
  }

  cachedToken = login.access_token;
  tokenExpiresAt = Date.now() + 30 * 60 * 1000;
  return cachedToken;
}

async function cloudRequest(pathname, options = {}, retry = true) {
  const token = await accessToken();
  const separator = pathname.includes('?') ? '&' : '?';
  try {
    return await fetchJson(
      `${cloudApi}${pathname}${separator}access_token=${encodeURIComponent(token)}`,
      options
    );
  } catch (error) {
    if (retry && (error.status === 401 || error.status === 403)) {
      await accessToken(true);
      return cloudRequest(pathname, options, false);
    }
    throw error;
  }
}

function deviceList(value) {
  return Array.isArray(value) ? value : [];
}

async function ownedDevices() {
  return deviceList(await cloudRequest('/v1/devices'));
}

async function ownedDevice(requestedID) {
  const devices = await ownedDevices();
  if (!devices.length) {
    return null;
  }
  if (requestedID) {
    const selected = devices.find((device) => device.id === requestedID);
    if (!selected) {
      throw new Error('The selected Mary device is not available');
    }
    return selected;
  }
  return devices[0];
}

async function variableValue(deviceID, variableName) {
  const response = await cloudRequest(
    `/v1/devices/${encodeURIComponent(deviceID)}/${encodeURIComponent(variableName)}/`
  );
  const value = response.result;
  if (typeof value !== 'string') {
    return value;
  }
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function publicSensorData(sensor) {
  if (!sensor || typeof sensor !== 'object' || Array.isArray(sensor)) {
    return null;
  }
  const result = { ...sensor };
  delete result.deviceID;
  return result;
}

function waterSensorStatus(sensor) {
  if (!sensor || typeof sensor !== 'object' || Array.isArray(sensor)) {
    return {
      state: 'unavailable',
      value: null,
      message: 'No valid water-level reading. The reservoir may be empty or the sensor may need service.'
    };
  }
  const raw = Number(sensor.wLvl);
  if (!Number.isFinite(raw) || raw < 0) {
    return {
      state: 'unavailable',
      value: null,
      message: 'No valid water-level reading. The reservoir may be empty or the sensor may need service.'
    };
  }
  if (raw <= 15) {
    return {
      state: 'low',
      value: raw,
      message: 'Water level is low. Check and refill the reservoir before running a grow.'
    };
  }
  return {
    state: 'ok',
    value: raw,
    message: 'Water-level sensor is reporting normally.'
  };
}

function phaseDataAvailable(phase) {
  return Boolean(
    phase &&
      typeof phase === 'object' &&
      !Array.isArray(phase) &&
      !Object.hasOwn(phase, 'Not Available') &&
      Object.keys(phase).length
  );
}

async function currentTelemetry(requestedID) {
  const device = await ownedDevice(requestedID);
  if (!device) {
    return {
      configured: false,
      connected: false,
      sensor: null
    };
  }

  let sensor = null;
  if (device.connected) {
    try {
      sensor = await variableValue(device.id, 'sensor_info_str');
    } catch {
      sensor = null;
    }
  }

  return {
    configured: true,
    connected: Boolean(device.connected),
    deviceId: device.id,
    name: device.name || 'Mary',
    lastHeard: device.last_heard || null,
    sensor: publicSensorData(sensor)
  };
}

async function currentStatus(requestedID) {
  const device = await ownedDevice(requestedID);
  if (!device) {
    return {
      connected: false,
      configured: false,
      activity
    };
  }

  let sensor = null;
  let phase = null;
  let climateCalibration = null;
  const automation = readAutomation(device.id);
  const growPlan = readGrowPlan(device.id);

  if (device.connected) {
    // This older Particle firmware can mismatch concurrent CoAP responses.
    // Read variables sequentially to keep response tokens aligned.
    try {
      sensor = await variableValue(device.id, 'sensor_info_str');
    } catch {
      sensor = null;
    }
    try {
      phase = await variableValue(device.id, 'phase_info_str');
    } catch {
      phase = null;
    }
    try {
      climateCalibration = await variableValue(device.id, 'climateCalON');
    } catch {
      climateCalibration = null;
    }
  }

  return {
    configured: true,
    deviceId: device.id,
    connected: Boolean(device.connected),
    name: device.name || 'Mary',
    lastHeard: device.last_heard || null,
    functions: Array.isArray(device.functions) ? device.functions : [],
    variableNames:
      device.variables && typeof device.variables === 'object'
        ? Object.keys(device.variables)
        : [],
    sensor: publicSensorData(sensor),
    water: waterSensorStatus(sensor),
    phase,
    climateCalibration,
    automation,
    growPlan,
    // Firmware 4014 reports phase_info_str as N/A while it is idle, even
    // after accepting a recipe upload. A successfully applied local recipe
    // is therefore the StandBy readiness signal; mode entry itself is still
    // verified against live sensor telemetry in runCommand().
    growingReady: Boolean(
      phaseDataAvailable(phase) ||
        automation.appliedAt ||
        (growPlan && growPlan.appliedAt)
    ),
    profile: deviceProfile(device.id),
    waterPumpRun: (() => {
      const run = waterPumpRuns.get(device.id);
      return run
        ? {
            active: true,
            endsAt: new Date(run.endsAt).toISOString(),
            remainingSeconds: Math.max(0, Math.ceil((run.endsAt - Date.now()) / 1000))
          }
        : { active: false, endsAt: null, remainingSeconds: 0 };
    })(),
    activity
  };
}

function integer(value, min, max, label) {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < min || parsed > max) {
    throw new Error(`${label} must be between ${min} and ${max}`);
  }
  return parsed;
}

async function invokeDeviceFunction(device, functionName, argument, timeout = 15_000) {
  const token = await accessToken();
  const form = new URLSearchParams({
    access_token: token,
    argument
  });
  return fetchJson(
    `${cloudApi}/v1/devices/${encodeURIComponent(device.id)}/${encodeURIComponent(functionName)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: form,
      timeout
    }
  );
}

function commandSpec(input) {
  const command = String(input.command || '');

  if (command === 'glass') {
    const state = String(input.state || '');
    if (!['clear', 'fog'].includes(state)) {
      throw new Error('Select clear or fog glass');
    }
    return {
      functionName: 'setEglass',
      argument: state === 'clear' ? '1' : '0',
      message: `Glass set to ${state}`
    };
  }

  if (command === 'accent') {
    const scopeMap = { all: '11', front: '15', top: '10' };
    const scope = String(input.scope || '');
    const color = String(input.color || '').replace(/^#/, '').toUpperCase();
    if (!scopeMap[scope] || !/^[0-9A-F]{6}$/.test(color)) {
      throw new Error('Select a valid accent location and color');
    }
    return {
      functionName: 'setRGB',
      argument: `${scopeMap[scope]},${color.slice(0, 2)},${color.slice(2, 4)},${color.slice(4, 6)}`,
      message: `${scope[0].toUpperCase()}${scope.slice(1)} accent updated`
    };
  }

  if (command === 'airPump') {
    const level = integer(input.level, 0, 110, 'Air-pump level');
    const labels = {
      0: 'Off',
      25: 'Quiet',
      40: 'Default',
      110: 'Maximum'
    };
    if (!Object.hasOwn(labels, level)) {
      throw new Error('Select Off, Quiet, Default, or Maximum for the air pump');
    }
    return {
      functionName: 'setAirPump',
      argument: String(level),
      message: level ? `Air pump set to ${labels[level]} (${level})` : 'Air pump stopped'
    };
  }

  if (command === 'climate') {
    const mode = String(input.mode || '');
    const modes = { off: '0', cool: '1', heat: '2' };
    if (!Object.hasOwn(modes, mode)) {
      throw new Error('Select Off, Cool, or Heat for climate control');
    }
    return {
      functionName: 'setAC',
      argument: modes[mode],
      message: `Climate control set to ${mode}`
    };
  }

  if (command === 'waterPumpOff') {
    return {
      functionName: 'setWaterPump',
      argument: '0',
      message: 'Water pump stopped'
    };
  }

  if (command === 'growLight') {
    const level = integer(input.level, 0, 100, 'Grow-light level');
    if (level > 0 && input.safetyConfirmed !== true) {
      throw new Error('Confirm that the door is closed before enabling grow lights');
    }
    const channelIntensity = Math.round((level / 100) * 255)
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();
    return {
      functionName: 'setGrowLED',
      // The factory app sends a six-bit channel mask followed by six two-digit
      // hexadecimal intensity values: cold front/top/back, then warm
      // front/top/back.
      argument: `111111,${channelIntensity.repeat(6)}`,
      message: level ? `Grow lights requested at ${level}%` : 'Grow lights turned off'
    };
  }

  if (command === 'systemMode') {
    const mode = String(input.mode || '');
    if (!['StandBy', 'Growing'].includes(mode)) {
      throw new Error('Select StandBy or Growing mode');
    }
    if (mode === 'Growing' && input.safetyConfirmed !== true) {
      throw new Error('Confirm cabinet safety before entering Growing mode');
    }
    return {
      functionName: 'setSysMode',
      argument: mode,
      message: `System mode requested: ${mode}`
    };
  }

  if (command === 'readPhase') {
    return {
      functionName: 'readPhzInfo',
      argument: '',
      message: 'Phase information requested'
    };
  }

  throw new Error('That control is not available');
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function sensorObserved(device, predicate, durationMilliseconds) {
  const deadline = Date.now() + durationMilliseconds;
  let observed = false;
  while (Date.now() < deadline && !observed) {
    try {
      const sensor = await variableValue(device.id, 'sensor_info_str');
      observed = Boolean(sensor && predicate(sensor));
    } catch {
      observed = false;
    }
    if (!observed) await delay(400);
  }
  return observed;
}

async function restoreDiagnosticFunction(device, functionName, argument) {
  let restored = false;
  for (let attempt = 0; attempt < 3 && !restored; attempt += 1) {
    try {
      const result = await invokeDeviceFunction(device, functionName, argument);
      restored = Number(result.return_value) >= 0;
    } catch {
      restored = false;
    }
    if (!restored) await delay(500);
  }
  return restored;
}

async function runHardwareDiagnostic(device, input) {
  if (input.safetyConfirmed !== true || input.supervisionConfirmed !== true) {
    throw new Error('Confirm StandBy mode, direct supervision, and cabinet safety before testing hardware');
  }

  const diagnostic = String(input.diagnostic || '');
  if (diagnostic === 'water-pump') {
    if (!deviceProfile(device.id).waterHardwareEnabled) {
      throw new Error('Water hardware is disabled in this device profile');
    }
    const result = await runWaterPumpPulse(device, {
      safetyConfirmed: true,
      waterPathConfirmed: input.waterPathConfirmed === true
    });
    return {
      ...result,
      diagnostic,
      observedByTelemetry: Boolean(result.ok),
      restored: true
    };
  }

  const sensorBefore = await variableValue(device.id, 'sensor_info_str');
  if (!sensorBefore || sensorBefore.mode !== 'StandBy') {
    throw new Error('Put Mary in StandBy before running a supervised hardware test');
  }

  let functionName;
  let testArgument;
  let restoreArgument;
  let durationMilliseconds;
  let label;
  let predicate;

  if (diagnostic === 'grow-light') {
    if (input.doorClosedConfirmed !== true) {
      throw new Error('Close the cabinet door before testing the grow lights');
    }
    functionName = 'setGrowLED';
    testArgument = '111111,1A1A1A1A1A1A';
    restoreArgument = '111111,000000000000';
    durationMilliseconds = 7000;
    label = 'Grow-light test at 10%';
    predicate = (sensor) =>
      ['fBTw', 'mBTw', 'rBTw', 'fBTc', 'mBTc', 'rBTc'].some(
        (field) => Number(sensor[field]) > 0
      );
  } else if (diagnostic === 'glass') {
    functionName = 'setEglass';
    const initialClear = Number(sensorBefore.GlsClr) === 1;
    testArgument = initialClear ? '0' : '1';
    restoreArgument = initialClear ? '1' : '0';
    durationMilliseconds = 7000;
    label = initialClear ? 'Fog-glass test' : 'Clear-glass test';
    predicate = (sensor) => Number(sensor.GlsClr) === Number(testArgument);
  } else if (diagnostic === 'air-pump') {
    functionName = 'setAirPump';
    const initialLevel = [0, 25, 40, 110].includes(Number(sensorBefore.AirPumpSpd))
      ? Number(sensorBefore.AirPumpSpd)
      : 0;
    testArgument = '25';
    restoreArgument = String(initialLevel);
    durationMilliseconds = 8000;
    label = 'Air-pump test at Quiet level';
    predicate = (sensor) => Number(sensor.AirPumpSpd) > 0;
  } else if (diagnostic === 'cooling' || diagnostic === 'heating') {
    functionName = 'setAC';
    const initialClimate = [0, 1, 2].includes(
      Number(sensorBefore.ActAcStat ?? sensorBefore.AcStat)
    )
      ? Number(sensorBefore.ActAcStat ?? sensorBefore.AcStat)
      : 0;
    testArgument = diagnostic === 'cooling' ? '1' : '2';
    restoreArgument = String(initialClimate);
    durationMilliseconds = 12_000;
    label = diagnostic === 'cooling' ? 'Cooling test' : 'Heating test';
    predicate = (sensor) =>
      Number(sensor.ActAcStat ?? sensor.AcStat) === Number(testArgument);
  } else {
    throw new Error('Select a supported supervised hardware test');
  }

  if (!Array.isArray(device.functions) || !device.functions.includes(functionName)) {
    throw new Error('The connected firmware does not provide the selected test control');
  }

  const started = await invokeDeviceFunction(device, functionName, testArgument);
  if (Number(started.return_value) < 0) {
    throw new Error(`Mary rejected the ${label.toLowerCase()}`);
  }
  recordActivity('warning', `${label} started under direct supervision`);

  let observedByTelemetry = false;
  let restored = false;
  try {
    observedByTelemetry = await sensorObserved(device, predicate, durationMilliseconds);
  } finally {
    restored = await restoreDiagnosticFunction(device, functionName, restoreArgument);
  }

  if (!restored) {
    recordActivity('error', `${label} did not confirm automatic restoration`);
    throw new Error(
      `${label} finished, but Mary did not confirm the automatic stop or restoration. Turn off cabinet power and inspect it before continuing`
    );
  }

  recordActivity(
    observedByTelemetry ? 'success' : 'warning',
    observedByTelemetry
      ? `${label} completed; telemetry changed and the previous safe state was restored`
      : `${label} completed; telemetry did not show the change, but the previous safe state was restored`
  );
  return {
    ok: observedByTelemetry,
    diagnostic,
    observedByTelemetry,
    restored: true,
    message: observedByTelemetry
      ? `${label} completed and Mary restored the previous safe state`
      : `${label} command completed and Mary restored the previous safe state, but telemetry did not confirm the change`
  };
}

async function runWaterPumpPulse(device, input) {
  if (input.safetyConfirmed !== true || input.waterPathConfirmed !== true) {
    throw new Error('Confirm the reservoir, tubing, and water path before testing the pump');
  }

  for (const functionName of ['setSysMode', 'setWaterPump']) {
    if (!Array.isArray(device.functions) || !device.functions.includes(functionName)) {
      throw new Error('The connected firmware does not provide the required water-test controls');
    }
  }

  const sensorBefore = await variableValue(device.id, 'sensor_info_str');
  if (!sensorBefore || sensorBefore.mode !== 'StandBy') {
    throw new Error('Put Mary in StandBy before testing the water pump');
  }

  const watering = await invokeDeviceFunction(device, 'setSysMode', 'Watering');
  if (Number(watering.return_value) < 0) {
    throw new Error('Mary did not enter Watering mode; the pump was not started');
  }

  let started = false;
  let stopped = false;
  let reportedRunning = false;
  try {
    const modeDeadline = Date.now() + 6000;
    let wateringConfirmed = false;
    while (Date.now() < modeDeadline && !wateringConfirmed) {
      const sensor = await variableValue(device.id, 'sensor_info_str');
      wateringConfirmed = sensor && sensor.mode === 'Watering';
      if (!wateringConfirmed) {
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
    }
    if (!wateringConfirmed) {
      throw new Error('Mary did not confirm Watering mode; the pump was not started');
    }

    const startResult = await invokeDeviceFunction(device, 'setWaterPump', '1');
    if (Number(startResult.return_value) < 0) {
      throw new Error('Mary rejected the water-pump test');
    }
    started = true;
    recordActivity('warning', 'Three-second water-pump test started after Watering mode confirmation');

    const pulseStart = Date.now();
    const stateDeadline = pulseStart + 1800;
    while (Date.now() < stateDeadline && !reportedRunning) {
      try {
        const sensor = await variableValue(device.id, 'sensor_info_str');
        reportedRunning = Number(sensor && sensor.WaterPumpON) === 1;
      } catch {
        reportedRunning = false;
      }
      if (!reportedRunning) {
        await new Promise((resolve) => setTimeout(resolve, 250));
      }
    }
    const remaining = Math.max(0, 3000 - (Date.now() - pulseStart));
    await new Promise((resolve) => setTimeout(resolve, remaining));
  } finally {
    for (let attempt = 0; attempt < 3 && !stopped; attempt += 1) {
      try {
        const stopResult = await invokeDeviceFunction(device, 'setWaterPump', '0');
        stopped = Number(stopResult.return_value) >= 0;
      } catch {
        stopped = false;
      }
      if (!stopped) {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    }
    try {
      await invokeDeviceFunction(device, 'setSysMode', 'StandBy');
    } catch {
      // The explicit pump-off retries above are the primary safety action.
    }
  }

  if (started && !stopped) {
    recordActivity('error', 'Water-pump stop was not confirmed');
    throw new Error('Mary did not confirm pump-off. Unplug the cabinet and check the water path');
  }

  recordActivity(
    reportedRunning ? 'success' : 'warning',
    reportedRunning
      ? 'Three-second water-pump test completed; running state observed and pump confirmed off'
      : 'Three-second water-pump test completed; running state was not observed, pump confirmed off'
  );
  return {
    ok: reportedRunning,
    returnValue: 0,
    message: reportedRunning
      ? 'Three-second water-pump test completed; running state observed and pump stopped'
      : 'Pump command was accepted, but Mary never reported the pump running; pump is confirmed off'
  };
}

async function stopWaterPump(device, reason = 'Water pump stopped') {
  const activeRun = waterPumpRuns.get(device.id);
  if (activeRun) {
    clearTimeout(activeRun.timer);
    waterPumpRuns.delete(device.id);
  }

  if (!Array.isArray(device.functions) || !device.functions.includes('setWaterPump')) {
    throw new Error('The connected firmware does not provide water-pump control');
  }

  let stopped = false;
  for (let attempt = 0; attempt < 3 && !stopped; attempt += 1) {
    try {
      const result = await invokeDeviceFunction(device, 'setWaterPump', '0');
      stopped = Number(result.return_value) >= 0;
    } catch {
      stopped = false;
    }
    if (!stopped) {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  if (!stopped) {
    recordActivity('error', 'Water-pump stop was not confirmed');
    throw new Error('Mary did not confirm pump-off. Unplug the cabinet and check the water path');
  }

  if (device.functions.includes('setSysMode')) {
    try {
      const sensor = await variableValue(device.id, 'sensor_info_str');
      if (sensor && sensor.mode === 'Watering') {
        await invokeDeviceFunction(device, 'setSysMode', 'StandBy');
      }
    } catch {
      // Pump-off is the primary safety command. Mode can be corrected separately.
    }
  }

  recordActivity('success', reason);
  return {
    ok: true,
    returnValue: 0,
    message: reason
  };
}

async function runWaterPumpTimed(device, input) {
  if (input.safetyConfirmed !== true || input.waterPathConfirmed !== true) {
    throw new Error('Confirm the reservoir, tubing, outlet, and receiving container before starting the pump');
  }

  for (const functionName of ['setSysMode', 'setWaterPump']) {
    if (!Array.isArray(device.functions) || !device.functions.includes(functionName)) {
      throw new Error('The connected firmware does not provide the required water-pump controls');
    }
  }

  if (waterPumpRuns.has(device.id)) {
    throw new Error('The water pump already has an active timed run');
  }

  const sensorBefore = await variableValue(device.id, 'sensor_info_str');
  if (!sensorBefore || sensorBefore.mode !== 'StandBy') {
    throw new Error('Put Mary in StandBy before starting a timed water-pump run');
  }

  const watering = await invokeDeviceFunction(device, 'setSysMode', 'Watering');
  if (Number(watering.return_value) < 0) {
    throw new Error('Mary did not enter Watering mode; the pump was not started');
  }

  const modeDeadline = Date.now() + 6000;
  let wateringConfirmed = false;
  while (Date.now() < modeDeadline && !wateringConfirmed) {
    const sensor = await variableValue(device.id, 'sensor_info_str');
    wateringConfirmed = sensor && sensor.mode === 'Watering';
    if (!wateringConfirmed) {
      await new Promise((resolve) => setTimeout(resolve, 400));
    }
  }
  if (!wateringConfirmed) {
    try {
      await invokeDeviceFunction(device, 'setSysMode', 'StandBy');
    } catch {
      // No pump-start command was sent.
    }
    throw new Error('Mary did not confirm Watering mode; the pump was not started');
  }

  const startResult = await invokeDeviceFunction(device, 'setWaterPump', '1');
  if (Number(startResult.return_value) < 0) {
    try {
      await invokeDeviceFunction(device, 'setSysMode', 'StandBy');
    } catch {
      // Pump-start was rejected; mode can be corrected separately.
    }
    throw new Error('Mary rejected the water-pump start command');
  }

  const durationSeconds = 300;
  const endsAt = Date.now() + durationSeconds * 1000;
  const timer = setTimeout(() => {
    serializeDeviceIo(async () => {
      try {
        await stopWaterPump(device, 'Five-minute water-pump safety limit reached; pump stopped');
      } catch (error) {
        recordActivity('error', `Automatic water-pump stop failed: ${error.message}`);
      }
    });
  }, durationSeconds * 1000);
  timer.unref();
  waterPumpRuns.set(device.id, { timer, endsAt });

  recordActivity('warning', 'Water pump started with a five-minute automatic safety stop');
  return {
    ok: true,
    returnValue: Number(startResult.return_value),
    message: 'Water pump started; it will stop automatically after five minutes'
  };
}

function automationPreview(input) {
  const config = validatedAutomation(input);
  const commands = scheduleProtocol(config);
  const phaseFields = commands[1].argument.split(',');
  return {
    config,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'local time',
    deviceTimesUtc: {
      sunrise: Number(phaseFields[6]),
      sunset: Number(phaseFields[7])
    },
    waterPumpScheduled: false,
    airPumpRatio: config.pumpRatio
  };
}

async function applyAutomationSchedule(input) {
  if (input.safetyConfirmed !== true) {
    throw new Error('Confirm the cabinet is ready before saving the grow schedule');
  }

  const device = await ownedDevice(input.deviceId);
  if (!device || !device.connected) {
    throw new Error('Mary is offline');
  }

  for (const functionName of ['updPhzInfo', 'setSysMode', 'setGrowLED']) {
    if (!Array.isArray(device.functions) || !device.functions.includes(functionName)) {
      throw new Error('The connected firmware does not provide the required schedule controls');
    }
  }

  const preview = automationPreview(input);
  for (const command of scheduleProtocol(preview.config)) {
    const result = await invokeDeviceFunction(
      device,
      command.functionName,
      command.argument
    );
    if (Number(result.return_value) < 0) {
      recordActivity('error', `Schedule upload rejected during ${command.argument.split(',')[0]}`);
      throw new Error('Mary rejected part of the schedule upload and remains in StandBy');
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }

  await invokeDeviceFunction(device, 'setSysMode', 'StandBy');
  await invokeDeviceFunction(device, 'setGrowLED', '111111,000000000000');

  const saved = {
    ...preview.config,
    appliedAt: new Date().toISOString()
  };
  writeAutomation(device.id, saved);
  recordActivity(
    'success',
    `Grow schedule saved: ${saved.startTime}–${saved.endTime}, ${saved.brightness}%`
  );
  return {
    ok: true,
    message: 'Grow schedule saved to Mary; water transfer remains manual and Mary remains in StandBy',
    automation: saved
  };
}

async function applyGrowPlan(input) {
  if (input.safetyConfirmed !== true) {
    throw new Error('Confirm the cabinet is ready before saving the grow plan');
  }

  const device = await ownedDevice(input.deviceId);
  if (!device || !device.connected) throw new Error('Mary is offline');
  for (const functionName of ['updPhzInfo', 'setSysMode', 'setGrowLED']) {
    if (!Array.isArray(device.functions) || !device.functions.includes(functionName)) {
      throw new Error('The connected firmware does not provide the required grow-plan controls');
    }
  }

  const preview = growPlanPreview(input);
  await invokeDeviceFunction(device, 'setSysMode', 'StandBy');
  await invokeDeviceFunction(device, 'setGrowLED', '111111,000000000000');

  for (const command of growPlanProtocol(preview.plan)) {
    const result = await invokeDeviceFunction(device, command.functionName, command.argument);
    if (Number(result.return_value) < 0) {
      recordActivity('error', `Grow-plan upload rejected during ${command.argument.split(',')[0]}`);
      throw new Error('Mary rejected part of the grow plan and remains in StandBy');
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
  }

  const saved = {
    ...preview.plan,
    appliedAt: new Date().toISOString()
  };
  writeGrowPlan(device.id, saved);
  recordActivity(
    'success',
    `Complete ${saved.floweringType} grow plan saved with ${saved.phases.length} phases`
  );
  return {
    ok: true,
    message: 'Complete grow plan saved to Mary; Mary remains in StandBy with grow lights off',
    plan: saved
  };
}

async function runCommand(input) {
  const device = await ownedDevice(input.deviceId);
  if (!device || !device.connected) {
    throw new Error('Mary is offline');
  }

  if (input.command === 'waterPumpPulse') {
    if (!deviceProfile(device.id).waterHardwareEnabled) {
      throw new Error('Water hardware is disabled in this device profile');
    }
    return runWaterPumpPulse(device, input);
  }
  if (input.command === 'waterPumpTimed') {
    if (!deviceProfile(device.id).waterHardwareEnabled) {
      throw new Error('Water hardware is disabled in this device profile');
    }
    return runWaterPumpTimed(device, input);
  }
  if (input.command === 'waterPumpOff') {
    return stopWaterPump(device);
  }
  if (input.command === 'hardwareDiagnostic') {
    return runHardwareDiagnostic(device, input);
  }

  const spec = commandSpec(input);
  if (!Array.isArray(device.functions) || !device.functions.includes(spec.functionName)) {
    throw new Error('The connected firmware does not provide that control');
  }

  if (input.command === 'systemMode' && spec.argument === 'Growing') {
    let phase = null;
    try {
      phase = await variableValue(device.id, 'phase_info_str');
    } catch {
      phase = null;
    }
    const automation = readAutomation(device.id);
    const growPlan = readGrowPlan(device.id);
    const hasAppliedRecipe = Boolean(
      phaseDataAvailable(phase) ||
        automation.appliedAt ||
        (growPlan && growPlan.appliedAt)
    );
    if (!hasAppliedRecipe) {
      recordActivity(
        'warning',
        'Growing mode blocked because Mary has no valid phase schedule loaded'
      );
      return {
        ok: false,
        returnValue: null,
        message: 'Mary has no valid grow schedule loaded. Save a schedule or grow plan first'
      };
    }
  }

  const result = await invokeDeviceFunction(device, spec.functionName, spec.argument);

  if (input.command === 'systemMode') {
    const requestedMode = spec.argument;
    const deadline = Date.now() + 6000;
    let reportedMode = null;
    while (Date.now() < deadline) {
      try {
        const sensor = await variableValue(device.id, 'sensor_info_str');
        reportedMode = sensor && sensor.mode ? String(sensor.mode) : null;
      } catch {
        reportedMode = null;
      }
      if (reportedMode === requestedMode) break;
      await new Promise((resolve) => setTimeout(resolve, 400));
    }

    const confirmed = reportedMode === requestedMode;
    let standbyLightsOffAccepted = true;
    if (confirmed && requestedMode === 'StandBy') {
      if (!device.functions.includes('setGrowLED')) {
        standbyLightsOffAccepted = false;
      } else {
        try {
          // Firmware 4014 can restore the prior grow-light level as the
          // StandBy transition completes. Send the explicit all-channels-off
          // command after mode confirmation so StandBy is a genuinely dark
          // maintenance state.
          const lightsOff = await invokeDeviceFunction(
            device,
            'setGrowLED',
            '111111,000000000000'
          );
          standbyLightsOffAccepted = Number(lightsOff.return_value) >= 0;
        } catch {
          standbyLightsOffAccepted = false;
        }
      }
    }
    const fullyConfirmed = confirmed && standbyLightsOffAccepted;
    recordActivity(
      fullyConfirmed ? 'success' : 'warning',
      fullyConfirmed
        ? requestedMode === 'StandBy'
          ? 'System mode confirmed: StandBy; grow lights off requested'
          : `System mode confirmed: ${requestedMode}`
        : confirmed && requestedMode === 'StandBy'
          ? 'StandBy mode confirmed, but the grow-light off command was not accepted'
        : `System mode was not changed to ${requestedMode}; Mary reports ${reportedMode || 'unknown'}`
    );
    return {
      ok: fullyConfirmed,
      returnValue: result.return_value,
      message: fullyConfirmed
        ? requestedMode === 'StandBy'
          ? 'Mary confirmed StandBy mode and accepted the grow-lights-off command'
          : `Mary confirmed ${requestedMode} mode`
        : confirmed && requestedMode === 'StandBy'
          ? 'Mary entered StandBy, but did not accept the grow-lights-off command'
        : `Mary did not confirm ${requestedMode} mode and reports ${reportedMode || 'an unknown mode'}`
    };
  }

  if (!(input.command === 'accent' && input.effectFrame === true)) {
    recordActivity(
      Number(result.return_value) < 0 ? 'warning' : 'success',
      `${spec.message} — device returned ${result.return_value}`
    );
  }
  const accepted = Number(result.return_value) >= 0;
  const responseMessage = !accepted && input.command === 'growLight'
    ? 'Grow-light command rejected by the factory controller'
    : spec.message;

  return {
    ok: accepted,
    returnValue: result.return_value,
    message: responseMessage
  };
}

function sendJson(response, status, value) {
  const body = JSON.stringify(value);
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY'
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

function serveFile(response, filename) {
  const filePath = path.join(uiDir, filename);
  if (!fs.existsSync(filePath)) {
    sendJson(response, 404, { error: 'Not found' });
    return;
  }
  const body = fs.readFileSync(filePath);
  response.writeHead(200, {
    'Content-Type': contentTypes[path.extname(filename)] || 'application/octet-stream',
    'Content-Length': body.length,
    'Cache-Control': filename === 'index.html' ? 'no-store' : 'no-cache',
    'Content-Security-Policy':
      "default-src 'self'; style-src 'self'; script-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'",
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY'
  });
  response.end(body);
}

const onboarding = createOnboarding({
  codeRoot,
  dataRoot,
  cloudRequest,
  ownedDevices
});

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${host}:${port}`);

    if (request.method === 'GET' && url.pathname === '/api/devices') {
      const devices = await ownedDevices();
      sendJson(response, 200, {
        devices: devices.map((device) => ({
          id: device.id,
          name: device.name || 'Mary',
          connected: Boolean(device.connected),
          profile: deviceProfile(device.id)
        }))
      });
      return;
    }

    if (request.method === 'GET' && url.pathname === '/api/status') {
      const deviceID = url.searchParams.get('deviceId') || '';
      sendJson(response, 200, await serializeDeviceIo(() => currentStatus(deviceID)));
      return;
    }

    if (request.method === 'GET' && url.pathname === '/api/telemetry') {
      const deviceID = url.searchParams.get('deviceId') || '';
      sendJson(response, 200, await serializeDeviceIo(() => currentTelemetry(deviceID)));
      return;
    }

    if (request.method === 'GET' && url.pathname === '/api/onboarding/status') {
      sendJson(response, 200, await onboarding.status());
      return;
    }

    if (
      request.method === 'POST' &&
      [
        '/api/onboarding/identify',
        '/api/onboarding/trust',
        '/api/onboarding/wifi',
        '/api/onboarding/claim',
        '/api/onboarding/reset'
      ].includes(url.pathname)
    ) {
      if (request.headers['x-mary-control'] !== 'local') {
        sendJson(response, 403, { error: 'Missing local-control header' });
        return;
      }
      const input = await readJsonBody(request);
      if (url.pathname === '/api/onboarding/identify') {
        sendJson(response, 200, await onboarding.identify(input));
      } else if (url.pathname === '/api/onboarding/trust') {
        sendJson(response, 200, await onboarding.trustLocalServer(input));
      } else if (url.pathname === '/api/onboarding/wifi') {
        sendJson(response, 200, await onboarding.configureWifi(input));
      } else if (url.pathname === '/api/onboarding/reset') {
        sendJson(response, 200, onboarding.reset());
      } else {
        sendJson(response, 200, await onboarding.claim(input));
      }
      return;
    }

    if (request.method === 'GET' && url.pathname === '/api/automation') {
      const device = await ownedDevice(url.searchParams.get('deviceId') || '');
      if (!device) {
        throw new Error('No Mary device is configured');
      }
      const saved = readAutomation(device.id);
      const preview = automationPreview(saved);
      preview.config.appliedAt = saved.appliedAt || null;
      sendJson(response, 200, preview);
      return;
    }

    if (request.method === 'GET' && url.pathname === '/api/grow-plan') {
      const device = await ownedDevice(url.searchParams.get('deviceId') || '');
      if (!device) throw new Error('No Mary device is configured');
      sendJson(response, 200, { plan: readGrowPlan(device.id) });
      return;
    }

    if (request.method === 'POST' && url.pathname === '/api/device-profile') {
      if (request.headers['x-mary-control'] !== 'local') {
        sendJson(response, 403, { error: 'Missing local-control header' });
        return;
      }
      const input = await readJsonBody(request);
      const device = await ownedDevice(input.deviceId);
      if (!device) {
        throw new Error('No Mary device is configured');
      }
      if (typeof input.waterHardwareEnabled !== 'boolean') {
        throw new Error('Water-hardware setting must be enabled or disabled');
      }
      const profile = writeDeviceProfile(device.id, {
        waterHardwareEnabled: input.waterHardwareEnabled
      });
      recordActivity(
        'success',
        `Water hardware ${profile.waterHardwareEnabled ? 'enabled' : 'disabled'} for ${device.name || 'Mary'}`
      );
      sendJson(response, 200, {
        ok: true,
        profile,
        message: `Hardware profile saved for ${device.name || 'Mary'}`
      });
      return;
    }

    if (request.method === 'POST' && url.pathname === '/api/automation/preview') {
      if (request.headers['x-mary-control'] !== 'local') {
        sendJson(response, 403, { error: 'Missing local-control header' });
        return;
      }
      sendJson(response, 200, automationPreview(await readJsonBody(request)));
      return;
    }

    if (request.method === 'POST' && url.pathname === '/api/grow-plan/preview') {
      if (request.headers['x-mary-control'] !== 'local') {
        sendJson(response, 403, { error: 'Missing local-control header' });
        return;
      }
      sendJson(response, 200, growPlanPreview(await readJsonBody(request)));
      return;
    }

    if (request.method === 'POST' && url.pathname === '/api/grow-plan/apply') {
      if (request.headers['x-mary-control'] !== 'local') {
        sendJson(response, 403, { error: 'Missing local-control header' });
        return;
      }
      const input = await readJsonBody(request);
      sendJson(response, 200, await serializeDeviceIo(() => applyGrowPlan(input)));
      return;
    }

    if (request.method === 'POST' && url.pathname === '/api/automation/apply') {
      if (request.headers['x-mary-control'] !== 'local') {
        sendJson(response, 403, { error: 'Missing local-control header' });
        return;
      }
      const input = await readJsonBody(request);
      sendJson(response, 200, await serializeDeviceIo(() => applyAutomationSchedule(input)));
      return;
    }

    if (request.method === 'POST' && url.pathname === '/api/command') {
      if (request.headers['x-mary-control'] !== 'local') {
        sendJson(response, 403, { error: 'Missing local-control header' });
        return;
      }
      const input = await readJsonBody(request);
      sendJson(response, 200, await serializeDeviceIo(() => runCommand(input)));
      return;
    }

    if (request.method === 'GET' && url.pathname === '/health') {
      sendJson(response, 200, { ok: true });
      return;
    }

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
      serveFile(response, 'index.html');
      return;
    }
    if (request.method === 'GET' && url.pathname === '/styles.css') {
      serveFile(response, 'styles.css');
      return;
    }
    if (request.method === 'GET' && url.pathname === '/app.js') {
      serveFile(response, 'app.js');
      return;
    }

    sendJson(response, 404, { error: 'Not found' });
  } catch (error) {
    recordActivity('error', error.message || 'Unexpected local-control error');
    sendJson(response, error.status || 500, {
      error: error.message || 'Unexpected local-control error'
    });
  }
});

fs.mkdirSync(path.dirname(pidPath), { recursive: true });
fs.writeFileSync(pidPath, `${process.pid}\n`);

server.listen(port, host, () => {
  recordActivity('success', 'Local Mary controller started');
  console.log(`Mary local controller: http://${host}:${port}`);
});
