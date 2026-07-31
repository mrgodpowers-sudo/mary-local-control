'use strict';

const elements = {
  dashboardTabButton: document.querySelector('#dashboardTabButton'),
  healthTabButton: document.querySelector('#healthTabButton'),
  setupTabButton: document.querySelector('#setupTabButton'),
  howToTabButton: document.querySelector('#howToTabButton'),
  dashboardView: document.querySelector('#dashboardView'),
  healthView: document.querySelector('#healthView'),
  setupView: document.querySelector('#setupView'),
  howToView: document.querySelector('#howToView'),
  healthOverall: document.querySelector('#healthOverall'),
  healthOverallTitle: document.querySelector('#healthOverallTitle'),
  healthOverallCopy: document.querySelector('#healthOverallCopy'),
  healthChecks: document.querySelector('#healthChecks'),
  healthRefreshButton: document.querySelector('#healthRefreshButton'),
  healthActionTitle: document.querySelector('#healthActionTitle'),
  healthActionCopy: document.querySelector('#healthActionCopy'),
  healthActionButton: document.querySelector('#healthActionButton'),
  healthDashboardButton: document.querySelector('#healthDashboardButton'),
  healthSupportSummary: document.querySelector('#healthSupportSummary'),
  healthCopyButton: document.querySelector('#healthCopyButton'),
  backupExportButton: document.querySelector('#backupExportButton'),
  backupFileInput: document.querySelector('#backupFileInput'),
  backupPreview: document.querySelector('#backupPreview'),
  backupPreviewTitle: document.querySelector('#backupPreviewTitle'),
  backupPreviewCopy: document.querySelector('#backupPreviewCopy'),
  backupImportButton: document.querySelector('#backupImportButton'),
  diagnosticSelect: document.querySelector('#diagnosticSelect'),
  diagnosticDescription: document.querySelector('#diagnosticDescription'),
  diagnosticSupervision: document.querySelector('#diagnosticSupervision'),
  diagnosticDoorField: document.querySelector('#diagnosticDoorField'),
  diagnosticDoorClosed: document.querySelector('#diagnosticDoorClosed'),
  diagnosticWaterField: document.querySelector('#diagnosticWaterField'),
  diagnosticWaterPath: document.querySelector('#diagnosticWaterPath'),
  diagnosticStartButton: document.querySelector('#diagnosticStartButton'),
  diagnosticResult: document.querySelector('#diagnosticResult'),
  diagnosticResultTitle: document.querySelector('#diagnosticResultTitle'),
  diagnosticResultCopy: document.querySelector('#diagnosticResultCopy'),
  diagnosticObservation: document.querySelector('#diagnosticObservation'),
  diagnosticObservedButton: document.querySelector('#diagnosticObservedButton'),
  diagnosticNotObservedButton: document.querySelector('#diagnosticNotObservedButton'),
  setupOverallStatus: document.querySelector('#setupOverallStatus'),
  setupOverallTitle: document.querySelector('#setupOverallTitle'),
  setupOverallCopy: document.querySelector('#setupOverallCopy'),
  setupAnotherButton: document.querySelector('#setupAnotherButton'),
  setupLayoutInstruction: document.querySelector('#setupLayoutInstruction'),
  setupPhysicalSafety: document.querySelector('#setupPhysicalSafety'),
  setupCabinetContinueButton: document.querySelector('#setupCabinetContinueButton'),
  setupSerialPort: document.querySelector('#setupSerialPort'),
  setupDetectButton: document.querySelector('#setupDetectButton'),
  setupUsbResult: document.querySelector('#setupUsbResult'),
  setupIdentifyButton: document.querySelector('#setupIdentifyButton'),
  setupDeviceId: document.querySelector('#setupDeviceId'),
  setupLocalEndpoint: document.querySelector('#setupLocalEndpoint'),
  setupTrustConfirmation: document.querySelector('#setupTrustConfirmation'),
  setupTrustButton: document.querySelector('#setupTrustButton'),
  setupTrustSkipButton: document.querySelector('#setupTrustSkipButton'),
  setupWifiNetwork: document.querySelector('#setupWifiNetwork'),
  setupWifiNetworks: document.querySelector('#setupWifiNetworks'),
  setupWifiSecurity: document.querySelector('#setupWifiSecurity'),
  setupWifiPassword: document.querySelector('#setupWifiPassword'),
  setup24GhzConfirmation: document.querySelector('#setup24GhzConfirmation'),
  setupWifiButton: document.querySelector('#setupWifiButton'),
  setupVerifyResult: document.querySelector('#setupVerifyResult'),
  setupVerifyButton: document.querySelector('#setupVerifyButton'),
  setupOpenDashboardButton: document.querySelector('#setupOpenDashboardButton'),
  setupMessage: document.querySelector('#setupMessage'),
  deviceSelect: document.querySelector('#deviceSelect'),
  connection: document.querySelector('#connection'),
  connectionText: document.querySelector('#connectionText'),
  mode: document.querySelector('#mode'),
  standbyButton: document.querySelector('#standbyButton'),
  growingButton: document.querySelector('#growingButton'),
  climateOffButton: document.querySelector('#climateOffButton'),
  climateCoolButton: document.querySelector('#climateCoolButton'),
  climateHeatButton: document.querySelector('#climateHeatButton'),
  glassFogButton: document.querySelector('#glassFogButton'),
  glassClearButton: document.querySelector('#glassClearButton'),
  growOffButton: document.querySelector('#growOffButton'),
  growOnButton: document.querySelector('#growOnButton'),
  airOffButton: document.querySelector('#airOffButton'),
  airOnButton: document.querySelector('#airOnButton'),
  statusCopy: document.querySelector('#statusCopy'),
  automationAuthority: document.querySelector('#automationAuthority'),
  automationAuthorityState: document.querySelector('#automationAuthorityState'),
  automationAuthorityTitle: document.querySelector('#automationAuthorityTitle'),
  automationAuthorityCopy: document.querySelector('#automationAuthorityCopy'),
  updatedAt: document.querySelector('#updatedAt'),
  ambientTemp: document.querySelector('#ambientTemp'),
  humidity: document.querySelector('#humidity'),
  waterLevel: document.querySelector('#waterLevel'),
  waterLevelUnit: document.querySelector('#waterLevelUnit'),
  waterSensorState: document.querySelector('#waterSensorState'),
  waterReminderCopy: document.querySelector('#waterReminderCopy'),
  maintenanceList: document.querySelector('#maintenanceList'),
  notificationButton: document.querySelector('#notificationButton'),
  waterPumpState: document.querySelector('#waterPumpState'),
  waterOffButton: document.querySelector('#waterOffButton'),
  waterStartButton: document.querySelector('#waterStartButton'),
  waterTestButton: document.querySelector('#waterTestButton'),
  acState: document.querySelector('#acState'),
  scheduleState: document.querySelector('#scheduleState'),
  schedulePreset: document.querySelector('#schedulePreset'),
  scheduleStart: document.querySelector('#scheduleStart'),
  scheduleEnd: document.querySelector('#scheduleEnd'),
  scheduleSpectrum: document.querySelector('#scheduleSpectrum'),
  scheduleBrightness: document.querySelector('#scheduleBrightness'),
  scheduleBrightnessValue: document.querySelector('#scheduleBrightnessValue'),
  scheduleDayTemperature: document.querySelector('#scheduleDayTemperature'),
  scheduleDayFahrenheit: document.querySelector('#scheduleDayFahrenheit'),
  scheduleNightTemperature: document.querySelector('#scheduleNightTemperature'),
  scheduleNightFahrenheit: document.querySelector('#scheduleNightFahrenheit'),
  scheduleAirflow: document.querySelector('#scheduleAirflow'),
  schedulePumpRatio: document.querySelector('#schedulePumpRatio'),
  scheduleApplyButton: document.querySelector('#scheduleApplyButton'),
  scheduleCopy: document.querySelector('#scheduleCopy'),
  pcbTemp: document.querySelector('#pcbTemp'),
  climateState: document.querySelector('#climateState'),
  glassState: document.querySelector('#glassState'),
  growLight: document.querySelector('#growLight'),
  growLightValue: document.querySelector('#growLightValue'),
  airPump: document.querySelector('#airPump'),
  airPumpValue: document.querySelector('#airPumpValue'),
  accentColor: document.querySelector('#accentColor'),
  accentEffectPreset: document.querySelector('#accentEffectPreset'),
  accentEffectDescription: document.querySelector('#accentEffectDescription'),
  accentEffectStatus: document.querySelector('#accentEffectStatus'),
  accentEffectStartButton: document.querySelector('#accentEffectStartButton'),
  accentEffectStopButton: document.querySelector('#accentEffectStopButton'),
  frontTemp: document.querySelector('#frontTemp'),
  middleTemp: document.querySelector('#middleTemp'),
  rearTemp: document.querySelector('#rearTemp'),
  waterTemp: document.querySelector('#waterTemp'),
  ceTemp: document.querySelector('#ceTemp'),
  intakeFan: document.querySelector('#intakeFan'),
  exhaustFan: document.querySelector('#exhaustFan'),
  fanSystemState: document.querySelector('#fanSystemState'),
  fanSystemCopy: document.querySelector('#fanSystemCopy'),
  intakeFanStatus: document.querySelector('#intakeFanStatus'),
  exhaustFanStatus: document.querySelector('#exhaustFanStatus'),
  intakeFanTach: document.querySelector('#intakeFanTach'),
  exhaustFanTach: document.querySelector('#exhaustFanTach'),
  growPlantProfile: document.querySelector('#growPlantProfile'),
  growPlantProfileSummary: document.querySelector('#growPlantProfileSummary'),
  growCultivar: document.querySelector('#growCultivar'),
  growCultivarTypeField: document.querySelector('#growCultivarTypeField'),
  growCultivarType: document.querySelector('#growCultivarType'),
  growFloweringTypeField: document.querySelector('#growFloweringTypeField'),
  growFloweringType: document.querySelector('#growFloweringType'),
  growOrigin: document.querySelector('#growOrigin'),
  growSeedStateField: document.querySelector('#growSeedStateField'),
  growSeedState: document.querySelector('#growSeedState'),
  growStartingPhase: document.querySelector('#growStartingPhase'),
  growLightsOn: document.querySelector('#growLightsOn'),
  growHeightTrigger: document.querySelector('#growHeightTrigger'),
  growHeightTriggerField: document.querySelector('#growHeightTriggerField'),
  growPlanState: document.querySelector('#growPlanState'),
  growPlanResetButton: document.querySelector('#growPlanResetButton'),
  growPlanPreviewButton: document.querySelector('#growPlanPreviewButton'),
  growPlanApplyButton: document.querySelector('#growPlanApplyButton'),
  growPlanOutput: document.querySelector('#growPlanOutput'),
  growPlanSummary: document.querySelector('#growPlanSummary'),
  growPlanList: document.querySelector('#growPlanList'),
  firmware: document.querySelector('#firmware'),
  activityList: document.querySelector('#activityList'),
  refreshButton: document.querySelector('#refreshButton'),
  waterHardwareToggle: document.querySelector('#waterHardwareToggle'),
  profileSaveButton: document.querySelector('#profileSaveButton'),
  confirmDialog: document.querySelector('#confirmDialog'),
  confirmTitle: document.querySelector('#confirmTitle'),
  confirmCopy: document.querySelector('#confirmCopy'),
  confirmButton: document.querySelector('#confirmButton'),
  toast: document.querySelector('#toast')
};

let refreshTimer;
let pendingConfirmation = null;
let remindersEnabled =
  localStorage.getItem('maryRemindersEnabled') === 'true' ||
  localStorage.getItem('maryWaterAlertsEnabled') === 'true';
let activeDeviceId = localStorage.getItem('maryActiveDeviceId') || '';
let activeWaterHardware = false;
let currentGrowPlan = null;
let onboardingStatus = null;
let onboardingDeviceId = '';
let onboardingVerificationTimer = null;
let healthSummaryText = '';
let fanNoFeedbackSince = 0;
let lastDiagnostic = null;
let commandConfirmationInProgress = false;
let latestStatusData = null;
let pendingPortableBackup = null;
let accentEffectToken = 0;
let accentEffectPromise = null;
let accentEffectRunning = false;
let accentEffectStopping = false;
let accentEffectRestore = null;

const accentEffectPresets = {
  'gentle-pulse': {
    label: 'Gentle pulse',
    description: 'Slowly brightens and dims the selected accent color.',
    colorSource: 'accent'
  },
  'ocean-drift': {
    label: 'Ocean drift',
    description: 'Moves slowly through deep blue, ocean blue, teal, and aqua.',
    colors: ['#062A4A', '#075985', '#0E7490', '#14B8A6', '#67E8F9', '#0E7490']
  },
  'sunset-glow': {
    label: 'Sunset glow',
    description: 'Cycles through warm amber, orange, coral, and soft magenta.',
    colors: ['#7C2D12', '#C2410C', '#F59E0B', '#FB7185', '#BE185D', '#C2410C']
  },
  'forest-shimmer': {
    label: 'Forest shimmer',
    description: 'Blends dark forest green, leaf green, lime, and a soft return.',
    colors: ['#052E16', '#166534', '#22C55E', '#84CC16', '#22C55E', '#166534']
  },
  'lavender-dream': {
    label: 'Lavender dream',
    description: 'Drifts through violet, lavender, orchid, and dusky purple.',
    colors: ['#2E1065', '#6D28D9', '#A855F7', '#E879F9', '#9333EA', '#6D28D9']
  },
  'rainbow-drift': {
    label: 'Rainbow drift',
    description: 'A relaxed tour through six colors without rapid flashing.',
    colors: ['#EF4444', '#F59E0B', '#84CC16', '#14B8A6', '#3B82F6', '#A855F7']
  },
  candlelight: {
    label: 'Candlelight',
    description: 'A warm, gently changing amber glow inspired by candlelight.',
    colors: ['#401300', '#7C2D12', '#B45309', '#F59E0B', '#FBBF24', '#B45309']
  },
  moonlight: {
    label: 'Moonlight',
    description: 'Moves between midnight blue and a cool, pale blue glow.',
    colors: ['#030712', '#111C44', '#1E3A8A', '#60A5FA', '#BFDBFE', '#1E3A8A']
  },
  'top-front-wave': {
    label: 'Top/front wave',
    description: 'Passes the selected color slowly between the top and front lights.',
    split: 'wave'
  },
  'aurora-split': {
    label: 'Aurora split',
    description: 'Swaps teal and violet between the top and front lights.',
    split: 'aurora'
  }
};

function showAppView(viewName, savePreference = true) {
  const validView = ['dashboard', 'health', 'setup', 'how-to'].includes(viewName)
    ? viewName
    : 'dashboard';
  const views = [
    { name: 'dashboard', button: elements.dashboardTabButton, panel: elements.dashboardView },
    { name: 'health', button: elements.healthTabButton, panel: elements.healthView },
    { name: 'setup', button: elements.setupTabButton, panel: elements.setupView },
    { name: 'how-to', button: elements.howToTabButton, panel: elements.howToView }
  ];
  for (const view of views) {
    const active = view.name === validView;
    view.panel.hidden = !active;
    view.button.classList.toggle('is-active', active);
    view.button.setAttribute('aria-selected', String(active));
    view.button.tabIndex = active ? 0 : -1;
  }
  if (savePreference) localStorage.setItem('maryActiveView', validView);
  if (validView === 'setup') refreshOnboardingStatus();
  if (validView === 'health') refreshHealth();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

elements.dashboardTabButton.addEventListener('click', () => showAppView('dashboard'));
elements.healthTabButton.addEventListener('click', () => showAppView('health'));
elements.setupTabButton.addEventListener('click', () => showAppView('setup'));
elements.howToTabButton.addEventListener('click', () => showAppView('how-to'));

[
  elements.dashboardTabButton,
  elements.healthTabButton,
  elements.setupTabButton,
  elements.howToTabButton
].forEach((tab, index, tabs) => {
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextTab = tabs[(index + direction + tabs.length) % tabs.length];
    nextTab.click();
    nextTab.focus();
  });
});

function maskedDeviceId(deviceId) {
  const value = String(deviceId || '');
  if (value.length < 10) return value || 'Not assigned';
  return `${value.slice(0, 4)}...${value.slice(-4)}`;
}

function redactSupportText(value) {
  return String(value || '').replace(/\b[0-9a-f]{24}\b/gi, (deviceId) =>
    maskedDeviceId(deviceId)
  );
}

function healthDate(value) {
  if (!value) return 'Not reported';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 'Not reported' : date.toLocaleString();
}

function healthCheck(state, title, message) {
  return { state, title, message };
}

function fanHealth(sensor) {
  if (!sensor) {
    fanNoFeedbackSince = 0;
    return healthCheck('info', 'Lower fan feedback', 'Waiting for live cabinet telemetry.');
  }

  if (String(sensor.mode || '').toLowerCase() !== 'growing') {
    fanNoFeedbackSince = 0;
    return healthCheck(
      'info',
      'Lower fan feedback',
      `${sensor.mode || 'The current mode'} does not require a lower-fan movement check. The firmware may retain nonzero target values while the fans are stopped.`
    );
  }

  const targets = [Number(sensor.inFanS), Number(sensor.outFanS)].filter(Number.isFinite);
  const feedback = [
    Number(sensor.inFan1),
    Number(sensor.inFan2),
    Number(sensor.outFan1),
    Number(sensor.outFan2)
  ].filter(Number.isFinite);

  if (!targets.length || !feedback.length) {
    fanNoFeedbackSince = 0;
    return healthCheck(
      'info',
      'Lower fan feedback',
      'This firmware did not provide enough fan data for an automatic check.'
    );
  }

  const requested = targets.some((value) => value > 0);
  const moving = feedback.some((value) => value > 0);
  if (!requested) {
    fanNoFeedbackSince = 0;
    return healthCheck(
      'info',
      'Lower fan feedback',
      'Mary is not currently requesting lower-fan airflow. Zero tachometer values are normal in this state.'
    );
  }
  if (!moving) {
    if (!fanNoFeedbackSince) fanNoFeedbackSince = Date.now();
    const elapsedSeconds = Math.floor((Date.now() - fanNoFeedbackSince) / 1000);
    if (elapsedSeconds < 30) {
      return healthCheck(
        'info',
        'Lower fan feedback',
        `Airflow is requested. Confirming the zero tachometer reading for ${30 - elapsedSeconds} more seconds before showing a warning.`
      );
    }
    return healthCheck(
      'warning',
      'Lower fan feedback',
      'Airflow is requested, but no lower-fan movement is being reported. Inspect the filter and fan connections.'
    );
  }
  fanNoFeedbackSince = 0;
  return healthCheck(
    'pass',
    'Lower fan feedback',
    'At least one lower-fan tachometer is reporting movement while airflow is requested.'
  );
}

function waterHealth(data) {
  if (!data.profile?.waterHardwareEnabled) {
    return healthCheck(
      'info',
      'Water monitoring',
      'Water hardware is disabled for this cabinet. Continue the daily manual reservoir check.'
    );
  }
  if (data.water?.state === 'ok') {
    return healthCheck('pass', 'Water monitoring', 'The enabled water-level sensor is reporting normally.');
  }
  if (data.water?.state === 'low') {
    return healthCheck('warning', 'Water monitoring', 'The enabled water-level sensor reports low water.');
  }
  return healthCheck(
    'warning',
    'Water monitoring',
    'Water hardware is enabled, but the level reading is unavailable. Check the sensor before relying on alerts.'
  );
}

function renderHealthChecks(checks) {
  elements.healthChecks.replaceChildren();
  for (const check of checks) {
    const item = document.createElement('li');
    item.className = 'health-check';
    item.dataset.state = check.state;

    const icon = document.createElement('span');
    icon.className = 'health-check-icon';
    icon.setAttribute('aria-hidden', 'true');

    const copy = document.createElement('div');
    const title = document.createElement('strong');
    const message = document.createElement('p');
    title.textContent = check.title;
    message.textContent = check.message;
    copy.append(title, message);
    item.append(icon, copy);
    elements.healthChecks.append(item);
  }
}

function healthSummary(data, checks) {
  const sensor = data.sensor || {};
  const recentWarnings = (data.activity || [])
    .filter((entry) => entry.kind === 'warning' || entry.kind === 'error')
    .slice(0, 3)
    .map((entry) => `- ${healthDate(entry.time)}: ${redactSupportText(entry.message)}`);
  const fanTargets = [sensor.inFanS, sensor.outFanS]
    .map((value) => (Number.isFinite(Number(value)) ? String(value) : 'not reported'))
    .join(' / ');
  const fanFeedback = [sensor.inFan1, sensor.inFan2, sensor.outFan1, sensor.outFan2]
    .map((value) => (Number.isFinite(Number(value)) ? String(value) : 'not reported'))
    .join(' / ');
  let diagnosticHistory = [];
  try {
    const stored = JSON.parse(localStorage.getItem(diagnosticHistoryKey()) || '[]');
    if (Array.isArray(stored)) diagnosticHistory = stored.slice(0, 5);
  } catch {
    diagnosticHistory = [];
  }

  return [
    'Mary Local Control support summary',
    `Created: ${new Date().toLocaleString()}`,
    `Cabinet: ${data.name || 'Mary'}`,
    `Device ID: ${maskedDeviceId(data.deviceId)}`,
    `Local controller: Responding`,
    `Local cloud: Responding`,
    `Cabinet assignment: ${data.configured ? 'Configured' : 'Not configured'}`,
    `Cabinet connection: ${data.connected ? 'Online' : 'Offline'}`,
    `Last heard: ${healthDate(data.lastHeard)}`,
    `Firmware: ${sensor.fwVer || 'Not reported'}`,
    `Operating mode: ${sensor.mode || 'Not reported'}`,
    `Live telemetry: ${data.sensor ? 'Available' : 'Unavailable'}`,
    `Grow plan ready: ${data.growingReady ? 'Yes' : 'No'}`,
    `Water hardware profile: ${data.profile?.waterHardwareEnabled ? 'Enabled' : 'Disabled/manual'}`,
    `Water sensor: ${data.water?.state || 'Not reported'}`,
    `Lower fan targets (intake/exhaust): ${fanTargets}`,
    `Lower fan feedback: ${fanFeedback}`,
    `Browser reminders: ${
      'Notification' in window && Notification.permission === 'granted' && remindersEnabled
        ? 'Enabled'
        : 'Not enabled'
    }`,
    '',
    'Health checks:',
    ...checks.map((check) => `- ${check.title}: ${check.state.toUpperCase()} - ${check.message}`),
    '',
    'Recent warnings:',
    ...(recentWarnings.length ? recentWarnings : ['- None recorded']),
    '',
    'Supervised hardware observations:',
    ...(diagnosticHistory.length
      ? diagnosticHistory.map(
          (entry) =>
            `- ${healthDate(entry.time)}: ${redactSupportText(entry.label)} - ${
              entry.observed ? 'worked' : 'no visible change'
            }; telemetry ${entry.telemetryObserved ? 'changed' : 'not confirmed'}; safe-state restoration ${
              entry.restored ? 'confirmed' : 'not confirmed'
            }`
        )
      : ['- None recorded'])
  ].join('\n');
}

function setHealthAction(action, title, message, label = '') {
  elements.healthActionTitle.textContent = title;
  elements.healthActionCopy.textContent = message;
  elements.healthActionButton.dataset.action = action;
  elements.healthActionButton.textContent = label;
  elements.healthActionButton.hidden = !action;
  elements.healthDashboardButton.hidden = action === 'dashboard';
}

function renderHealth(data) {
  activeWaterHardware = Boolean(data.profile?.waterHardwareEnabled);
  updateDiagnosticForm();
  const checks = [
    healthCheck('pass', 'Local control app', 'This dashboard and its read-only health check are responding.'),
    healthCheck('pass', 'Private local cloud', 'The local cloud accepted this computer connection.'),
    data.configured
      ? healthCheck('pass', 'Cabinet assignment', `${data.name || 'Mary'} is assigned to this computer.`)
      : healthCheck('fail', 'Cabinet assignment', 'No Mary cabinet is assigned to this local controller.'),
    data.connected
      ? healthCheck('pass', 'Mary connection', `Mary is online. Last heard: ${healthDate(data.lastHeard)}.`)
      : data.configured
        ? healthCheck('warning', 'Mary connection', 'Mary is assigned but is not currently connected.')
        : healthCheck('info', 'Mary connection', 'Connection status will be available after a cabinet is assigned.'),
    data.sensor
      ? healthCheck('pass', 'Live telemetry', `Live cabinet readings are available in ${data.sensor.mode || 'an unknown'} mode.`)
      : healthCheck('warning', 'Live telemetry', 'No live sensor report is available from the cabinet.'),
    data.growingReady
      ? healthCheck('pass', 'Grow-plan readiness', 'A saved schedule or grow plan is available.')
      : healthCheck('info', 'Grow-plan readiness', 'No saved schedule or grow plan is ready. Growing mode will remain unavailable.'),
    waterHealth(data),
    fanHealth(data.sensor)
  ];

  renderHealthChecks(checks);
  const needsAttention = checks.some((check) => check.state === 'fail' || check.state === 'warning');
  elements.healthOverall.dataset.state = needsAttention ? 'attention' : 'healthy';
  elements.healthOverallTitle.textContent = needsAttention
    ? 'Mary needs attention'
    : 'Core systems look ready';
  elements.healthOverallCopy.textContent = needsAttention
    ? 'Review the marked checks and the recommended next step below.'
    : 'No connection or telemetry fault was found in this read-only check.';

  if (!data.configured) {
    setHealthAction(
      'setup',
      'Set up a Mary cabinet',
      'Use the USB wizard to read this cabinet ID, install the local-server connection, and send 2.4 GHz Wi-Fi.',
      'Open setup wizard'
    );
  } else if (!data.connected) {
    setHealthAction(
      'setup',
      'Wait 2 to 5 minutes, then recover the connection',
      'If the top light does not finish white and Mary remains offline, open setup and repeat the USB and Wi-Fi recovery.',
      'Open setup wizard'
    );
  } else if (!data.sensor) {
    setHealthAction(
      'refresh',
      'Power-cycle Mary and check again',
      'Turn Mary off for 30 seconds, restore power, wait 2 to 5 minutes, then run this read-only check again.',
      'Run check again'
    );
  } else if (!data.growingReady) {
    setHealthAction(
      'dashboard',
      'Create and save a grow plan',
      'The connection is working, but Growing mode needs a saved schedule or guided grow plan.',
      'Open grow-plan dashboard'
    );
  } else {
    setHealthAction(
      'dashboard',
      'Continue on the dashboard',
      'The local connection and live telemetry are available. Review any optional water or fan note before starting a grow.',
      'Open dashboard'
    );
  }

  healthSummaryText = healthSummary(data, checks);
  elements.healthSupportSummary.textContent = healthSummaryText;
  elements.healthCopyButton.disabled = false;
}

function renderHealthFailure(message) {
  const checks = [
    healthCheck('pass', 'Local control app', 'This dashboard is open and responding.'),
    healthCheck('fail', 'Private local cloud', message || 'The local cloud did not answer the health check.')
  ];
  renderHealthChecks(checks);
  elements.healthOverall.dataset.state = 'attention';
  elements.healthOverallTitle.textContent = 'Local Mary service needs attention';
  elements.healthOverallCopy.textContent =
    'The dashboard opened, but it could not complete the connection check.';
  setHealthAction(
    'refresh',
    'Restart Mary Local Control and check again',
    'Close this page, use the Start Mary desktop shortcut, wait for the dashboard to open, and run the check again.',
    'Run check again'
  );
  healthSummaryText = [
    'Mary Local Control support summary',
    `Created: ${new Date().toLocaleString()}`,
    'Local controller: Responding',
    `Private local cloud: Check failed - ${message || 'No response'}`,
    'Cabinet status: Not available'
  ].join('\n');
  elements.healthSupportSummary.textContent = healthSummaryText;
  elements.healthCopyButton.disabled = false;
}

async function refreshHealth() {
  elements.healthRefreshButton.disabled = true;
  elements.healthOverall.dataset.state = 'checking';
  elements.healthOverallTitle.textContent = 'Checking Mary';
  elements.healthOverallCopy.textContent = 'No hardware commands are being sent.';
  renderHealthChecks([
    healthCheck('checking', 'Reading local services', 'Checking the selected cabinet and its latest telemetry.')
  ]);
  try {
    const response = await fetch(deviceUrl('/api/status'), { cache: 'no-store' });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'The local cloud did not answer.');
    renderHealth(data);
  } catch (error) {
    renderHealthFailure(error.message);
  } finally {
    elements.healthRefreshButton.disabled = false;
  }
}

elements.healthRefreshButton.addEventListener('click', refreshHealth);
elements.healthDashboardButton.addEventListener('click', () => showAppView('dashboard'));
elements.healthActionButton.addEventListener('click', () => {
  const action = elements.healthActionButton.dataset.action;
  if (action === 'setup') showAppView('setup');
  else if (action === 'dashboard') showAppView('dashboard');
  else if (action === 'refresh') refreshHealth();
});
elements.healthCopyButton.addEventListener('click', async () => {
  if (!healthSummaryText) return;
  try {
    await navigator.clipboard.writeText(healthSummaryText);
    showToast('Support summary copied');
  } catch {
    showToast('The browser could not copy the summary. Select the text and copy it manually.', true);
  }
});

function portableDiagnosticHistory() {
  try {
    const stored = JSON.parse(localStorage.getItem(diagnosticHistoryKey()) || '[]');
    if (!Array.isArray(stored)) return [];
    return stored.slice(0, 20).map((entry) => ({
      time: String(entry.time || ''),
      diagnostic: String(entry.diagnostic || ''),
      label: String(entry.label || '').slice(0, 80),
      observed: Boolean(entry.observed),
      telemetryObserved: Boolean(entry.telemetryObserved),
      restored: Boolean(entry.restored)
    }));
  } catch {
    return [];
  }
}

function portableMaintenanceTasks() {
  return readMaintenanceTasks().map((task) => ({
    id: task.id,
    nextDue: Number(task.nextDue),
    lastCompleted: task.lastCompleted || null
  }));
}

function downloadJson(filename, value) {
  const blob = new Blob([`${JSON.stringify(value, null, 2)}\n`], {
    type: 'application/json'
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

async function exportPortableBackup() {
  elements.backupExportButton.disabled = true;
  elements.backupExportButton.textContent = 'Preparing backup…';
  try {
    const requests = [
      fetch(deviceUrl('/api/status'), { cache: 'no-store' }),
      fetch('/api/automation/preview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Mary-Control': 'local'
        },
        body: JSON.stringify(scheduleInput())
      })
    ];
    if (currentGrowPlan) {
      requests.push(
        fetch('/api/grow-plan/preview', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Mary-Control': 'local'
          },
          body: JSON.stringify(currentGrowPlan)
        })
      );
    }
    const responses = await Promise.all(requests);
    const [status, automation, growPlan = null] = await Promise.all(
      responses.map((response) => response.json())
    );
    const [statusResponse, automationResponse, growPlanResponse] = responses;
    if (!statusResponse.ok) throw new Error(status.error || 'Unable to read cabinet settings');
    if (!automationResponse.ok) {
      throw new Error(automation.error || 'The current grow schedule is not valid');
    }
    if (growPlanResponse && !growPlanResponse.ok) {
      throw new Error(growPlan.error || 'The current grow-plan draft is not valid');
    }

    const backup = {
      format: 'mary-local-control-portable-backup',
      version: 1,
      createdAt: new Date().toISOString(),
      cabinetName: String(status.name || 'Mary').slice(0, 80),
      contents: {
        growPlan: growPlan?.plan || null,
        schedule: automation.config || null,
        maintenance: portableMaintenanceTasks(),
        diagnosticHistory: portableDiagnosticHistory(),
        waterHardwareWasEnabled: Boolean(status.profile?.waterHardwareEnabled)
      },
      safety: {
        containsCredentials: false,
        waterHardwareProfileIsReferenceOnly: true,
        hardwareCommandsRequiredAfterImport: true
      }
    };
    const date = new Date().toISOString().slice(0, 10);
    downloadJson(`mary-portable-backup-${date}.json`, backup);
    showToast('Portable Mary backup downloaded');
  } catch (error) {
    showToast(error.message, true);
  } finally {
    elements.backupExportButton.disabled = false;
    elements.backupExportButton.textContent = 'Export portable backup';
  }
}

function validPortableDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function validatedPortableMaintenance(input) {
  const incoming = Array.isArray(input) ? input : [];
  const byId = new Map(incoming.map((task) => [String(task.id || ''), task]));
  return defaultMaintenanceTasks.map((definition) => {
    const saved = byId.get(definition.id) || {};
    const nextDue = Number(saved.nextDue);
    return {
      ...definition,
      nextDue: Number.isFinite(nextDue)
        ? nextDue
        : Date.now() + definition.initialDelayDays * 24 * 60 * 60 * 1000,
      lastCompleted: validPortableDate(saved.lastCompleted)
    };
  });
}

function validatedPortableDiagnostics(input) {
  if (!Array.isArray(input)) return [];
  const allowed = new Set(['glass', 'grow-light', 'air-pump', 'cooling', 'heating', 'water-pump']);
  return input
    .filter((entry) => entry && allowed.has(String(entry.diagnostic || '')))
    .slice(0, 20)
    .map((entry) => ({
      time: validPortableDate(entry.time) || new Date().toISOString(),
      diagnostic: String(entry.diagnostic),
      label: String(entry.label || entry.diagnostic).slice(0, 80),
      observed: Boolean(entry.observed),
      telemetryObserved: Boolean(entry.telemetryObserved),
      restored: Boolean(entry.restored)
    }));
}

async function validatePortableBackup(file) {
  if (!file) return;
  pendingPortableBackup = null;
  elements.backupImportButton.disabled = true;
  elements.backupPreview.dataset.state = 'checking';
  elements.backupPreviewTitle.textContent = 'Checking backup';
  elements.backupPreviewCopy.textContent = 'Validating the file and its grow settings.';
  try {
    if (file.size > 1024 * 1024) throw new Error('The selected backup is larger than 1 MB');
    const backup = JSON.parse(await file.text());
    if (
      backup?.format !== 'mary-local-control-portable-backup' ||
      Number(backup?.version) !== 1 ||
      !backup.contents ||
      typeof backup.contents !== 'object'
    ) {
      throw new Error('This is not a supported Mary portable backup');
    }

    let growPlan = null;
    if (backup.contents.growPlan) {
      const response = await fetch('/api/grow-plan/preview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Mary-Control': 'local'
        },
        body: JSON.stringify(backup.contents.growPlan)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The backed-up grow plan is invalid');
      growPlan = data.plan;
    }

    let schedule = null;
    if (backup.contents.schedule) {
      const response = await fetch('/api/automation/preview', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Mary-Control': 'local'
        },
        body: JSON.stringify(backup.contents.schedule)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The backed-up schedule is invalid');
      schedule = data.config;
    }

    const maintenance = validatedPortableMaintenance(backup.contents.maintenance);
    const diagnostics = validatedPortableDiagnostics(backup.contents.diagnosticHistory);
    pendingPortableBackup = {
      cabinetName: String(backup.cabinetName || 'Mary').slice(0, 80),
      createdAt: validPortableDate(backup.createdAt),
      growPlan,
      schedule,
      maintenance,
      diagnostics,
      waterHardwareWasEnabled: Boolean(backup.contents.waterHardwareWasEnabled)
    };
    const parts = [
      growPlan ? `${growPlan.phases.length}-phase grow plan` : 'no grow plan',
      schedule ? 'factory schedule draft' : 'no factory schedule',
      `${maintenance.length} reminders`,
      `${diagnostics.length} test observations`
    ];
    elements.backupPreview.dataset.state = 'ready';
    elements.backupPreviewTitle.textContent = 'Backup is valid';
    elements.backupPreviewCopy.textContent =
      `${parts.join(' · ')}. Water hardware will remain unchanged.`;
    elements.backupImportButton.disabled = false;
  } catch (error) {
    elements.backupPreview.dataset.state = 'error';
    elements.backupPreviewTitle.textContent = 'Backup cannot be imported';
    elements.backupPreviewCopy.textContent = error.message;
    showToast(error.message, true);
  }
}

function populateScheduleDraft(config) {
  if (!config) return;
  elements.schedulePreset.value = config.recipe || 'custom';
  elements.scheduleStart.value = config.startTime;
  elements.scheduleEnd.value = config.endTime;
  elements.scheduleSpectrum.value = config.spectrum;
  elements.scheduleBrightness.value = config.brightness;
  elements.scheduleBrightnessValue.textContent = `${config.brightness}%`;
  elements.scheduleDayTemperature.value = config.dayTemperature;
  elements.scheduleNightTemperature.value = config.nightTemperature;
  elements.scheduleAirflow.value = String(config.airflow);
  elements.schedulePumpRatio.value = String(config.pumpRatio);
  updateScheduleTemperatureEquivalents();
  elements.scheduleState.textContent = 'Imported draft';
  elements.scheduleCopy.textContent = 'Review this imported schedule, then select Save schedule to Mary if you want to use it.';
}

function importPortableBackup() {
  if (!pendingPortableBackup) return;
  const backup = pendingPortableBackup;
  if (backup.growPlan) {
    const draft = { ...backup.growPlan, appliedAt: null, importedAt: new Date().toISOString() };
    localStorage.setItem(growDraftStorageKey(), JSON.stringify(draft));
    renderGrowPlan(draft);
  }
  populateScheduleDraft(backup.schedule);
  localStorage.setItem(maintenanceStorageKey(), JSON.stringify(backup.maintenance));
  localStorage.setItem(diagnosticHistoryKey(), JSON.stringify(backup.diagnostics));
  renderMaintenance();
  elements.backupPreview.dataset.state = 'imported';
  elements.backupPreviewTitle.textContent = 'Backup imported as drafts';
  elements.backupPreviewCopy.textContent =
    'Review the imported grow plan and schedule on the Dashboard. Nothing was sent to Mary and the water-hardware setting was not changed.';
  elements.backupImportButton.disabled = true;
  showToast('Portable settings restored; review and save the desired plan to Mary');
}

elements.backupExportButton.addEventListener('click', exportPortableBackup);
elements.backupFileInput.addEventListener('change', () => {
  validatePortableBackup(elements.backupFileInput.files?.[0]);
});
elements.backupImportButton.addEventListener('click', () => {
  if (!pendingPortableBackup) return;
  confirmAction(
    'Import this portable backup?',
    'This restores editable plan and schedule drafts, reminders, and test observations. It does not send commands to Mary or enable water hardware.',
    importPortableBackup
  );
});

const diagnosticDefinitions = {
  glass: {
    label: 'Electrochromic glass',
    description:
      'Mary will change the glass state for about 7 seconds, then restore the state reported before the test.'
  },
  'grow-light': {
    label: 'Grow lights',
    description:
      'Mary will request all grow-light channels at 10% for about 7 seconds, then turn them off. Keep the cabinet door closed.'
  },
  'air-pump': {
    label: 'Air pump',
    description:
      'Mary will run the root-aeration pump at the Quiet factory level for about 8 seconds, then restore its previous level.'
  },
  cooling: {
    label: 'Cooling',
    description:
      'Mary will request cooling for about 12 seconds, then restore the previous climate setting. Keep all airflow paths clear.'
  },
  heating: {
    label: 'Heating',
    description:
      'Mary will request heating for about 12 seconds, then restore the previous climate setting. Keep all airflow paths clear.'
  },
  'water-pump': {
    label: 'Water-transfer pump',
    description:
      'Mary will enter Watering mode, run the transfer pump for 3 seconds, explicitly stop it, and return to StandBy. This is available only when water hardware is enabled for the selected cabinet.'
  }
};

function updateDiagnosticForm() {
  const diagnostic = elements.diagnosticSelect.value;
  const definition = diagnosticDefinitions[diagnostic];
  const needsDoor = diagnostic === 'grow-light';
  const needsWater = diagnostic === 'water-pump';
  elements.diagnosticDescription.textContent = definition?.description || '';
  elements.diagnosticDoorField.hidden = !needsDoor;
  elements.diagnosticWaterField.hidden = !needsWater;
  if (!needsDoor) elements.diagnosticDoorClosed.checked = false;
  if (!needsWater) elements.diagnosticWaterPath.checked = false;

  const confirmationsReady =
    elements.diagnosticSupervision.checked &&
    (!needsDoor || elements.diagnosticDoorClosed.checked) &&
    (!needsWater || elements.diagnosticWaterPath.checked);
  const waterAvailable = !needsWater || activeWaterHardware;
  elements.diagnosticStartButton.disabled =
    !confirmationsReady ||
    !waterAvailable ||
    elements.connection.dataset.state !== 'online';
  elements.diagnosticStartButton.title = !waterAvailable
    ? 'Enable verified water hardware for this cabinet before testing the transfer pump'
    : '';
}

function setDiagnosticResult(state, title, message, showObservation = false) {
  elements.diagnosticResult.dataset.state = state;
  elements.diagnosticResultTitle.textContent = title;
  elements.diagnosticResultCopy.textContent = message;
  elements.diagnosticObservation.hidden = !showObservation;
}

function diagnosticHistoryKey() {
  return `maryDiagnosticHistory:${activeDeviceId || 'default'}`;
}

function saveDiagnosticObservation(observed) {
  if (!lastDiagnostic) return;
  let history = [];
  try {
    const stored = JSON.parse(localStorage.getItem(diagnosticHistoryKey()) || '[]');
    if (Array.isArray(stored)) history = stored;
  } catch {
    history = [];
  }
  history.unshift({
    time: new Date().toISOString(),
    diagnostic: lastDiagnostic.diagnostic,
    label: diagnosticDefinitions[lastDiagnostic.diagnostic]?.label || lastDiagnostic.diagnostic,
    observed,
    telemetryObserved: Boolean(lastDiagnostic.observedByTelemetry),
    restored: Boolean(lastDiagnostic.restored)
  });
  localStorage.setItem(diagnosticHistoryKey(), JSON.stringify(history.slice(0, 20)));
  elements.diagnosticObservation.hidden = true;
  setDiagnosticResult(
    observed ? 'success' : 'warning',
    observed ? 'Physical result recorded' : 'No physical change recorded',
    observed
      ? 'The component responded and the local app recorded your observation.'
      : 'The test was restored to its safe state. Inspect this component or its wiring before relying on it.'
  );
  showToast(observed ? 'Hardware test recorded as working' : 'Hardware test recorded as no visible change', !observed);
}

async function runSelectedDiagnostic() {
  const diagnostic = elements.diagnosticSelect.value;
  const definition = diagnosticDefinitions[diagnostic];
  elements.diagnosticStartButton.disabled = true;
  elements.diagnosticSelect.disabled = true;
  elements.diagnosticObservation.hidden = true;
  setDiagnosticResult(
    'running',
    `${definition?.label || 'Hardware'} test running`,
    'Stay at Mary. The local controller will automatically stop or restore the component before this test finishes.'
  );
  try {
    const response = await fetch('/api/command', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Mary-Control': 'local'
      },
      body: JSON.stringify({
        deviceId: activeDeviceId,
        command: 'hardwareDiagnostic',
        diagnostic,
        safetyConfirmed: true,
        supervisionConfirmed: elements.diagnosticSupervision.checked,
        doorClosedConfirmed: elements.diagnosticDoorClosed.checked,
        waterPathConfirmed: elements.diagnosticWaterPath.checked
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'The supervised hardware test failed');
    lastDiagnostic = data;
    setDiagnosticResult(
      data.ok ? 'success' : 'warning',
      data.restored ? 'Test completed and safe state restored' : 'Test completed',
      `${data.message}. Please record what you physically observed.`,
      true
    );
    await refreshStatus();
  } catch (error) {
    lastDiagnostic = null;
    setDiagnosticResult('error', 'Test stopped', error.message);
    showToast(error.message, true);
    await refreshStatus();
  } finally {
    elements.diagnosticSelect.disabled = false;
    updateDiagnosticForm();
  }
}

elements.diagnosticSelect.addEventListener('change', updateDiagnosticForm);
[
  elements.diagnosticSupervision,
  elements.diagnosticDoorClosed,
  elements.diagnosticWaterPath
].forEach((input) => input.addEventListener('change', updateDiagnosticForm));
elements.diagnosticStartButton.addEventListener('click', () => {
  const definition = diagnosticDefinitions[elements.diagnosticSelect.value];
  confirmAction(
    `Run the ${definition?.label || 'hardware'} test?`,
    'Only the selected component will run. Stay at the cabinet until the app confirms that the automatic stop or restoration command completed.',
    runSelectedDiagnostic
  );
});
elements.diagnosticObservedButton.addEventListener('click', () => saveDiagnosticObservation(true));
elements.diagnosticNotObservedButton.addEventListener('click', () => saveDiagnosticObservation(false));
updateDiagnosticForm();

const onboardingSteps = [
  document.querySelector('#setupCabinetStep'),
  document.querySelector('#setupUsbStep'),
  document.querySelector('#setupTrustStep'),
  document.querySelector('#setupWifiStep'),
  document.querySelector('#setupVerifyStep')
];

function selectedMaryLayout() {
  return document.querySelector('input[name="maryLayout"]:checked')?.value || 'unsure';
}

function showSetupMessage(message, state = '') {
  elements.setupMessage.textContent = message;
  elements.setupMessage.dataset.state = state;
}

function showSetupResult(element, message, state = '') {
  element.textContent = message;
  element.dataset.state = state;
}

function setOnboardingProgress(currentStep) {
  onboardingSteps.forEach((step, index) => {
    const stepNumber = index + 1;
    const state =
      currentStep > 5 || stepNumber < currentStep
        ? 'complete'
        : stepNumber === currentStep
          ? 'active'
          : 'locked';
    step.dataset.stepState = state;
    document.querySelector(`[data-progress-step="${stepNumber}"]`).dataset.state = state;
  });
}

function updateLayoutInstruction() {
  const layout = selectedMaryLayout();
  if (layout === 'early-hidden-usb') {
    elements.setupLayoutInstruction.textContent =
      'Unplug cabinet power. Remove the four Phillips screws along the upper rear edge and lift off the top cover. Beneath the wire bundle, the internal board has separate Reset and Setup buttons and a Micro-USB port that faces straight upward; the port is not accessible from outside. Connect the cable without pressing either board button. The top-cover LED wires can stay connected; support the cover so no wires are pulled. Keep the cable clear of all fan blades.';
  } else if (layout === 'two-button') {
    elements.setupLayoutInstruction.textContent =
      'Unplug cabinet power and inspect the exterior near the Reset and Setup controls for an edge-mounted Micro-USB opening. Use the outside opening only if the port is actually reachable; do not remove a panel unless the enclosure blocks access.';
  } else {
    elements.setupLayoutInstruction.textContent =
      'Unplug cabinet power before opening anything. First inspect for an exterior Micro-USB opening. If none exists and the cabinet has one external Reset button, remove the four-screw top cover and look beneath the wire bundle. The internal board may have separate Reset and Setup buttons beside a Micro-USB port that faces straight upward and is accessible only from inside. Connect the cable without pressing either board button. The top-cover LED wires can stay connected if the cover is supported.';
  }
}

function populateOnboardingStatus(data) {
  onboardingStatus = data;
  const record = data.record || {};
  onboardingDeviceId = record.deviceId || data.device?.id || onboardingDeviceId;
  elements.setupDeviceId.textContent = onboardingDeviceId || 'Not read';
  elements.setupLocalEndpoint.textContent = data.localEndpoint || 'Not ready';

  const currentPort = elements.setupSerialPort.value || record.serialPort || '';
  elements.setupSerialPort.replaceChildren();
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = data.ports.length ? 'Select Mary’s USB connection' : 'No USB controller detected';
  elements.setupSerialPort.append(placeholder);
  for (const port of data.ports) {
    const option = document.createElement('option');
    option.value = port.path;
    const identity =
      port.friendlyName || port.manufacturer || (port.likelyParticle ? 'Particle controller' : 'Serial device');
    option.textContent = `${port.path} — ${identity}${port.likelyParticle ? ' (likely Mary)' : ''}`;
    elements.setupSerialPort.append(option);
  }
  const availablePorts = data.ports.map((port) => port.path);
  const preferredPort =
    availablePorts.includes(currentPort)
      ? currentPort
      : data.ports.find((port) => port.likelyParticle)?.path || '';
  elements.setupSerialPort.value = preferredPort;
  elements.setupIdentifyButton.disabled = !preferredPort;

  elements.setupWifiNetworks.replaceChildren();
  for (const network of data.networks) {
    const option = document.createElement('option');
    option.value = network;
    elements.setupWifiNetworks.append(option);
  }

  if (!data.toolsReady || !data.localCloudReady) {
    elements.setupAnotherButton.hidden = true;
    elements.setupOverallStatus.dataset.state = 'error';
    elements.setupOverallTitle.textContent = 'Setup tools are not ready';
    elements.setupOverallCopy.textContent = data.toolsReady
      ? 'The local server key is still starting. Wait a few seconds and detect again.'
      : 'Install the bundled USB tools before onboarding another cabinet.';
  } else if (data.device?.connected) {
    elements.setupOverallStatus.dataset.state = 'complete';
    elements.setupOverallTitle.textContent = `${data.device.name} is online`;
    elements.setupOverallCopy.textContent = 'This cabinet is already connected to the local Mary server.';
    showSetupResult(
      elements.setupVerifyResult,
      `${data.device.name} is online. Setup is complete and the dashboard can control it.`,
      'success'
    );
    elements.setupOpenDashboardButton.hidden = false;
    elements.setupAnotherButton.hidden = false;
    elements.setupVerifyButton.disabled = true;
    setOnboardingProgress(6);
  } else {
    elements.setupAnotherButton.hidden = true;
    elements.setupOverallStatus.dataset.state = 'ready';
    elements.setupOverallTitle.textContent = 'This computer is ready';
    elements.setupOverallCopy.textContent = data.localEndpoint
      ? `Local device endpoint: ${data.localEndpoint}`
      : 'Connect Mary over USB to continue.';

    const cabinetConfirmed =
      localStorage.getItem('maryOnboardingCabinetConfirmed') === 'true';
    const trustSkipped = localStorage.getItem('maryOnboardingTrustSkipped') === 'true';
    if (record.wifiConfiguredAt) {
      setOnboardingProgress(5);
    } else if (record.trustedAt || trustSkipped) {
      setOnboardingProgress(4);
    } else if (record.deviceId) {
      setOnboardingProgress(3);
    } else if (cabinetConfirmed) {
      setOnboardingProgress(2);
    } else {
      setOnboardingProgress(1);
    }
  }

  if (record.deviceId) {
    showSetupResult(
      elements.setupUsbResult,
      `Mary detected on ${record.serialPort || 'USB'}. Device ID: ${record.deviceId}`,
      'success'
    );
  } else if (data.ports.length) {
    showSetupResult(
      elements.setupUsbResult,
      `${data.ports.length} USB serial connection${data.ports.length === 1 ? '' : 's'} found. Select the Mary controller, then read its ID.`
    );
  }
}

async function refreshOnboardingStatus(showMessage = false) {
  try {
    const response = await fetch('/api/onboarding/status', { cache: 'no-store' });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to check onboarding');
    populateOnboardingStatus(data);
    if (showMessage) {
      showSetupMessage(
        data.ports.length
          ? 'USB scan complete. Select Mary’s connection and read its device ID.'
          : 'No Mary USB controller was found. Check both ends of the data cable and select Detect Mary again.',
        data.ports.length ? 'success' : 'error'
      );
    }
    return data;
  } catch (error) {
    elements.setupOverallStatus.dataset.state = 'error';
    elements.setupOverallTitle.textContent = 'Setup check failed';
    elements.setupOverallCopy.textContent = error.message;
    if (showMessage) showSetupMessage(error.message, 'error');
    throw error;
  }
}

async function onboardingPost(pathname, body, timeout = 110_000) {
  const response = await fetch(pathname, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Mary-Control': 'local'
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeout)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Mary setup could not complete this step');
  return data;
}

elements.setupPhysicalSafety.addEventListener('change', () => {
  elements.setupCabinetContinueButton.disabled = !elements.setupPhysicalSafety.checked;
});

document.querySelectorAll('input[name="maryLayout"]').forEach((input) => {
  input.addEventListener('change', updateLayoutInstruction);
});

elements.setupCabinetContinueButton.addEventListener('click', () => {
  localStorage.setItem('maryOnboardingCabinetConfirmed', 'true');
  localStorage.setItem('maryOnboardingLayout', selectedMaryLayout());
  setOnboardingProgress(2);
  elements.setupUsbStep.scrollIntoView({ behavior: 'smooth', block: 'start' });
  refreshOnboardingStatus(true).catch(() => {});
});

elements.setupDetectButton.addEventListener('click', async () => {
  elements.setupDetectButton.disabled = true;
  showSetupMessage('Scanning Windows USB connections…');
  try {
    await refreshOnboardingStatus(true);
  } finally {
    elements.setupDetectButton.disabled = false;
  }
});

elements.setupSerialPort.addEventListener('change', () => {
  elements.setupIdentifyButton.disabled = !elements.setupSerialPort.value;
});

elements.setupIdentifyButton.addEventListener('click', async () => {
  const serialPort = elements.setupSerialPort.value;
  if (!serialPort) return;
  elements.setupIdentifyButton.disabled = true;
  showSetupMessage(
    'Reading Mary’s identity. Its controller may enter dark-blue listening mode electronically; no yellow cabinet light is required.'
  );
  showSetupResult(elements.setupUsbResult, `Contacting Mary on ${serialPort}…`);
  try {
    const data = await onboardingPost('/api/onboarding/identify', {
      serialPort,
      layout: selectedMaryLayout()
    }, 35_000);
    onboardingDeviceId = data.deviceId;
    elements.setupDeviceId.textContent = data.deviceId;
    showSetupResult(
      elements.setupUsbResult,
      `Mary found. Its device ID is ${data.deviceId}.`,
      'success'
    );
    showSetupMessage('Mary’s unique identity was read successfully.', 'success');
    setOnboardingProgress(3);
    elements.setupTrustStep.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (error) {
    showSetupResult(elements.setupUsbResult, error.message, 'error');
    showSetupMessage(error.message, 'error');
  } finally {
    elements.setupIdentifyButton.disabled = false;
  }
});

elements.setupTrustConfirmation.addEventListener('change', () => {
  elements.setupTrustButton.disabled = !elements.setupTrustConfirmation.checked;
});

elements.setupTrustButton.addEventListener('click', async () => {
  const serialPort = elements.setupSerialPort.value || onboardingStatus?.record?.serialPort;
  elements.setupTrustButton.disabled = true;
  showSetupMessage(
    'Installing this computer’s server connection. This can take about one minute; keep the cable connected.'
  );
  try {
    const data = await onboardingPost('/api/onboarding/trust', {
      serialPort,
      confirmed: elements.setupTrustConfirmation.checked
    });
    localStorage.removeItem('maryOnboardingTrustSkipped');
    elements.setupLocalEndpoint.textContent = data.localEndpoint;
    showSetupMessage(
      'The local server connection was installed. If Windows briefly disconnects and reconnects P1, that is expected.',
      'success'
    );
    setOnboardingProgress(4);
    elements.setupWifiStep.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (error) {
    showSetupMessage(error.message, 'error');
    elements.setupTrustButton.disabled = false;
  }
});

elements.setupTrustSkipButton.addEventListener('click', () => {
  localStorage.setItem('maryOnboardingTrustSkipped', 'true');
  showSetupMessage(
    'Server-key installation skipped. Use this only for a Mary that previously connected to this same local server.',
    'success'
  );
  setOnboardingProgress(4);
  elements.setupWifiStep.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

elements.setupWifiSecurity.addEventListener('change', () => {
  const unsecured = elements.setupWifiSecurity.value === 'NONE';
  elements.setupWifiPassword.disabled = unsecured;
  if (unsecured) elements.setupWifiPassword.value = '';
});

elements.setupWifiButton.addEventListener('click', async () => {
  const serialPort = elements.setupSerialPort.value || onboardingStatus?.record?.serialPort;
  elements.setupWifiButton.disabled = true;
  showSetupMessage('Sending the Wi-Fi settings over USB. The password will be deleted immediately afterward.');
  try {
    await onboardingPost('/api/onboarding/wifi', {
      serialPort,
      network: elements.setupWifiNetwork.value,
      security: elements.setupWifiSecurity.value,
      password: elements.setupWifiPassword.value,
      is24GhzConfirmed: elements.setup24GhzConfirmation.checked
    }, 65_000);
    elements.setupWifiPassword.value = '';
    showSetupMessage(
      'Wi-Fi settings were sent. Restore normal cabinet power if needed, then run the connection check.',
      'success'
    );
    setOnboardingProgress(5);
    elements.setupVerifyStep.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (error) {
    showSetupMessage(error.message, 'error');
  } finally {
    elements.setupWifiPassword.value = '';
    elements.setupWifiButton.disabled = false;
  }
});

function completeOnboarding(device) {
  if (onboardingVerificationTimer) {
    clearTimeout(onboardingVerificationTimer);
    onboardingVerificationTimer = null;
  }
  setOnboardingProgress(6);
  elements.setupOverallStatus.dataset.state = 'complete';
  elements.setupOverallTitle.textContent = `${device.name || 'Mary'} is online`;
  elements.setupOverallCopy.textContent = 'Onboarding is complete.';
  showSetupResult(
    elements.setupVerifyResult,
    `${device.name || 'Mary'} is connected to the local server. You can disconnect USB, replace the top cover if removed, and use the dashboard.`,
    'success'
  );
  elements.setupVerifyButton.disabled = true;
  elements.setupOpenDashboardButton.hidden = false;
  showSetupMessage('Mary onboarding completed successfully.', 'success');
  loadDevices();
}

async function verifyOnboarding(attempt = 1) {
  const maximumAttempts = 23;
  elements.setupVerifyButton.disabled = true;
  showSetupResult(
    elements.setupVerifyResult,
    `Checking for Mary on the local server… check ${attempt} of ${maximumAttempts}.`
  );
  try {
    const data = await onboardingPost('/api/onboarding/claim', {
      deviceId: onboardingDeviceId
    }, 12_000);
    if (data.connected) {
      completeOnboarding(data.device);
      return;
    }
    if (attempt >= maximumAttempts) {
      showSetupResult(
        elements.setupVerifyResult,
        'Mary is enrolled but has not reached this computer. Confirm normal cabinet power is on, the PC is on the same home network, and the selected Wi-Fi supports 2.4 GHz; then check again.',
        'error'
      );
      elements.setupVerifyButton.disabled = false;
      showSetupMessage('Mary is not online yet. No settings were erased; you can retry the Wi-Fi or verification step.', 'error');
      return;
    }
    onboardingVerificationTimer = setTimeout(() => verifyOnboarding(attempt + 1), 4000);
  } catch (error) {
    showSetupResult(elements.setupVerifyResult, error.message, 'error');
    elements.setupVerifyButton.disabled = false;
    showSetupMessage(error.message, 'error');
  }
}

elements.setupVerifyButton.addEventListener('click', () => {
  verifyOnboarding();
});

elements.setupOpenDashboardButton.addEventListener('click', () => {
  showAppView('dashboard');
});

elements.setupAnotherButton.addEventListener('click', async () => {
  elements.setupAnotherButton.disabled = true;
  showSetupMessage('Preparing a fresh onboarding session…');
  try {
    await onboardingPost('/api/onboarding/reset', {});
    localStorage.removeItem('maryOnboardingCabinetConfirmed');
    localStorage.removeItem('maryOnboardingTrustSkipped');
    onboardingDeviceId = '';
    elements.setupPhysicalSafety.checked = false;
    elements.setupCabinetContinueButton.disabled = true;
    elements.setupTrustConfirmation.checked = false;
    elements.setupTrustButton.disabled = true;
    elements.setup24GhzConfirmation.checked = false;
    elements.setupWifiNetwork.value = '';
    elements.setupWifiPassword.value = '';
    elements.setupOpenDashboardButton.hidden = true;
    elements.setupVerifyButton.disabled = false;
    showSetupResult(elements.setupUsbResult, 'No USB scan has run yet.');
    showSetupResult(elements.setupVerifyResult, 'Waiting to begin verification.');
    setOnboardingProgress(1);
    await refreshOnboardingStatus();
    showSetupMessage('Ready to set up another Mary.', 'success');
    elements.setupCabinetStep.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (error) {
    showSetupMessage(error.message, 'error');
  } finally {
    elements.setupAnotherButton.disabled = false;
  }
});

const savedLayout = localStorage.getItem('maryOnboardingLayout');
if (savedLayout) {
  const layoutInput = document.querySelector(`input[name="maryLayout"][value="${savedLayout}"]`);
  if (layoutInput) layoutInput.checked = true;
}
updateLayoutInstruction();

const defaultMaintenanceTasks = [
  { id: 'reservoir', label: 'Check and refill reservoir', intervalDays: 1, initialDelayDays: 0 },
  { id: 'roots', label: 'Inspect roots and tubing', intervalDays: 7, initialDelayDays: 7 },
  { id: 'nutrients', label: 'Change water and nutrient solution; check pH', intervalDays: 7, initialDelayDays: 7 },
  { id: 'airflow', label: 'Inspect and clean airflow paths', intervalDays: 30, initialDelayDays: 30 }
];

const recipePresets = {
  'gentle-start': {
    startTime: '06:00',
    endTime: '22:00',
    spectrum: 'vegetative',
    brightness: 30,
    dayTemperature: 24,
    nightTemperature: 20,
    airflow: 200,
    pumpRatio: 50
  },
  'leafy-greens': {
    startTime: '06:00',
    endTime: '22:00',
    spectrum: 'balanced',
    brightness: 45,
    dayTemperature: 23,
    nightTemperature: 19,
    airflow: 500,
    pumpRatio: 50
  },
  vegetative: {
    startTime: '05:00',
    endTime: '23:00',
    spectrum: 'vegetative',
    brightness: 60,
    dayTemperature: 25,
    nightTemperature: 20,
    airflow: 500,
    pumpRatio: 100
  },
  flowering: {
    startTime: '08:00',
    endTime: '20:00',
    spectrum: 'flowering',
    brightness: 70,
    dayTemperature: 25,
    nightTemperature: 20,
    airflow: 1200,
    pumpRatio: 100
  }
};

const growPhaseTemplates = [
  {
    id: 'germination',
    name: 'Germination',
    minimumDays: 1,
    maximumDays: 10,
    lightHours: 0,
    brightness: 0,
    spectrum: 'vegetative',
    dayTemperature: 24,
    nightTemperature: 20,
    airflow: 200,
    pumpRatio: 50,
    note: 'Keep lights off and check once daily. Advance manually after the seed sprouts.'
  },
  {
    id: 'seedling',
    name: 'Seedling',
    minimumDays: 7,
    maximumDays: 14,
    lightHours: 18,
    brightness: 30,
    spectrum: 'vegetative',
    dayTemperature: 24,
    nightTemperature: 20,
    airflow: 200,
    pumpRatio: 50,
    note: 'Use the humidity dome when relative humidity is below 45%.'
  },
  {
    id: 'early-vegetative',
    name: 'Early vegetative',
    minimumDays: 7,
    maximumDays: 14,
    lightHours: 18,
    brightness: 45,
    spectrum: 'vegetative',
    dayTemperature: 25,
    nightTemperature: 20,
    airflow: 500,
    pumpRatio: 100,
    note: 'Watch node development and inspect the plant daily.'
  },
  {
    id: 'vegetative',
    name: 'Vegetative',
    minimumDays: 21,
    maximumDays: 42,
    lightHours: 18,
    brightness: 60,
    spectrum: 'vegetative',
    dayTemperature: 25,
    nightTemperature: 20,
    airflow: 500,
    pumpRatio: 100,
    note: 'Photoperiod plants remain vegetative under the longer day.'
  },
  {
    id: 'transition',
    name: 'Transition to flower',
    minimumDays: 7,
    maximumDays: 14,
    lightHours: 12,
    brightness: 65,
    spectrum: 'balanced',
    dayTemperature: 25,
    nightTemperature: 20,
    airflow: 1200,
    pumpRatio: 100,
    note: 'Begin an uninterrupted 12-hour dark period for photoperiod flowering.'
  },
  {
    id: 'early-flower',
    name: 'Early flower',
    minimumDays: 14,
    maximumDays: 21,
    lightHours: 12,
    brightness: 70,
    spectrum: 'flowering',
    dayTemperature: 24,
    nightTemperature: 19,
    airflow: 1200,
    pumpRatio: 100,
    note: 'Maintain uninterrupted darkness and inspect developing flowers.'
  },
  {
    id: 'flower',
    name: 'Flower',
    minimumDays: 21,
    maximumDays: 35,
    lightHours: 12,
    brightness: 75,
    spectrum: 'flowering',
    dayTemperature: 24,
    nightTemperature: 19,
    airflow: 1200,
    pumpRatio: 100,
    note: 'Maintain airflow through the carbon filter and monitor humidity.'
  },
  {
    id: 'hardening',
    name: 'Hardening',
    minimumDays: 7,
    maximumDays: 14,
    lightHours: 12,
    brightness: 70,
    spectrum: 'flowering',
    dayTemperature: 23,
    nightTemperature: 18,
    airflow: 1200,
    pumpRatio: 100,
    note: 'Final flower-development phase before the nutrient-free flush.'
  },
  {
    id: 'flush',
    name: 'Flush',
    minimumDays: 7,
    maximumDays: 7,
    lightHours: 12,
    brightness: 60,
    spectrum: 'flowering',
    dayTemperature: 23,
    nightTemperature: 18,
    airflow: 1200,
    pumpRatio: 100,
    note: 'Mary’s guide describes one final week without nutrients.'
  }
];

const plantProfiles = {
  'cannabis-photoperiod': {
    label: 'Cannabis - photoperiod',
    category: 'cannabis',
    floweringType: 'photoperiod',
    cultivarType: 'hybrid',
    phaseIds: growPhaseTemplates.map((phase) => phase.id),
    summary:
      'Reconstructed Mary lifecycle with long vegetative days, a 12-hour flowering schedule, an optional height trigger, and high late-phase airflow.'
  },
  'cannabis-autoflower': {
    label: 'Cannabis - autoflower',
    category: 'cannabis',
    floweringType: 'autoflower',
    cultivarType: 'hybrid',
    phaseIds: growPhaseTemplates
      .filter((phase) => phase.id !== 'transition')
      .map((phase) => phase.id),
    summary:
      'Age-based cannabis lifecycle that keeps an 18-hour day through flowering and does not use a height or short-day flowering trigger.'
  },
  'leafy-greens': {
    label: 'Leafy greens',
    category: 'leafy-greens',
    floweringType: 'photoperiod',
    cultivarType: 'other',
    phaseIds: ['germination', 'seedling', 'early-vegetative', 'vegetative'],
    summary:
      'Conservative lettuce, kale, chard, and similar greens profile with a 12-hour mature light period, cool temperatures, and moderate airflow.',
    overrides: {
      germination: { dayTemperature: 22, nightTemperature: 18 },
      seedling: {
        name: 'Seedling',
        minimumDays: 7,
        maximumDays: 14,
        lightHours: 18,
        brightness: 25,
        spectrum: 'vegetative',
        dayTemperature: 22,
        nightTemperature: 18,
        airflow: 200,
        pumpRatio: 50,
        note: 'Begin gentle light after emergence and watch for stretching or leaf bleaching.'
      },
      'early-vegetative': {
        name: 'Early leaf growth',
        minimumDays: 10,
        maximumDays: 21,
        lightHours: 12,
        brightness: 35,
        spectrum: 'balanced',
        dayTemperature: 22,
        nightTemperature: 18,
        airflow: 200,
        pumpRatio: 100,
        note: 'Inspect leaf color, roots, and nutrient solution before increasing intensity.'
      },
      vegetative: {
        name: 'Harvest growth',
        minimumDays: 14,
        maximumDays: 42,
        lightHours: 12,
        brightness: 45,
        spectrum: 'balanced',
        dayTemperature: 22,
        nightTemperature: 18,
        airflow: 500,
        pumpRatio: 100,
        note: 'Harvest outer leaves as appropriate and extend this phase while the crop remains productive.'
      }
    }
  },
  'culinary-herbs': {
    label: 'Culinary herbs',
    category: 'herbs',
    floweringType: 'photoperiod',
    cultivarType: 'other',
    phaseIds: ['germination', 'seedling', 'early-vegetative', 'vegetative'],
    summary:
      'General basil, parsley, cilantro, mint, and similar herb profile with 12-hour mature days and repeated-harvest growth.',
    overrides: {
      germination: { dayTemperature: 23, nightTemperature: 18 },
      seedling: {
        name: 'Seedling',
        minimumDays: 7,
        maximumDays: 14,
        lightHours: 18,
        brightness: 25,
        spectrum: 'vegetative',
        dayTemperature: 23,
        nightTemperature: 18,
        airflow: 200,
        pumpRatio: 50,
        note: 'Begin light after emergence and keep young foliage away from intense light.'
      },
      'early-vegetative': {
        name: 'Early herb growth',
        minimumDays: 14,
        maximumDays: 28,
        lightHours: 12,
        brightness: 40,
        spectrum: 'balanced',
        dayTemperature: 23,
        nightTemperature: 18,
        airflow: 200,
        pumpRatio: 100,
        note: 'Begin light pruning only after the plant has established healthy roots and several leaf sets.'
      },
      vegetative: {
        name: 'Repeated harvest',
        minimumDays: 21,
        maximumDays: 90,
        lightHours: 12,
        brightness: 50,
        spectrum: 'balanced',
        dayTemperature: 23,
        nightTemperature: 18,
        airflow: 500,
        pumpRatio: 100,
        note: 'Extend this phase for repeated harvests while monitoring root health and plant vigor.'
      }
    }
  },
  'fruiting-vegetables': {
    label: 'Fruiting vegetables',
    category: 'fruiting-crops',
    floweringType: 'photoperiod',
    cultivarType: 'other',
    phaseIds: [
      'germination',
      'seedling',
      'early-vegetative',
      'vegetative',
      'transition',
      'early-flower',
      'flower',
      'hardening'
    ],
    summary:
      'General compact tomato, pepper, eggplant, and similar fruiting-crop profile. Hand pollination, pruning, and cultivar size still require direct attention.',
    overrides: {
      germination: { dayTemperature: 25, nightTemperature: 20 },
      seedling: {
        minimumDays: 10,
        maximumDays: 21,
        lightHours: 18,
        brightness: 30,
        dayTemperature: 24,
        nightTemperature: 18
      },
      'early-vegetative': {
        name: 'Early vegetative',
        minimumDays: 14,
        maximumDays: 28,
        lightHours: 18,
        brightness: 45,
        dayTemperature: 25,
        nightTemperature: 18,
        airflow: 500,
        pumpRatio: 100
      },
      vegetative: {
        minimumDays: 21,
        maximumDays: 42,
        lightHours: 18,
        brightness: 60,
        spectrum: 'balanced',
        dayTemperature: 25,
        nightTemperature: 18,
        airflow: 500,
        pumpRatio: 100,
        note: 'Use a compact/container cultivar and train growth to stay clear of lights and airflow paths.'
      },
      transition: {
        name: 'Bud and flower set',
        minimumDays: 14,
        maximumDays: 28,
        lightHours: 18,
        brightness: 65,
        spectrum: 'balanced',
        dayTemperature: 25,
        nightTemperature: 18,
        airflow: 850,
        pumpRatio: 100,
        note: 'Inspect flowers and provide pollination assistance when the crop requires it.'
      },
      'early-flower': {
        name: 'Early fruit set',
        minimumDays: 14,
        maximumDays: 28,
        lightHours: 18,
        brightness: 70,
        spectrum: 'flowering',
        dayTemperature: 25,
        nightTemperature: 18,
        airflow: 850,
        pumpRatio: 100
      },
      flower: {
        name: 'Fruit development',
        minimumDays: 28,
        maximumDays: 70,
        lightHours: 18,
        brightness: 75,
        spectrum: 'flowering',
        dayTemperature: 25,
        nightTemperature: 18,
        airflow: 1200,
        pumpRatio: 100,
        note: 'Support fruit weight, maintain airflow, and inspect daily for crowding, pests, and heat stress.'
      },
      hardening: {
        name: 'Ripening and harvest',
        minimumDays: 14,
        maximumDays: 56,
        lightHours: 18,
        brightness: 70,
        spectrum: 'flowering',
        dayTemperature: 24,
        nightTemperature: 18,
        airflow: 1200,
        pumpRatio: 100,
        note: 'Extend while fruit continues to ripen and the plant remains healthy.'
      }
    }
  },
  strawberries: {
    label: 'Strawberries',
    category: 'strawberries',
    floweringType: 'photoperiod',
    cultivarType: 'other',
    phaseIds: ['seedling', 'early-vegetative', 'vegetative', 'transition', 'flower', 'hardening'],
    summary:
      'General day-neutral strawberry starting profile using an 18-hour day, cooler nights, airflow during flowering, and a long harvest phase.',
    overrides: {
      seedling: {
        name: 'Establishment',
        minimumDays: 10,
        maximumDays: 21,
        lightHours: 18,
        brightness: 30,
        spectrum: 'vegetative',
        dayTemperature: 22,
        nightTemperature: 15,
        airflow: 200,
        pumpRatio: 50,
        note: 'Use a healthy plug or runner plant and confirm new root and leaf growth before advancing.'
      },
      'early-vegetative': {
        name: 'Vegetative growth',
        minimumDays: 14,
        maximumDays: 28,
        lightHours: 18,
        brightness: 45,
        spectrum: 'balanced',
        dayTemperature: 22,
        nightTemperature: 15,
        airflow: 500,
        pumpRatio: 100
      },
      vegetative: {
        name: 'Crown development',
        minimumDays: 14,
        maximumDays: 35,
        lightHours: 18,
        brightness: 55,
        spectrum: 'balanced',
        dayTemperature: 22,
        nightTemperature: 15,
        airflow: 500,
        pumpRatio: 100,
        note: 'Remove dead leaves and keep the crown dry and clear of debris.'
      },
      transition: {
        name: 'Flowering',
        minimumDays: 14,
        maximumDays: 28,
        lightHours: 18,
        brightness: 60,
        spectrum: 'flowering',
        dayTemperature: 22,
        nightTemperature: 15,
        airflow: 850,
        pumpRatio: 100,
        note: 'Provide pollination assistance and maintain airflow around flowers.'
      },
      flower: {
        name: 'Fruit development',
        minimumDays: 21,
        maximumDays: 49,
        lightHours: 18,
        brightness: 65,
        spectrum: 'flowering',
        dayTemperature: 22,
        nightTemperature: 15,
        airflow: 850,
        pumpRatio: 100
      },
      hardening: {
        name: 'Harvest',
        minimumDays: 21,
        maximumDays: 84,
        lightHours: 18,
        brightness: 65,
        spectrum: 'flowering',
        dayTemperature: 22,
        nightTemperature: 15,
        airflow: 850,
        pumpRatio: 100,
        note: 'Extend while flowering and harvest continue; remove overripe fruit and dead foliage promptly.'
      }
    }
  },
  custom: {
    label: 'Custom phased plan',
    category: 'custom',
    floweringType: 'photoperiod',
    cultivarType: 'other',
    phaseIds: growPhaseTemplates.map((phase) => phase.id),
    summary:
      'All reconstructed Mary phases are included as editable starting points. Review every phase before saving.'
  }
};

function deviceUrl(path) {
  if (!activeDeviceId) return path;
  const separator = path.includes('?') ? '&' : '?';
  return `${path}${separator}deviceId=${encodeURIComponent(activeDeviceId)}`;
}

function maintenanceStorageKey() {
  return `maryMaintenance:${activeDeviceId || 'default'}`;
}

function readMaintenanceTasks() {
  const now = Date.now();
  try {
    const stored = JSON.parse(localStorage.getItem(maintenanceStorageKey()) || 'null');
    if (Array.isArray(stored) && stored.length) {
      const storedById = new Map(stored.map((task) => [task.id, task]));
      const merged = defaultMaintenanceTasks.map((task) => {
        const previous = storedById.get(task.id);
        return {
          ...task,
          nextDue:
            Number.isFinite(Number(previous?.nextDue))
              ? Number(previous.nextDue)
              : now + task.initialDelayDays * 24 * 60 * 60 * 1000,
          lastCompleted: previous?.lastCompleted || null
        };
      });
      localStorage.setItem(maintenanceStorageKey(), JSON.stringify(merged));
      return merged;
    }
  } catch {
    // Replace malformed local data with safe defaults.
  }

  const tasks = defaultMaintenanceTasks.map((task) => ({
    ...task,
    nextDue: now + task.initialDelayDays * 24 * 60 * 60 * 1000,
    lastCompleted: null
  }));
  localStorage.setItem(maintenanceStorageKey(), JSON.stringify(tasks));
  return tasks;
}

function renderMaintenance() {
  const tasks = readMaintenanceTasks();
  const now = Date.now();
  elements.maintenanceList.replaceChildren();

  for (const task of tasks) {
    const item = document.createElement('li');
    const copy = document.createElement('span');
    const label = document.createElement('strong');
    const due = document.createElement('small');
    const button = document.createElement('button');
    const overdue = task.nextDue <= now;
    const completed = Boolean(task.lastCompleted) && !overdue;
    const intervalLabel = task.intervalDays === 1 ? 'Daily' : `Every ${task.intervalDays} days`;
    const dateOptions = { month: 'short', day: 'numeric' };

    label.textContent = task.label;
    due.textContent = completed
      ? `Done ${new Date(task.lastCompleted).toLocaleDateString([], dateOptions)} · Next ${new Date(task.nextDue).toLocaleDateString([], dateOptions)}`
      : overdue
        ? `${intervalLabel} · Due now`
        : `${intervalLabel} · Due ${new Date(task.nextDue).toLocaleDateString([], dateOptions)}`;
    copy.append(label, due);
    button.type = 'button';
    button.className = `text-button${overdue ? ' due' : ''}${completed ? ' maintenance-complete' : ''}`;
    button.textContent = completed ? 'Done ✓' : 'Mark done';
    button.disabled = completed;
    if (completed) {
      item.classList.add('is-complete');
      button.setAttribute('aria-label', `${task.label} completed`);
    }
    button.addEventListener('click', () => {
      if (completed) return;
      const completedAt = Date.now();
      const updated = tasks.map((entry) =>
        entry.id === task.id
          ? {
              ...entry,
              lastCompleted: completedAt,
              nextDue: completedAt + entry.intervalDays * 24 * 60 * 60 * 1000
            }
          : entry
      );
      localStorage.setItem(maintenanceStorageKey(), JSON.stringify(updated));
      showToast(`${task.label} marked complete`);
      renderMaintenance();
    });
    item.append(copy, button);
    elements.maintenanceList.append(item);
  }

  maybeNotifyMaintenance(tasks);
}

function maybeNotifyMaintenance(tasks) {
  if (
    !remindersEnabled ||
    !('Notification' in window) ||
    Notification.permission !== 'granted'
  ) {
    return;
  }

  const dueTasks = tasks.filter((task) => task.nextDue <= Date.now());
  if (!dueTasks.length) return;
  const alertKey = `maryLastMaintenanceAlert:${activeDeviceId || 'default'}`;
  const previousTime = Number(localStorage.getItem(alertKey)) || 0;
  if (Date.now() - previousTime < 6 * 60 * 60 * 1000) return;

  new Notification('Mary maintenance is due', {
    body: dueTasks.map((task) => task.label).join(', '),
    tag: `mary-maintenance-${activeDeviceId || 'default'}`
  });
  localStorage.setItem(alertKey, String(Date.now()));
}

function number(value, suffix = '', digits = 1) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? `${parsed.toFixed(digits)}${suffix}` : '—';
}

function fahrenheit(celsius) {
  return (Number(celsius) * 9) / 5 + 32;
}

function temperaturePair(value, includeUnits = true) {
  const celsius = Number(value);
  if (!Number.isFinite(celsius) || celsius < 0) return '—';
  const pair = `${celsius.toFixed(1)}${includeUnits ? ' °C' : ''} / ${fahrenheit(celsius).toFixed(1)}${includeUnits ? ' °F' : ''}`;
  return pair;
}

function updateScheduleTemperatureEquivalents() {
  const day = Number(elements.scheduleDayTemperature.value);
  const night = Number(elements.scheduleNightTemperature.value);
  elements.scheduleDayFahrenheit.textContent = Number.isFinite(day)
    ? `${fahrenheit(day).toFixed(0)} °F`
    : '— °F';
  elements.scheduleNightFahrenheit.textContent = Number.isFinite(night)
    ? `${fahrenheit(night).toFixed(0)} °F`
    : '— °F';
}

function fanPercent(value) {
  const raw = Number(value);
  if (!Number.isFinite(raw) || raw < 0) return null;
  return Math.round((Math.min(raw, 255) / 255) * 100);
}

function airPumpFactoryLevel(value) {
  const raw = Number(value);
  if (!Number.isFinite(raw) || raw <= 0) return 0;
  if (raw < 40) return 25;
  if (raw < 110) return 40;
  return 110;
}

function airPumpFactoryLabel(value) {
  return {
    0: 'Off',
    25: 'Quiet',
    40: 'Default',
    110: 'Maximum'
  }[airPumpFactoryLevel(value)];
}

function airflowLabel(value) {
  const raw = Number(value);
  if (raw <= 200) return 'Low';
  if (raw <= 500) return 'Medium';
  return 'High';
}

function fanTachText(values) {
  const valid = values.map(Number).filter(Number.isFinite);
  if (!valid.length) return 'Unavailable';
  return valid.map((value, index) => `Fan ${index + 1}: ${value}`).join(' / ');
}

function renderFanStatus(sensor) {
  const intakeTarget = fanPercent(sensor.inFanS);
  const exhaustTarget = fanPercent(sensor.outFanS);
  const intakeTach = [sensor.inFan1, sensor.inFan2].map(Number).filter(Number.isFinite);
  const exhaustTach = [sensor.outFan1, sensor.outFan2].map(Number).filter(Number.isFinite);
  const hasTarget = [intakeTarget, exhaustTarget].some((value) => Number(value) > 0);
  const hasTach = [...intakeTach, ...exhaustTach].some((value) => value > 0);
  const mode = String(sensor.mode || '');

  elements.intakeFanStatus.textContent =
    intakeTarget === null ? 'Unavailable' : `${intakeTarget}% (${sensor.inFanS}/255)`;
  elements.exhaustFanStatus.textContent =
    exhaustTarget === null ? 'Unavailable' : `${exhaustTarget}% (${sensor.outFanS}/255)`;
  elements.intakeFanTach.textContent = fanTachText([sensor.inFan1, sensor.inFan2]);
  elements.exhaustFanTach.textContent = fanTachText([sensor.outFan1, sensor.outFan2]);

  if (hasTach) {
    fanNoFeedbackSince = 0;
    elements.fanSystemState.textContent = 'Running';
    elements.fanSystemCopy.textContent =
      'The lower fan tachometers report movement through the carbon-filter airflow path.';
  } else if (mode === 'StandBy') {
    fanNoFeedbackSince = 0;
    elements.fanSystemState.textContent = 'Idle in StandBy';
    elements.fanSystemCopy.textContent = hasTarget
      ? 'A low airflow target is stored, but no fan rotation is reported while Mary is in StandBy.'
      : 'No lower-fan target or rotation is reported while Mary is in StandBy.';
  } else if (hasTarget) {
    if (!fanNoFeedbackSince) fanNoFeedbackSince = Date.now();
    const elapsedSeconds = Math.floor((Date.now() - fanNoFeedbackSince) / 1000);
    if (elapsedSeconds < 30) {
      elements.fanSystemState.textContent = 'Confirming';
      elements.fanSystemCopy.textContent =
        `Airflow is requested. Mary Local Control will wait ${30 - elapsedSeconds} more seconds before treating a zero tachometer reading as a warning.`;
    } else {
      elements.fanSystemState.textContent = 'No RPM detected';
      elements.fanSystemCopy.textContent =
        'Mary has requested airflow for at least 30 seconds but reports no lower-fan rotation. Inspect the filter and fan connections before continuing.';
    }
  } else {
    fanNoFeedbackSince = 0;
    elements.fanSystemState.textContent = 'Stopped';
    elements.fanSystemCopy.textContent = 'No lower-fan target or rotation is currently reported.';
  }
}

function timeAfter(startTime, hours) {
  const [hoursPart, minutesPart] = String(startTime).split(':').map(Number);
  const total = (hoursPart * 60 + minutesPart + hours * 60) % (24 * 60);
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function buildGrowPlan(profile) {
  const plantProfile = plantProfiles[profile.plantProfile]
    ? profile.plantProfile
    : 'cannabis-photoperiod';
  const profileDefinition = plantProfiles[plantProfile];
  const floweringType = profile.floweringType || profileDefinition.floweringType;
  const startIndex = growPhaseTemplates.findIndex((phase) => phase.id === profile.startingPhase);
  const source = growPhaseTemplates
    .slice(Math.max(0, startIndex))
    .filter((phase) => profileDefinition.phaseIds.includes(phase.id));
  const triggerHeightCm =
    profileDefinition.category === 'cannabis' && floweringType === 'photoperiod'
      ? Number(profile.triggerHeightCm) || 0
      : 0;
  const phases = source
    .filter((phase) => floweringType === 'photoperiod' || phase.id !== 'transition')
    .map((phase) => {
      const configured = {
        ...phase,
        ...(profileDefinition.overrides?.[phase.id] || {})
      };
      const lightHours =
        floweringType === 'autoflower' &&
        ['early-flower', 'flower', 'hardening', 'flush'].includes(phase.id)
          ? 18
          : configured.lightHours;
      return {
        ...configured,
        triggerHeightCm: phase.id === 'vegetative' ? triggerHeightCm : 0,
        lightHours,
        lightsOn: lightHours ? profile.lightsOn : null,
        lightsOff: lightHours ? timeAfter(profile.lightsOn, lightHours) : null
      };
    });
  return {
    ...profile,
    plantProfile,
    plantCategory: profileDefinition.category,
    floweringType,
    triggerHeightCm,
    phases,
    createdAt: new Date().toISOString()
  };
}

function growDraftStorageKey() {
  return `maryGrowDraft:${activeDeviceId || 'default'}`;
}

function appliedTime(value) {
  const timestamp = Date.parse(value || '');
  return Number.isFinite(timestamp) ? timestamp : 0;
}

function activeRecipeAuthority(data = latestStatusData) {
  const growPlan = data?.growPlan || null;
  const schedule = data?.automation || null;
  const growPlanTime = appliedTime(growPlan?.appliedAt);
  const scheduleTime = appliedTime(schedule?.appliedAt);
  if (!growPlanTime && !scheduleTime) return { type: null, appliedAt: null, value: null };
  if (growPlanTime >= scheduleTime) {
    return { type: 'grow-plan', appliedAt: growPlan.appliedAt, value: growPlan };
  }
  return { type: 'factory-schedule', appliedAt: schedule.appliedAt, value: schedule };
}

function formatSavedTime(value) {
  const timestamp = appliedTime(value);
  return timestamp ? new Date(timestamp).toLocaleString() : 'an unknown time';
}

function updateGrowPlanSavePresentation() {
  const authority = activeRecipeAuthority();
  const draftSavedAt = appliedTime(currentGrowPlan?.appliedAt);
  const savedPlanMatchesDraft =
    Boolean(draftSavedAt) &&
    (!latestStatusData ||
      (authority.type === 'grow-plan' && draftSavedAt === appliedTime(authority.appliedAt)));
  const hasUploadedRecipe = Boolean(authority.type);

  elements.growPlanApplyButton.classList.toggle('mode-active', savedPlanMatchesDraft);
  if (savedPlanMatchesDraft) {
    elements.growPlanApplyButton.textContent = 'Grow plan saved to Mary ✓';
    elements.growPlanState.textContent = 'Saved to Mary';
  } else if (currentGrowPlan) {
    elements.growPlanApplyButton.textContent = hasUploadedRecipe
      ? 'Save replacement plan to Mary'
      : 'Save grow plan to Mary';
    elements.growPlanState.textContent = 'Preview only';
  } else {
    elements.growPlanApplyButton.textContent = 'Save grow plan to Mary';
    elements.growPlanState.textContent = 'Create preview';
  }

  elements.growPlanApplyButton.disabled =
    elements.connection.dataset.state !== 'online' || !currentGrowPlan;
}

function renderAutomationAuthority(data) {
  const authority = activeRecipeAuthority(data);
  const mode = String(data?.sensor?.mode || '');
  const isGrowing = mode.toLowerCase() === 'growing';

  if (!data?.configured) {
    elements.automationAuthority.dataset.state = 'none';
    elements.automationAuthorityState.textContent = 'Setup required';
    elements.automationAuthorityTitle.textContent = 'No Mary cabinet is assigned';
    elements.automationAuthorityCopy.textContent =
      'Complete Set up a Mary before saving or running a grow plan.';
    updateGrowPlanSavePresentation();
    return;
  }

  if (!authority.type) {
    elements.automationAuthority.dataset.state = 'none';
    elements.automationAuthorityState.textContent = 'No saved plan';
    elements.automationAuthorityTitle.textContent = 'Mary is not following a grow plan';
    elements.automationAuthorityCopy.textContent =
      'Manual controls are available. Create, preview, and save a grow plan before selecting Enter Growing.';
    updateGrowPlanSavePresentation();
    return;
  }

  const recipeLabel =
    authority.type === 'grow-plan' ? 'grow plan' : 'factory schedule';
  const savedAt = formatSavedTime(authority.appliedAt);
  if (!data.connected) {
    elements.automationAuthority.dataset.state = 'saved';
    elements.automationAuthorityState.textContent = `${recipeLabel} saved`;
    elements.automationAuthorityTitle.textContent = `Saved ${recipeLabel} · Mary offline`;
    elements.automationAuthorityCopy.textContent =
      `The ${recipeLabel} was saved ${savedAt}. Its current running state cannot be confirmed until Mary reconnects.`;
  } else if (isGrowing) {
    elements.automationAuthority.dataset.state = 'active';
    elements.automationAuthorityState.textContent = `${recipeLabel} active`;
    elements.automationAuthorityTitle.textContent =
      authority.type === 'grow-plan'
        ? 'Mary is following the saved grow plan'
        : 'Mary is following the saved factory schedule';
    elements.automationAuthorityCopy.textContent =
      `Saved ${savedAt}. Mary’s phase automation is controlling its scheduled hardware settings, so it may restore a manual change on the next automation update.`;
  } else {
    elements.automationAuthority.dataset.state = 'saved';
    elements.automationAuthorityState.textContent = `${recipeLabel} paused`;
    elements.automationAuthorityTitle.textContent =
      authority.type === 'grow-plan'
        ? 'Grow plan saved to Mary — paused'
        : 'Factory schedule saved to Mary — paused';
    elements.automationAuthorityCopy.textContent =
      `The ${recipeLabel} remains saved, but it is not running while Mary is in ${mode || 'the current mode'}. Select Enter Growing when you are ready to start or resume it.`;
  }
  updateGrowPlanSavePresentation();
}

function renderGrowPlan(plan) {
  currentGrowPlan = plan;
  updateGrowPlanSavePresentation();
  const originLabel =
    plan.origin === 'clone'
      ? 'Clone'
      : plan.origin === 'pre-germinated-seed'
        ? `Pre-germinated seed (${plan.seedState === 'emerged' ? 'emerged' : 'taproot'})`
        : 'Seed';
  const profileDefinition =
    plantProfiles[plan.plantProfile] || plantProfiles['cannabis-photoperiod'];
  elements.growPlanList.replaceChildren();
  elements.growPlanSummary.textContent = profileDefinition.category === 'cannabis'
    ? `${plan.cultivar || 'Custom cultivar'} · ` +
      `${plan.cultivarType ? plan.cultivarType[0].toUpperCase() + plan.cultivarType.slice(1) : 'Other'} · ` +
      `${plan.floweringType === 'autoflower' ? 'Autoflower' : 'Photoperiod'} · ` +
      originLabel +
      (plan.triggerHeightCm ? ` · flower at ${plan.triggerHeightCm} cm` : '')
    : `${plan.cultivar || profileDefinition.label} · ${profileDefinition.label} · ${originLabel}`;

  for (const phase of plan.phases) {
    const item = document.createElement('li');
    const heading = document.createElement('div');
    const name = document.createElement('strong');
    const duration = document.createElement('span');
    const settings = document.createElement('p');
    const note = document.createElement('p');
    const controls = document.createElement('div');
    const loadButton = document.createElement('button');
    const extendButton = document.createElement('button');
    const removeExtensionButton = document.createElement('button');

    name.textContent = phase.name;
    duration.textContent =
      phase.minimumDays === phase.maximumDays
        ? `${phase.minimumDays} days`
        : `${phase.minimumDays}–${phase.maximumDays} days`;
    if (phase.extensionWeeks) {
      duration.textContent += ` · extended ${phase.extensionWeeks}w`;
    }
    heading.append(name, duration);
    const heightTrigger = Number(phase.triggerHeightCm)
      ? ` Automatic flowering trigger: ${phase.triggerHeightCm} cm / ${(Number(phase.triggerHeightCm) / 2.54).toFixed(1)} in after day ${phase.minimumDays}; day ${phase.maximumDays} remains the fallback.`
      : '';
    settings.textContent = phase.lightHours
      ? `${phase.lightHours}h light (${phase.lightsOn}–${phase.lightsOff}), ${phase.brightness}%, ${phase.spectrum}; ${phase.dayTemperature}°C/${fahrenheit(phase.dayTemperature).toFixed(0)}°F day, ${phase.nightTemperature}°C/${fahrenheit(phase.nightTemperature).toFixed(0)}°F night; airflow ${airflowLabel(phase.airflow)}.`
      : 'Lights off; manual confirmation required before advancing.';
    settings.textContent += heightTrigger;
    note.textContent = phase.note;
    note.className = 'microcopy';
    controls.className = 'phase-actions';
    loadButton.type = 'button';
    loadButton.className = 'text-button';
    loadButton.textContent = phase.lightHours ? 'Load phase into editor' : 'Dark phase';
    loadButton.disabled = !phase.lightHours;
    if (phase.lightHours) {
      loadButton.addEventListener('click', () => {
        elements.schedulePreset.value = 'custom';
        elements.scheduleStart.value = phase.lightsOn;
        elements.scheduleEnd.value = phase.lightsOff;
        elements.scheduleSpectrum.value = phase.spectrum;
        elements.scheduleBrightness.value = phase.brightness;
        elements.scheduleBrightnessValue.textContent = `${phase.brightness}%`;
        elements.scheduleDayTemperature.value = phase.dayTemperature;
        elements.scheduleNightTemperature.value = phase.nightTemperature;
        elements.scheduleAirflow.value = String(phase.airflow);
        elements.schedulePumpRatio.value = String(phase.pumpRatio);
        updateScheduleTemperatureEquivalents();
        showToast(`${phase.name} loaded into the single-phase editor; nothing sent to Mary`);
      });
    }

    extendButton.type = 'button';
    extendButton.className = 'text-button';
    extendButton.textContent = 'Extend phase 1 week';
    extendButton.disabled = Boolean(phase.manualAdvance);
    if (phase.manualAdvance) {
      extendButton.title = 'Germination already waits for manual sprout confirmation';
    } else {
      extendButton.addEventListener('click', () => {
        const updated = {
          ...currentGrowPlan,
          appliedAt: null,
          updatedAt: new Date().toISOString(),
          phases: currentGrowPlan.phases.map((entry) =>
            entry.id === phase.id
              ? {
                  ...entry,
                  minimumDays: entry.minimumDays + 7,
                  maximumDays: entry.maximumDays + 7,
                  extensionWeeks: (entry.extensionWeeks || 0) + 1
                }
              : entry
          )
        };
        localStorage.setItem(growDraftStorageKey(), JSON.stringify(updated));
        renderGrowPlan(updated);
        showToast(`${phase.name} extended one week; re-save the plan to update Mary`);
      });
    }

    removeExtensionButton.type = 'button';
    removeExtensionButton.className = 'text-button';
    removeExtensionButton.textContent = 'Remove 1-week extension';
    removeExtensionButton.disabled =
      Boolean(phase.manualAdvance) || Number(phase.extensionWeeks || 0) < 1;
    if (phase.manualAdvance) {
      removeExtensionButton.title = 'Germination waits for manual sprout confirmation';
    } else if (!phase.extensionWeeks) {
      removeExtensionButton.title = 'This phase has no added weeks to remove';
    } else {
      removeExtensionButton.addEventListener('click', () => {
        const updated = {
          ...currentGrowPlan,
          appliedAt: null,
          updatedAt: new Date().toISOString(),
          phases: currentGrowPlan.phases.map((entry) =>
            entry.id === phase.id
              ? {
                  ...entry,
                  minimumDays: entry.minimumDays - 7,
                  maximumDays: entry.maximumDays - 7,
                  extensionWeeks: Math.max(0, (entry.extensionWeeks || 0) - 1)
                }
              : entry
          )
        };
        localStorage.setItem(growDraftStorageKey(), JSON.stringify(updated));
        renderGrowPlan(updated);
        showToast(`${phase.name} shortened by one added week; re-save the plan to update Mary`);
      });
    }
    controls.append(loadButton, extendButton, removeExtensionButton);
    item.append(heading, settings, note, controls);
    elements.growPlanList.append(item);
  }
  elements.growPlanOutput.hidden = false;
}

function loadGrowDraft() {
  currentGrowPlan = null;
  elements.growPlanOutput.hidden = true;
  try {
    const plan = JSON.parse(localStorage.getItem(growDraftStorageKey()) || 'null');
    if (!plan || !Array.isArray(plan.phases)) return false;
    elements.growPlantProfile.value = plantProfiles[plan.plantProfile]
      ? plan.plantProfile
      : 'cannabis-photoperiod';
    elements.growCultivar.value = plan.cultivar || '';
    elements.growCultivarType.value = plan.cultivarType || 'other';
    elements.growFloweringType.value = plan.floweringType || 'photoperiod';
    elements.growOrigin.value = plan.origin || 'seed';
    elements.growSeedState.value = plan.seedState || 'taproot';
    elements.growSeedStateField.hidden = elements.growOrigin.value !== 'pre-germinated-seed';
    elements.growStartingPhase.value = plan.startingPhase || 'germination';
    elements.growLightsOn.value = plan.lightsOn || '06:00';
    elements.growHeightTrigger.value = String(
      plan.triggerHeightCm ??
        plan.phases.find((phase) => phase.id === 'vegetative')?.triggerHeightCm ??
        0
    );
    updatePlantProfilePresentation();
    updateHeightTriggerAvailability();
    renderGrowPlan(plan);
    return true;
  } catch {
    localStorage.removeItem(growDraftStorageKey());
    return false;
  }
}

async function loadGrowPlan() {
  if (loadGrowDraft()) return;
  try {
    const response = await fetch(deviceUrl('/api/grow-plan'), { cache: 'no-store' });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to read the saved grow plan');
    if (data.plan) {
      localStorage.setItem(growDraftStorageKey(), JSON.stringify(data.plan));
      renderGrowPlan(data.plan);
    }
  } catch (error) {
    showToast(error.message, true);
  }
}

function setConnection(state, text) {
  elements.connection.dataset.state = state;
  elements.connectionText.textContent = text;
  const disabled = state !== 'online';
  document.querySelectorAll('[data-command]').forEach((button) => {
    button.disabled = disabled || button.classList.contains('disabled');
  });
  elements.scheduleApplyButton.disabled = disabled;
  updateGrowPlanSavePresentation();
  updateAccentEffectControls();
  updateDiagnosticForm();
}

function renderActivity(items = []) {
  elements.activityList.replaceChildren();
  if (!items.length) {
    const item = document.createElement('li');
    item.textContent = 'No control actions yet.';
    elements.activityList.append(item);
    return;
  }

  for (const entry of items.slice(0, 8)) {
    const item = document.createElement('li');
    const message = document.createElement('span');
    const time = document.createElement('time');
    message.textContent = entry.message;
    time.dateTime = entry.time;
    time.textContent = new Date(entry.time).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
    item.append(message, time);
    elements.activityList.append(item);
  }
}

function renderStateButton(button, active, idleLabel, activeLabel = idleLabel) {
  button.classList.toggle('mode-active', active);
  button.classList.remove('mode-pending');
  button.removeAttribute('aria-busy');
  button.setAttribute('aria-pressed', String(active));
  button.textContent = active ? `${activeLabel} — Active` : idleLabel;
}

function renderModeButtons(mode) {
  const states = [
    { button: elements.standbyButton, mode: 'StandBy', idleLabel: 'StandBy' },
    { button: elements.growingButton, mode: 'Growing', idleLabel: 'Enter Growing' }
  ];
  for (const state of states) {
    renderStateButton(state.button, mode === state.mode, state.idleLabel, state.mode);
  }
}

function renderHardwareButtons(sensor) {
  const hasClimate = Boolean(
    sensor &&
      (sensor.ActAcStat !== undefined || sensor.AcStat !== undefined)
  );
  const climate = Number(sensor?.ActAcStat ?? sensor?.AcStat);
  renderStateButton(elements.climateOffButton, hasClimate && climate === 0, 'Off');
  renderStateButton(elements.climateCoolButton, hasClimate && climate === 1, 'Cool');
  renderStateButton(elements.climateHeatButton, hasClimate && climate === 2, 'Heat');

  const hasGlass = Boolean(sensor && sensor.GlsClr !== undefined);
  const glassClear = Number(sensor?.GlsClr) === 1;
  renderStateButton(elements.glassFogButton, hasGlass && !glassClear, 'Fog glass', 'Fogged');
  renderStateButton(elements.glassClearButton, hasGlass && glassClear, 'Clear glass', 'Clear');

  const lightFields = ['fBTw', 'mBTw', 'rBTw', 'fBTc', 'mBTc', 'rBTc'];
  const hasLightData = Boolean(
    sensor && lightFields.some((field) => sensor[field] !== undefined)
  );
  const lightsOn =
    hasLightData && lightFields.some((field) => Number(sensor[field]) > 0);
  renderStateButton(elements.growOffButton, hasLightData && !lightsOn, 'Lights off');
  renderStateButton(elements.growOnButton, lightsOn, 'Apply brightness', 'Lights on');

  const hasAirPump = Boolean(sensor && sensor.AirPumpSpd !== undefined);
  const airPumpOn = hasAirPump && Number(sensor.AirPumpSpd) > 0;
  renderStateButton(elements.airOffButton, hasAirPump && !airPumpOn, 'Pump off');
  renderStateButton(elements.airOnButton, airPumpOn, 'Apply level', 'Pump on');
}

function pendingControl(body) {
  if (body.command === 'systemMode') {
    return {
      button: body.mode === 'StandBy' ? elements.standbyButton : elements.growingButton,
      label: body.mode
    };
  }
  if (body.command === 'climate') {
    const controls = {
      off: [elements.climateOffButton, 'Off'],
      cool: [elements.climateCoolButton, 'Cool'],
      heat: [elements.climateHeatButton, 'Heat']
    };
    const control = controls[body.mode];
    return control ? { button: control[0], label: control[1] } : null;
  }
  if (body.command === 'glass') {
    return body.state === 'clear'
      ? { button: elements.glassClearButton, label: 'Clear' }
      : { button: elements.glassFogButton, label: 'Fog' };
  }
  if (body.command === 'growLight') {
    return Number(body.level) > 0
      ? { button: elements.growOnButton, label: 'Lights on' }
      : { button: elements.growOffButton, label: 'Lights off' };
  }
  if (body.command === 'airPump') {
    return Number(body.level) > 0
      ? { button: elements.airOnButton, label: 'Pump on' }
      : { button: elements.airOffButton, label: 'Pump off' };
  }
  if (body.command === 'waterPumpTimed') {
    return { button: elements.waterStartButton, label: 'Starting pump' };
  }
  if (body.command === 'waterPumpOff') {
    return { button: elements.waterOffButton, label: 'Pump off' };
  }
  if (body.command === 'waterPumpPulse') {
    return { button: elements.waterTestButton, label: 'Testing pump' };
  }
  return null;
}

function commandConfirmation(body) {
  if (body.command === 'systemMode') {
    const lightFields = ['fBTw', 'mBTw', 'rBTw', 'fBTc', 'mBTc', 'rBTc'];
    return {
      label:
        body.mode === 'StandBy'
          ? 'StandBy mode with grow lights off'
          : `${body.mode} mode`,
      matches: (sensor) => {
        const modeMatches = String(sensor.mode || '') === String(body.mode);
        if (!modeMatches || body.mode !== 'StandBy') return modeMatches;
        return lightFields.every((field) => Number(sensor[field]) === 0);
      }
    };
  }
  if (body.command === 'climate') {
    const expected = { off: 0, cool: 1, heat: 2 }[body.mode];
    return {
      label: `Climate ${body.mode}`,
      matches: (sensor) => Number(sensor.ActAcStat ?? sensor.AcStat) === expected
    };
  }
  if (body.command === 'glass') {
    const expected = body.state === 'clear' ? 1 : 0;
    return {
      label: `Glass ${body.state}`,
      matches: (sensor) => Number(sensor.GlsClr) === expected
    };
  }
  if (body.command === 'growLight') {
    const expectedOn = Number(body.level) > 0;
    const lightFields = ['fBTw', 'mBTw', 'rBTw', 'fBTc', 'mBTc', 'rBTc'];
    return {
      label: expectedOn ? `Grow lights ${body.level}%` : 'Grow lights off',
      matches: (sensor) => {
        const reportedOn = lightFields.some((field) => Number(sensor[field]) > 0);
        return reportedOn === expectedOn;
      }
    };
  }
  if (body.command === 'airPump') {
    const expected = Number(body.level);
    return {
      label: expected ? `Air pump ${airPumpFactoryLabel(expected)} (${expected})` : 'Air pump off',
      matches: (sensor) => airPumpFactoryLevel(sensor.AirPumpSpd) === expected
    };
  }
  if (body.command === 'waterPumpOff') {
    return {
      label: 'Water pump off',
      matches: (sensor) => Number(sensor.WaterPumpON) === 0
    };
  }
  return null;
}

async function fetchStatusData() {
  const response = await fetch(deviceUrl('/api/status'), { cache: 'no-store' });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Unable to read Mary');
  return data;
}

async function fetchCommandTelemetry() {
  const response = await fetch(deviceUrl('/api/telemetry'), { cache: 'no-store' });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Unable to read Mary telemetry');
  return data;
}

async function waitForCommandConfirmation(body, pending) {
  const confirmation = commandConfirmation(body);
  if (!confirmation) return { confirmed: null, data: null };

  const startedAt = Date.now();
  const deadline = startedAt + 45_000;
  let latestData = null;
  while (Date.now() < deadline) {
    try {
      latestData = await fetchCommandTelemetry();
      if (latestData.connected && confirmation.matches(latestData.sensor || {})) {
        return { confirmed: true, data: latestData, label: confirmation.label };
      }
    } catch {
      // A later attempt can still confirm the command while Mary reconnects.
    }

    const elapsedSeconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    if (pending) {
      pending.button.classList.add('mode-pending');
      pending.button.setAttribute('aria-busy', 'true');
      pending.button.textContent = `${pending.label} — Confirming ${elapsedSeconds}s`;
    }
    elements.statusCopy.textContent =
      `${confirmation.label} was accepted. Waiting for Mary's next telemetry report; the hardware may respond first.`;
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }
  return {
    confirmed: false,
    data: latestData,
    label: confirmation.label
  };
}

function mergeConfirmedTelemetry(telemetry) {
  if (
    !latestStatusData ||
    !telemetry ||
    latestStatusData.deviceId !== telemetry.deviceId
  ) {
    return null;
  }
  return {
    ...latestStatusData,
    ...telemetry,
    sensor: telemetry.sensor
  };
}

function renderStatus(data) {
  latestStatusData = data;
  activeDeviceId = data.deviceId || activeDeviceId;
  if (activeDeviceId) {
    localStorage.setItem('maryActiveDeviceId', activeDeviceId);
  }
  activeWaterHardware = Boolean(data.profile?.waterHardwareEnabled);
  elements.waterHardwareToggle.checked = activeWaterHardware;
  renderAutomationAuthority(data);

  if (!data.configured) {
    setConnection('offline', 'Not configured');
    renderModeButtons(null);
    renderHardwareButtons(null);
    elements.mode.textContent = 'Setup required';
    elements.statusCopy.textContent = 'Mary has not been assigned to the local controller.';
    return;
  }

  if (!data.connected) {
    setConnection('offline', 'Mary offline');
    renderModeButtons(null);
    renderHardwareButtons(null);
    elements.mode.textContent = 'Offline';
    elements.statusCopy.textContent = 'Waiting for Mary to reconnect to the local cloud.';
    renderActivity(data.activity);
    return;
  }

  setConnection('online', 'Local cloud connected');
  const sensor = data.sensor || {};
  elements.mode.textContent = sensor.mode || 'Connected';
  renderModeButtons(sensor.mode);
  renderHardwareButtons(sensor);
  elements.growingButton.disabled = !data.growingReady;
  elements.growingButton.title = data.growingReady
    ? 'Enter the loaded grow schedule'
    : 'Save a valid grow schedule or grow plan first';
  const authority = activeRecipeAuthority(data);
  if (String(sensor.mode || '').toLowerCase() === 'growing' && authority.type === 'grow-plan') {
    elements.statusCopy.textContent =
      'Mary is actively following the saved grow plan. Scheduled settings can override manual control changes.';
  } else if (authority.type === 'grow-plan') {
    elements.statusCopy.textContent =
      'A grow plan is saved, but it is paused until you select Enter Growing.';
  } else {
    elements.statusCopy.textContent = data.growingReady
      ? 'Factory firmware and cabinet telemetry are available locally.'
      : 'Mary has no valid grow phase loaded. Save a schedule or grow plan before entering Growing.';
  }
  elements.updatedAt.textContent = `Updated ${new Date().toLocaleTimeString()}`;
  elements.ambientTemp.textContent = temperaturePair(sensor.aTemp, false);
  elements.humidity.textContent = number(sensor.aRH, '', 0);
  const water = data.water || { state: 'unavailable', value: null };
  if (water.state === 'ok' || water.state === 'low') {
    elements.waterLevel.textContent = number(water.value, '', 0);
    elements.waterLevelUnit.textContent = '%';
  } else {
    elements.waterLevel.textContent = 'Unavailable';
    elements.waterLevelUnit.textContent = 'check sensor';
  }
  elements.waterSensorState.textContent =
    water.state === 'ok' ? 'Normal' : water.state === 'low' ? 'Low' : 'Unavailable';
  elements.waterReminderCopy.textContent = water.message || 'No water-level status is available.';
  const waterPumpRunning = Number(sensor.WaterPumpON) === 1;
  const timedPumpRun = data.waterPumpRun?.active;
  const remainingSeconds = Number(data.waterPumpRun?.remainingSeconds) || 0;
  const remainingMinutes = Math.floor(remainingSeconds / 60);
  const remainingRemainder = String(remainingSeconds % 60).padStart(2, '0');
  elements.waterPumpState.textContent = timedPumpRun
    ? `Running · stops in ${remainingMinutes}:${remainingRemainder}`
    : waterPumpRunning
      ? 'Running'
      : 'Stopped';
  elements.waterOffButton.disabled = false;
  elements.waterStartButton.disabled = !activeWaterHardware;
  elements.waterTestButton.disabled = !activeWaterHardware;
  renderStateButton(elements.waterOffButton, !waterPumpRunning, 'Pump off');
  renderStateButton(elements.waterStartButton, waterPumpRunning, 'Start pump (max 5 min)', 'Pump running');
  if (!activeWaterHardware) {
    elements.waterLevel.textContent = 'Manual';
    elements.waterLevelUnit.textContent = 'daily check';
    elements.waterSensorState.textContent = 'Manual';
    elements.waterReminderCopy.textContent =
      'Water hardware is disabled for this cabinet. Check and refill the reservoir manually.';
    if (!waterPumpRunning) elements.waterPumpState.textContent = 'Disabled';
  }
  updateNotificationButton();
  renderMaintenance();
  const acMode = Number(sensor.ActAcStat ?? sensor.AcStat);
  elements.acState.textContent = acMode === 1 ? 'Cooling' : acMode === 2 ? 'Heating' : 'Off';
  const automation = data.automation || {};
  elements.scheduleState.textContent = automation.appliedAt
    ? authority.type === 'factory-schedule'
      ? 'Saved to Mary'
      : 'Replaced by grow plan'
    : 'Not saved';
  maybeNotifyWater(water);
  elements.pcbTemp.textContent = temperaturePair(sensor.pcbTemp, false);
  elements.climateState.textContent = Number(sensor.climateStat) ? 'Climate active' : 'Climate idle';
  elements.glassState.textContent = Number(sensor.GlsClr) ? 'Clear' : 'Fogged';
  elements.airPump.value = String(airPumpFactoryLevel(sensor.AirPumpSpd));
  elements.airPumpValue.textContent = airPumpFactoryLabel(sensor.AirPumpSpd);
  elements.frontTemp.textContent = temperaturePair(sensor.fTemp);
  elements.middleTemp.textContent = temperaturePair(sensor.mTemp);
  elements.rearTemp.textContent = temperaturePair(sensor.rTemp);
  elements.waterTemp.textContent = temperaturePair(sensor.wTemp);
  elements.ceTemp.textContent = temperaturePair(sensor.ceTemp);
  const intakePercent = fanPercent(sensor.inFanS);
  const exhaustPercent = fanPercent(sensor.outFanS);
  elements.intakeFan.textContent = intakePercent === null ? '—' : `${intakePercent}%`;
  elements.exhaustFan.textContent = exhaustPercent === null ? '—' : `${exhaustPercent}%`;
  renderFanStatus(sensor);
  elements.firmware.textContent = sensor.fwVer ? String(sensor.fwVer) : '—';
  renderActivity(data.activity);
}

function showToast(message, error = false) {
  clearTimeout(showToast.timer);
  elements.toast.textContent = message;
  elements.toast.className = `toast show${error ? ' error' : ''}`;
  showToast.timer = setTimeout(() => {
    elements.toast.className = 'toast';
  }, 4200);
}

function updateNotificationButton() {
  if (!('Notification' in window)) {
    elements.notificationButton.textContent = 'Browser reminders unavailable';
    elements.notificationButton.disabled = true;
    return;
  }
  if (Notification.permission === 'denied') {
    elements.notificationButton.textContent = 'Notifications blocked in browser';
    elements.notificationButton.disabled = true;
    return;
  }
  elements.notificationButton.textContent = remindersEnabled
    ? 'Disable browser reminders'
    : 'Enable browser reminders';
}

function maybeNotifyWater(water) {
  if (
    !activeWaterHardware ||
    !remindersEnabled ||
    !('Notification' in window) ||
    Notification.permission !== 'granted' ||
    !['low', 'unavailable'].includes(water.state)
  ) {
    return;
  }

  const now = Date.now();
  const previousState = localStorage.getItem('maryLastWaterAlertState');
  const previousTime = Number(localStorage.getItem('maryLastWaterAlertTime')) || 0;
  if (previousState === water.state && now - previousTime < 6 * 60 * 60 * 1000) {
    return;
  }

  const title = water.state === 'low' ? 'Mary water level is low' : 'Mary water sensor needs attention';
  new Notification(title, {
    body: water.message,
    tag: `mary-water-${water.state}`
  });
  localStorage.setItem('maryLastWaterAlertState', water.state);
  localStorage.setItem('maryLastWaterAlertTime', String(now));
}

async function refreshStatus() {
  try {
    const data = await fetchStatusData();
    renderStatus(data);
    return data;
  } catch (error) {
    setConnection('offline', 'Controller error');
    showToast(error.message, true);
    return null;
  }
}

async function loadDevices() {
  try {
    const response = await fetch('/api/devices', { cache: 'no-store' });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to read Mary cabinets');

    elements.deviceSelect.replaceChildren();
    for (const device of data.devices || []) {
      const option = document.createElement('option');
      option.value = device.id;
      option.textContent = `${device.name || 'Mary'}${device.connected ? '' : ' (offline)'}`;
      elements.deviceSelect.append(option);
    }

    if (!elements.deviceSelect.options.length) {
      const option = document.createElement('option');
      option.textContent = 'No cabinet assigned';
      option.value = '';
      elements.deviceSelect.append(option);
    }

    const ids = [...elements.deviceSelect.options].map((option) => option.value);
    activeDeviceId = ids.includes(activeDeviceId) ? activeDeviceId : (ids[0] || '');
    elements.deviceSelect.value = activeDeviceId;
    if (activeDeviceId) localStorage.setItem('maryActiveDeviceId', activeDeviceId);
    renderMaintenance();
    await loadGrowPlan();
    await loadAutomation();
    await refreshStatus();
  } catch (error) {
    setConnection('offline', 'Controller error');
    showToast(error.message, true);
  }
}

function scheduleInput() {
  return {
    recipe: elements.schedulePreset.value,
    startTime: elements.scheduleStart.value,
    endTime: elements.scheduleEnd.value,
    spectrum: elements.scheduleSpectrum.value,
    brightness: Number(elements.scheduleBrightness.value),
    dayTemperature: Number(elements.scheduleDayTemperature.value),
    nightTemperature: Number(elements.scheduleNightTemperature.value),
    airflow: Number(elements.scheduleAirflow.value),
    pumpRatio: Number(elements.schedulePumpRatio.value)
  };
}

async function loadAutomation() {
  try {
    const response = await fetch(deviceUrl('/api/automation'), { cache: 'no-store' });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to read the grow schedule');
    const config = data.config;
    elements.schedulePreset.value = config.recipe || 'custom';
    elements.scheduleStart.value = config.startTime;
    elements.scheduleEnd.value = config.endTime;
    elements.scheduleSpectrum.value = config.spectrum;
    elements.scheduleBrightness.value = config.brightness;
    elements.scheduleBrightnessValue.textContent = `${config.brightness}%`;
    elements.scheduleDayTemperature.value = config.dayTemperature;
    elements.scheduleNightTemperature.value = config.nightTemperature;
    updateScheduleTemperatureEquivalents();
    elements.scheduleAirflow.value = String(config.airflow);
    elements.schedulePumpRatio.value = String(config.pumpRatio);
    elements.scheduleState.textContent = config.appliedAt ? 'Saved to Mary' : 'Not saved';
    elements.scheduleCopy.textContent = config.appliedAt
      ? `Last saved ${new Date(config.appliedAt).toLocaleString()}. Times use ${data.timezone}.`
      : `Times use ${data.timezone}.`;
  } catch (error) {
    showToast(error.message, true);
  }
}

async function applySchedule() {
  elements.scheduleApplyButton.disabled = true;
  try {
    const response = await fetch('/api/automation/apply', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Mary-Control': 'local'
      },
      body: JSON.stringify({
        deviceId: activeDeviceId,
        ...scheduleInput(),
        safetyConfirmed: true
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to save the grow schedule');
    showToast(data.message);
    await loadAutomation();
    await refreshStatus();
  } catch (error) {
    showToast(error.message, true);
  } finally {
    elements.scheduleApplyButton.disabled = false;
  }
}

async function applyCompleteGrowPlan() {
  if (!currentGrowPlan) return;
  elements.growPlanApplyButton.disabled = true;
  try {
    const response = await fetch('/api/grow-plan/apply', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Mary-Control': 'local'
      },
      body: JSON.stringify({
        ...currentGrowPlan,
        deviceId: activeDeviceId,
        safetyConfirmed: true
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to save the grow plan');
    localStorage.setItem(growDraftStorageKey(), JSON.stringify(data.plan));
    if (latestStatusData) {
      latestStatusData = {
        ...latestStatusData,
        growPlan: data.plan,
        sensor: {
          ...(latestStatusData.sensor || {}),
          mode: 'StandBy'
        }
      };
      renderAutomationAuthority(latestStatusData);
    }
    renderGrowPlan(data.plan);
    showToast(data.message);
    await refreshStatus();
  } catch (error) {
    showToast(error.message, true);
  } finally {
    updateGrowPlanSavePresentation();
  }
}

async function sendCommand(body) {
  const pending = pendingControl(body);
  if (pending) {
    pending.button.classList.remove('mode-active');
    pending.button.classList.add('mode-pending');
    pending.button.setAttribute('aria-busy', 'true');
    pending.button.setAttribute('aria-pressed', 'false');
    pending.button.textContent = `${pending.label} — Requesting…`;
  }
  commandConfirmationInProgress = true;
  updateAccentEffectControls();
  elements.deviceSelect.disabled = true;
  document.querySelectorAll('[data-command]').forEach((button) => {
    button.disabled = true;
  });
  try {
    const response = await fetch('/api/command', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Mary-Control': 'local'
      },
      body: JSON.stringify({
        deviceId: activeDeviceId,
        ...body
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Control command failed');
    if (!data.ok) {
      showToast(data.message, true);
      await refreshStatus();
      return;
    }

    const confirmation = await waitForCommandConfirmation(body, pending);
    if (confirmation.confirmed === true) {
      const confirmedStatus = mergeConfirmedTelemetry(confirmation.data);
      if (confirmedStatus) renderStatus(confirmedStatus);
      else await refreshStatus();
      if (body.command === 'growLight') {
        elements.growLightValue.textContent = `${Number(body.level)}% confirmed`;
      }
      elements.statusCopy.textContent = `Mary confirmed: ${confirmation.label}.`;
      showToast(`Mary confirmed ${confirmation.label}`);
    } else if (confirmation.confirmed === false) {
      const latestStatus = mergeConfirmedTelemetry(confirmation.data);
      if (latestStatus) renderStatus(latestStatus);
      else await refreshStatus();
      elements.statusCopy.textContent =
        `${confirmation.label} was accepted, but Mary's telemetry did not confirm it within 45 seconds. Check the physical cabinet and try Refresh now.`;
      showToast(
        `${confirmation.label} was accepted, but Mary has not yet reported the updated setting`,
        true
      );
    } else {
      showToast(data.message);
      await new Promise((resolve) => setTimeout(resolve, 800));
      await refreshStatus();
    }
  } catch (error) {
    showToast(error.message, true);
    await refreshStatus();
  } finally {
    commandConfirmationInProgress = false;
    elements.deviceSelect.disabled = false;
    updateAccentEffectControls();
  }
}

function selectedAccentScope() {
  return document.querySelector('input[name="accentScope"]:checked')?.value || 'all';
}

function normalizeAccentColor(color) {
  const value = String(color || '').replace(/^#/, '').toUpperCase();
  return /^[0-9A-F]{6}$/.test(value) ? `#${value}` : '#66FF99';
}

function scaleAccentColor(color, scale) {
  const value = normalizeAccentColor(color).slice(1);
  const channels = [0, 2, 4].map((offset) =>
    Math.max(
      0,
      Math.min(
        255,
        Math.round(Number.parseInt(value.slice(offset, offset + 2), 16) * scale)
      )
    )
  );
  return `#${channels
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')}`;
}

function accentEffectFrames(preset, scope, baseColor) {
  if (preset.colorSource === 'accent') {
    return [0.2, 0.38, 0.58, 0.8, 1, 0.8, 0.58, 0.38].map((scale) => ({
      commands: [{ scope, color: scaleAccentColor(baseColor, scale) }]
    }));
  }

  if (preset.split === 'wave') {
    const dim = scaleAccentColor(baseColor, 0.08);
    const soft = scaleAccentColor(baseColor, 0.45);
    return [
      { commands: [{ scope: 'top', color: baseColor }, { scope: 'front', color: dim }] },
      { commands: [{ scope: 'top', color: soft }, { scope: 'front', color: soft }] },
      { commands: [{ scope: 'top', color: dim }, { scope: 'front', color: baseColor }] },
      { commands: [{ scope: 'top', color: soft }, { scope: 'front', color: soft }] }
    ];
  }

  if (preset.split === 'aurora') {
    return [
      { commands: [{ scope: 'top', color: '#14B8A6' }, { scope: 'front', color: '#7C3AED' }] },
      { commands: [{ scope: 'top', color: '#22C55E' }, { scope: 'front', color: '#C026D3' }] },
      { commands: [{ scope: 'top', color: '#7C3AED' }, { scope: 'front', color: '#14B8A6' }] },
      { commands: [{ scope: 'top', color: '#C026D3' }, { scope: 'front', color: '#22C55E' }] }
    ];
  }

  return preset.colors.map((color) => ({
    commands: [{ scope, color }]
  }));
}

function updateAccentEffectDescription() {
  const preset = accentEffectPresets[elements.accentEffectPreset.value];
  elements.accentEffectDescription.textContent =
    preset?.description || 'Choose a slow accent-light animation.';
}

function updateAccentEffectControls() {
  const online = elements.connection.dataset.state === 'online';
  elements.accentEffectPreset.disabled =
    !online || accentEffectRunning || accentEffectStopping || commandConfirmationInProgress;
  elements.accentEffectStartButton.disabled =
    !online || accentEffectRunning || accentEffectStopping || commandConfirmationInProgress;
  elements.accentEffectStopButton.disabled = !accentEffectRunning || accentEffectStopping;
  elements.accentEffectStatus.textContent = accentEffectStopping
    ? 'Stopping…'
    : accentEffectRunning
      ? 'Running'
      : 'Stopped';
}

async function sendAccentEffectFrame(deviceId, scope, color) {
  const response = await fetch('/api/command', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Mary-Control': 'local'
    },
    body: JSON.stringify({
      deviceId,
      command: 'accent',
      scope,
      color,
      effectFrame: true
    })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Accent-light effect command failed');
  if (!data.ok) throw new Error(data.message || 'Mary rejected an accent-light effect color');
}

function waitForAccentEffect(ms, token) {
  return new Promise((resolve) => {
    const startedAt = Date.now();
    const check = () => {
      if (token !== accentEffectToken || Date.now() - startedAt >= ms) {
        resolve();
        return;
      }
      setTimeout(check, Math.min(250, ms));
    };
    check();
  });
}

async function runAccentEffect(token, preset, scope, baseColor, deviceId) {
  const frames = accentEffectFrames(preset, scope, baseColor);
  const deadline = Date.now() + 120_000;
  let frameIndex = 0;

  try {
    while (token === accentEffectToken && Date.now() < deadline) {
      while (commandConfirmationInProgress && token === accentEffectToken) {
        await waitForAccentEffect(300, token);
      }
      if (token !== accentEffectToken) break;

      const frame = frames[frameIndex % frames.length];
      for (const command of frame.commands) {
        if (token !== accentEffectToken) break;
        await sendAccentEffectFrame(deviceId, command.scope, command.color);
      }
      frameIndex += 1;
      if (token === accentEffectToken) {
        await waitForAccentEffect(1800, token);
      }
    }

    if (token === accentEffectToken && accentEffectRestore) {
      await sendAccentEffectFrame(
        accentEffectRestore.deviceId,
        accentEffectRestore.scope,
        accentEffectRestore.color
      );
      showToast(`${preset.label} finished; the static accent color was restored`);
    }
  } catch (error) {
    if (token === accentEffectToken) {
      showToast(`${preset.label} stopped: ${error.message}`, true);
    }
  } finally {
    if (token === accentEffectToken) {
      accentEffectRunning = false;
      accentEffectStopping = false;
      accentEffectRestore = null;
      updateAccentEffectControls();
    }
  }
}

function startAccentEffect() {
  if (accentEffectRunning || accentEffectStopping) return;
  if (elements.connection.dataset.state !== 'online') {
    showToast('Mary must be online before starting an accent-light effect', true);
    return;
  }

  const preset = accentEffectPresets[elements.accentEffectPreset.value];
  if (!preset) return;
  const scope = selectedAccentScope();
  const baseColor = normalizeAccentColor(elements.accentColor.value);
  const usesBothLights = Boolean(preset.split);
  const token = ++accentEffectToken;

  accentEffectRestore = {
    deviceId: activeDeviceId,
    scope: usesBothLights ? 'all' : scope,
    color: baseColor
  };
  accentEffectRunning = true;
  accentEffectStopping = false;
  updateAccentEffectControls();
  showToast(`${preset.label} started for up to two minutes`);

  const promise = runAccentEffect(token, preset, scope, baseColor, activeDeviceId);
  accentEffectPromise = promise;
  promise.finally(() => {
    if (accentEffectPromise === promise) accentEffectPromise = null;
  });
}

async function stopAccentEffect({ restore = true, announce = true } = {}) {
  if (!accentEffectRunning && !accentEffectPromise) return;

  const runningPromise = accentEffectPromise;
  const restoreTarget = accentEffectRestore;
  accentEffectToken += 1;
  accentEffectRunning = false;
  accentEffectStopping = true;
  updateAccentEffectControls();

  if (runningPromise) await runningPromise.catch(() => {});

  try {
    if (restore && restoreTarget) {
      await sendAccentEffectFrame(
        restoreTarget.deviceId,
        restoreTarget.scope,
        restoreTarget.color
      );
    }
    if (announce) showToast('Accent-light effect stopped; the static color was restored');
  } catch (error) {
    showToast(`Effect stopped, but the static color could not be restored: ${error.message}`, true);
  } finally {
    accentEffectStopping = false;
    accentEffectRestore = null;
    updateAccentEffectControls();
  }
}

function confirmAction(title, copy, action) {
  pendingConfirmation = action;
  elements.confirmTitle.textContent = title;
  elements.confirmCopy.textContent = copy;
  elements.confirmDialog.showModal();
}

elements.confirmDialog.addEventListener('close', () => {
  if (elements.confirmDialog.returnValue === 'confirm' && pendingConfirmation) {
    const action = pendingConfirmation;
    pendingConfirmation = null;
    action();
    return;
  }
  pendingConfirmation = null;
});

elements.growLight.addEventListener('input', () => {
  elements.growLightValue.textContent = `${elements.growLight.value}%`;
});

elements.airPump.addEventListener('change', () => {
  elements.airPumpValue.textContent = airPumpFactoryLabel(elements.airPump.value);
});

elements.scheduleBrightness.addEventListener('input', () => {
  elements.scheduleBrightnessValue.textContent = `${elements.scheduleBrightness.value}%`;
});

[elements.scheduleDayTemperature, elements.scheduleNightTemperature].forEach((input) => {
  input.addEventListener('input', updateScheduleTemperatureEquivalents);
});

elements.schedulePreset.addEventListener('change', () => {
  const preset = recipePresets[elements.schedulePreset.value];
  if (!preset) return;
  elements.scheduleStart.value = preset.startTime;
  elements.scheduleEnd.value = preset.endTime;
  elements.scheduleSpectrum.value = preset.spectrum;
  elements.scheduleBrightness.value = preset.brightness;
  elements.scheduleBrightnessValue.textContent = `${preset.brightness}%`;
  elements.scheduleDayTemperature.value = preset.dayTemperature;
  elements.scheduleNightTemperature.value = preset.nightTemperature;
  updateScheduleTemperatureEquivalents();
  elements.scheduleAirflow.value = String(preset.airflow);
  elements.schedulePumpRatio.value = String(preset.pumpRatio);
});

function updatePlantProfilePresentation() {
  const definition =
    plantProfiles[elements.growPlantProfile.value] || plantProfiles['cannabis-photoperiod'];
  const isCannabis = definition.category === 'cannabis';
  const supportsFloweringControls = isCannabis || definition.category === 'custom';
  elements.growCultivarTypeField.hidden = !isCannabis;
  elements.growFloweringTypeField.hidden = !supportsFloweringControls;
  elements.growFloweringType.disabled = !supportsFloweringControls;
  for (const option of elements.growStartingPhase.options) {
    option.disabled = !definition.phaseIds.includes(option.value);
  }
  if (!definition.phaseIds.includes(elements.growStartingPhase.value)) {
    elements.growStartingPhase.value = definition.phaseIds[0];
  }
  const summary = elements.growPlantProfileSummary.querySelector('span');
  if (summary) summary.textContent = definition.summary;
  updateHeightTriggerAvailability();
}

function invalidateGrowPlanPreview() {
  if (!currentGrowPlan) return;
  currentGrowPlan = null;
  elements.growPlanOutput.hidden = true;
  updateGrowPlanSavePresentation();
}

function applyPlantProfileDefaults() {
  const profileId = elements.growPlantProfile.value;
  const definition = plantProfiles[profileId] || plantProfiles['cannabis-photoperiod'];
  elements.growCultivarType.value = definition.cultivarType;
  elements.growFloweringType.value = definition.floweringType;
  elements.growOrigin.value = profileId === 'strawberries' ? 'clone' : 'seed';
  elements.growSeedState.value = 'taproot';
  elements.growSeedStateField.hidden = true;
  elements.growStartingPhase.value = profileId === 'strawberries' ? 'seedling' : 'germination';
  elements.growHeightTrigger.value =
    profileId === 'cannabis-photoperiod' ? '35' : '0';
  invalidateGrowPlanPreview();
  updatePlantProfilePresentation();
  showToast(`${definition.label} defaults loaded into the builder; create a preview to review them`);
}

elements.growPlantProfile.addEventListener('change', applyPlantProfileDefaults);

[
  elements.growCultivar,
  elements.growCultivarType,
  elements.growFloweringType,
  elements.growOrigin,
  elements.growSeedState,
  elements.growStartingPhase,
  elements.growLightsOn,
  elements.growHeightTrigger
].forEach((input) => input.addEventListener('change', invalidateGrowPlanPreview));

elements.growOrigin.addEventListener('change', () => {
  const preGerminated = elements.growOrigin.value === 'pre-germinated-seed';
  elements.growSeedStateField.hidden = !preGerminated;
  if (elements.growOrigin.value === 'clone') {
    elements.growStartingPhase.value = 'early-vegetative';
  } else if (preGerminated && elements.growSeedState.value === 'emerged') {
    elements.growStartingPhase.value = 'seedling';
  } else {
    elements.growStartingPhase.value = 'germination';
  }
});

elements.growSeedState.addEventListener('change', () => {
  elements.growStartingPhase.value =
    elements.growSeedState.value === 'emerged' ? 'seedling' : 'germination';
});

function updateHeightTriggerAvailability() {
  const definition =
    plantProfiles[elements.growPlantProfile.value] || plantProfiles['cannabis-photoperiod'];
  const supportsHeightTrigger =
    definition.category === 'cannabis' || definition.category === 'custom';
  const enabled =
    supportsHeightTrigger && elements.growFloweringType.value === 'photoperiod';
  elements.growHeightTriggerField.hidden = !enabled;
  elements.growHeightTrigger.disabled = !enabled;
  elements.growHeightTriggerField.title = enabled
    ? 'Mary can enter flowering automatically after the vegetative minimum duration when this height is reached'
    : 'Autoflowers transition by age and do not use the photoperiod flowering-height trigger';
}

elements.growFloweringType.addEventListener('change', updateHeightTriggerAvailability);
updatePlantProfilePresentation();
updateHeightTriggerAvailability();

function resetGrowPlanBuilder() {
  elements.growPlantProfile.value = 'cannabis-photoperiod';
  elements.growCultivar.value = '';
  elements.growCultivarType.value = 'hybrid';
  elements.growFloweringType.value = 'photoperiod';
  elements.growOrigin.value = 'seed';
  elements.growSeedState.value = 'taproot';
  elements.growSeedStateField.hidden = true;
  elements.growStartingPhase.value = 'germination';
  elements.growLightsOn.value = '06:00';
  elements.growHeightTrigger.value = '35';
  updatePlantProfilePresentation();
  updateHeightTriggerAvailability();

  const resetPlan = buildGrowPlan({
    plantProfile: 'cannabis-photoperiod',
    plantCategory: 'cannabis',
    cultivar: '',
    cultivarType: 'hybrid',
    floweringType: 'photoperiod',
    origin: 'seed',
    seedState: null,
    startingPhase: 'germination',
    lightsOn: '06:00',
    triggerHeightCm: 35
  });
  localStorage.setItem(growDraftStorageKey(), JSON.stringify(resetPlan));
  renderGrowPlan(resetPlan);
  showToast('Builder draft reset; Mary’s saved plan is still unchanged');
}

elements.growPlanResetButton.addEventListener('click', () => {
  confirmAction(
    'Reset the grow-plan builder?',
    'This resets only the editor draft and removes its extensions. It does not pause, stop, or erase the grow plan already saved on Mary. Use StandBy to pause that plan, or save a new preview to replace it.',
    resetGrowPlanBuilder
  );
});

elements.growPlanPreviewButton.addEventListener('click', async () => {
  const selectedPlantProfile =
    plantProfiles[elements.growPlantProfile.value] || plantProfiles['cannabis-photoperiod'];
  const profile = {
    plantProfile: elements.growPlantProfile.value,
    plantCategory: selectedPlantProfile.category,
    cultivar: elements.growCultivar.value.trim(),
    cultivarType: elements.growCultivarType.value,
    floweringType: elements.growFloweringType.value,
    origin: elements.growOrigin.value,
    seedState:
      elements.growOrigin.value === 'pre-germinated-seed'
        ? elements.growSeedState.value
        : null,
    startingPhase: elements.growStartingPhase.value,
    lightsOn: elements.growLightsOn.value,
    triggerHeightCm:
      !elements.growHeightTrigger.disabled &&
      elements.growFloweringType.value === 'photoperiod'
        ? Number(elements.growHeightTrigger.value)
        : 0
  };
  elements.growPlanPreviewButton.disabled = true;
  try {
    const draft = buildGrowPlan(profile);
    const response = await fetch('/api/grow-plan/preview', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Mary-Control': 'local'
      },
      body: JSON.stringify(draft)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to validate the grow plan');
    localStorage.setItem(growDraftStorageKey(), JSON.stringify(data.plan));
    renderGrowPlan(data.plan);
    showToast('Grow-plan preview validated; nothing was sent to Mary');
  } catch (error) {
    showToast(error.message, true);
  } finally {
    elements.growPlanPreviewButton.disabled = false;
  }
});

elements.growPlanApplyButton.addEventListener('click', () => {
  if (!currentGrowPlan) return;
  const firstPhase = currentGrowPlan.phases[0];
  const germinationCopy =
    firstPhase?.id === 'germination'
      ? ' Germination will remain dark until you rebuild the plan from Seedling after confirming the seed has sprouted.'
      : '';
  confirmAction(
    'Save the grow plan to Mary?',
    `This automatically puts Mary in StandBy, turns the grow lights off, and replaces the currently uploaded plan or factory schedule with ${currentGrowPlan.phases.length} phases. You do not need to select StandBy first. After saving, select Enter Growing when you are ready to run the replacement.${germinationCopy}`,
    applyCompleteGrowPlan
  );
});

[
  elements.scheduleStart,
  elements.scheduleEnd,
  elements.scheduleSpectrum,
  elements.scheduleBrightness,
  elements.scheduleDayTemperature,
  elements.scheduleNightTemperature,
  elements.scheduleAirflow,
  elements.schedulePumpRatio
].forEach((input) => {
  input.addEventListener('change', () => {
    if (elements.schedulePreset.value !== 'custom') {
      elements.schedulePreset.value = 'custom';
    }
  });
});

document.querySelectorAll('[data-command]').forEach((button) => {
  button.addEventListener('click', async () => {
    const command = button.dataset.command;

    if (command === 'standby') {
      sendCommand({ command: 'systemMode', mode: 'StandBy' });
    } else if (command === 'growing') {
      confirmAction(
        'Enter Growing mode?',
        'Confirm the cabinet is closed, water system is ready, and no maintenance is in progress.',
        () => sendCommand({
          command: 'systemMode',
          mode: 'Growing',
          safetyConfirmed: true
        })
      );
    } else if (command === 'climate-off') {
      sendCommand({ command: 'climate', mode: 'off' });
    } else if (command === 'climate-cool' || command === 'climate-heat') {
      const mode = command === 'climate-cool' ? 'cool' : 'heat';
      confirmAction(
        `Turn climate ${mode} on?`,
        `Mary will run its ${mode === 'cool' ? 'cooling' : 'heating'} hardware until you turn it off or an active recipe changes the climate state.`,
        () => sendCommand({ command: 'climate', mode })
      );
    } else if (command === 'glass-fog') {
      sendCommand({ command: 'glass', state: 'fog' });
    } else if (command === 'glass-clear') {
      sendCommand({ command: 'glass', state: 'clear' });
    } else if (command === 'grow-off') {
      elements.growLight.value = 0;
      elements.growLightValue.textContent = '0%';
      sendCommand({ command: 'growLight', level: 0 });
    } else if (command === 'grow-apply') {
      const level = Number(elements.growLight.value);
      if (level === 0) {
        sendCommand({ command: 'growLight', level: 0 });
      } else {
        confirmAction(
          `Set grow lights to ${level}%?`,
          'Close the cabinet door and avoid looking directly at the grow lights.',
          () => sendCommand({
            command: 'growLight',
            level,
            safetyConfirmed: true
          })
        );
      }
    } else if (command === 'air-off') {
      elements.airPump.value = 0;
      elements.airPumpValue.textContent = 'Off';
      sendCommand({ command: 'airPump', level: 0 });
    } else if (command === 'air-apply') {
      sendCommand({ command: 'airPump', level: Number(elements.airPump.value) });
    } else if (command === 'water-off') {
      sendCommand({ command: 'waterPumpOff' });
    } else if (command === 'water-start') {
      confirmAction(
        'Start the water pump for up to five minutes?',
        'Mary must be in StandBy. Confirm the reservoir contains water, all tubing is connected, the outlet is secured over a receiving container, and you will stay with the cabinet. Pump off can stop it sooner. The automatic stop requires the local controller to remain running and connected.',
        () => sendCommand({
          command: 'waterPumpTimed',
          safetyConfirmed: true,
          waterPathConfirmed: true
        })
      );
    } else if (command === 'water-test') {
      confirmAction(
        'Run a three-second water-pump test?',
        'Mary must be in StandBy. Confirm the reservoir contains water, all tubing is connected, the outlet is secured over a receiving container, and you can observe the pump for the entire test.',
        () => sendCommand({
          command: 'waterPumpPulse',
          safetyConfirmed: true,
          waterPathConfirmed: true
        })
      );
    } else if (command === 'accent-apply') {
      await stopAccentEffect({ restore: false, announce: false });
      const scope = selectedAccentScope();
      sendCommand({
        command: 'accent',
        scope,
        color: elements.accentColor.value
      });
    }
  });
});

elements.accentEffectPreset.addEventListener('change', updateAccentEffectDescription);
elements.accentEffectStartButton.addEventListener('click', startAccentEffect);
elements.accentEffectStopButton.addEventListener('click', () => stopAccentEffect());

elements.notificationButton.addEventListener('click', async () => {
  if (!('Notification' in window)) return;
  if (remindersEnabled) {
    remindersEnabled = false;
    localStorage.setItem('maryRemindersEnabled', 'false');
    localStorage.setItem('maryWaterAlertsEnabled', 'false');
    updateNotificationButton();
    showToast('Browser reminders disabled');
    return;
  }

  const permission = await Notification.requestPermission();
  remindersEnabled = permission === 'granted';
  localStorage.setItem('maryRemindersEnabled', String(remindersEnabled));
  localStorage.setItem('maryWaterAlertsEnabled', String(remindersEnabled));
  updateNotificationButton();
  showToast(
    remindersEnabled ? 'Browser reminders enabled' : 'Browser notification permission was not granted',
    !remindersEnabled
  );
  renderMaintenance();
  await refreshStatus();
});

elements.scheduleApplyButton.addEventListener('click', () => {
  const schedule = scheduleInput();
  const recipeName =
    elements.schedulePreset.options[elements.schedulePreset.selectedIndex]?.text || 'Custom';
  confirmAction(
    'Save this grow schedule to Mary?',
    `${recipeName}. Lights: ${schedule.startTime}–${schedule.endTime} at ${schedule.brightness}% (${schedule.spectrum}); temperatures: ${schedule.dayTemperature}°C (${fahrenheit(schedule.dayTemperature).toFixed(0)}°F) day / ${schedule.nightTemperature}°C (${fahrenheit(schedule.nightTemperature).toFixed(0)}°F) night; root aeration: ${schedule.pumpRatio}%. Water transfer remains manual, and Mary remains in StandBy until you explicitly enter Growing mode.`,
    applySchedule
  );
});

elements.refreshButton.addEventListener('click', refreshStatus);

elements.deviceSelect.addEventListener('change', async () => {
  await stopAccentEffect();
  activeDeviceId = elements.deviceSelect.value;
  localStorage.setItem('maryActiveDeviceId', activeDeviceId);
  renderMaintenance();
  await loadGrowPlan();
  await loadAutomation();
  await refreshStatus();
  if (!elements.healthView.hidden) await refreshHealth();
});

elements.profileSaveButton.addEventListener('click', async () => {
  elements.profileSaveButton.disabled = true;
  try {
    const response = await fetch('/api/device-profile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Mary-Control': 'local'
      },
      body: JSON.stringify({
        deviceId: activeDeviceId,
        waterHardwareEnabled: elements.waterHardwareToggle.checked
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to save the hardware profile');
    showToast(data.message);
    await refreshStatus();
  } catch (error) {
    showToast(error.message, true);
  } finally {
    elements.profileSaveButton.disabled = false;
  }
});

showAppView(localStorage.getItem('maryActiveView') || 'dashboard', false);
updateNotificationButton();
updateScheduleTemperatureEquivalents();
updateAccentEffectDescription();
updateAccentEffectControls();
loadDevices();
refreshTimer = setInterval(() => {
  if (document.visibilityState !== 'visible' || commandConfirmationInProgress) return;
  if (elements.healthView.hidden) refreshStatus();
}, 15000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || commandConfirmationInProgress) return;
  if (elements.healthView.hidden) refreshStatus();
});
window.addEventListener('beforeunload', () => clearInterval(refreshTimer));
