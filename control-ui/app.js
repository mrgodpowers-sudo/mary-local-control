'use strict';

const elements = {
  dashboardTabButton: document.querySelector('#dashboardTabButton'),
  setupTabButton: document.querySelector('#setupTabButton'),
  howToTabButton: document.querySelector('#howToTabButton'),
  dashboardView: document.querySelector('#dashboardView'),
  setupView: document.querySelector('#setupView'),
  howToView: document.querySelector('#howToView'),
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
  growCultivar: document.querySelector('#growCultivar'),
  growCultivarType: document.querySelector('#growCultivarType'),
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

function showAppView(viewName, savePreference = true) {
  const validView = ['dashboard', 'setup', 'how-to'].includes(viewName)
    ? viewName
    : 'dashboard';
  const views = [
    { name: 'dashboard', button: elements.dashboardTabButton, panel: elements.dashboardView },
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
  window.scrollTo({ top: 0, behavior: 'auto' });
}

elements.dashboardTabButton.addEventListener('click', () => showAppView('dashboard'));
elements.setupTabButton.addEventListener('click', () => showAppView('setup'));
elements.howToTabButton.addEventListener('click', () => showAppView('how-to'));

[elements.dashboardTabButton, elements.setupTabButton, elements.howToTabButton].forEach((tab, index, tabs) => {
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextTab = tabs[(index + direction + tabs.length) % tabs.length];
    nextTab.click();
    nextTab.focus();
  });
});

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
      'Unplug cabinet power. Remove the four Phillips screws along the upper rear edge, lift off the top cover, and find the upward-facing Micro-USB port beneath the wire bundle. Keep the cable clear of all fan blades.';
  } else if (layout === 'two-button') {
    elements.setupLayoutInstruction.textContent =
      'Unplug cabinet power and inspect the outside edge near the Reset and Setup buttons for the board’s edge-mounted Micro-USB port. Use the outside opening if it is accessible; do not remove a panel unless the enclosure blocks the port.';
  } else {
    elements.setupLayoutInstruction.textContent =
      'Unplug cabinet power before opening anything. First inspect for an exterior Micro-USB opening. If none exists and the cabinet has one outside button, the port is likely under the four-screw top cover, facing upward beneath the wire bundle.';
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
    elements.fanSystemState.textContent = 'Running';
    elements.fanSystemCopy.textContent =
      'The lower fan tachometers report movement through the carbon-filter airflow path.';
  } else if (mode === 'StandBy') {
    elements.fanSystemState.textContent = 'Idle in StandBy';
    elements.fanSystemCopy.textContent = hasTarget
      ? 'A low airflow target is stored, but no fan rotation is reported while Mary is in StandBy.'
      : 'No lower-fan target or rotation is reported while Mary is in StandBy.';
  } else if (hasTarget) {
    elements.fanSystemState.textContent = 'No RPM detected';
    elements.fanSystemCopy.textContent =
      'Mary requests airflow but reports no lower-fan rotation. Inspect the filter and fan connections before continuing.';
  } else {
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
  const startIndex = growPhaseTemplates.findIndex((phase) => phase.id === profile.startingPhase);
  const source = growPhaseTemplates.slice(Math.max(0, startIndex));
  const triggerHeightCm =
    profile.floweringType === 'photoperiod' ? Number(profile.triggerHeightCm) || 0 : 0;
  const phases = source
    .filter((phase) => profile.floweringType === 'photoperiod' || phase.id !== 'transition')
    .map((phase) => {
      const lightHours =
        profile.floweringType === 'autoflower' &&
        ['early-flower', 'flower', 'hardening', 'flush'].includes(phase.id)
          ? 18
          : phase.lightHours;
      return {
        ...phase,
        triggerHeightCm: phase.id === 'vegetative' ? triggerHeightCm : 0,
        lightHours,
        lightsOn: lightHours ? profile.lightsOn : null,
        lightsOff: lightHours ? timeAfter(profile.lightsOn, lightHours) : null
      };
    });
  return {
    ...profile,
    triggerHeightCm,
    phases,
    createdAt: new Date().toISOString()
  };
}

function growDraftStorageKey() {
  return `maryGrowDraft:${activeDeviceId || 'default'}`;
}

function renderGrowPlan(plan) {
  currentGrowPlan = plan;
  elements.growPlanState.textContent = plan.appliedAt ? 'Saved to Mary' : 'Preview only';
  elements.growPlanApplyButton.disabled =
    elements.connection.dataset.state !== 'online';
  const originLabel =
    plan.origin === 'clone'
      ? 'Clone'
      : plan.origin === 'pre-germinated-seed'
        ? `Pre-germinated seed (${plan.seedState === 'emerged' ? 'emerged' : 'taproot'})`
        : 'Seed';
  elements.growPlanList.replaceChildren();
  elements.growPlanSummary.textContent =
    `${plan.cultivar || 'Custom cultivar'} · ` +
    `${plan.cultivarType ? plan.cultivarType[0].toUpperCase() + plan.cultivarType.slice(1) : 'Other'} · ` +
    `${plan.floweringType === 'autoflower' ? 'Autoflower' : 'Photoperiod'} · ` +
    originLabel +
    (plan.triggerHeightCm ? ` · flower at ${plan.triggerHeightCm} cm` : '');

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
  elements.growPlanApplyButton.disabled = disabled || !currentGrowPlan;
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

function renderStatus(data) {
  activeDeviceId = data.deviceId || activeDeviceId;
  if (activeDeviceId) {
    localStorage.setItem('maryActiveDeviceId', activeDeviceId);
  }
  activeWaterHardware = Boolean(data.profile?.waterHardwareEnabled);
  elements.waterHardwareToggle.checked = activeWaterHardware;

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
  elements.statusCopy.textContent = data.growingReady
    ? 'Factory firmware and cabinet telemetry are available locally.'
    : 'Mary has no valid grow phase loaded. Save a schedule or grow plan before entering Growing.';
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
  elements.scheduleState.textContent = automation.appliedAt ? 'Saved to Mary' : 'Not saved';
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
    const response = await fetch(deviceUrl('/api/status'), { cache: 'no-store' });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to read Mary');
    renderStatus(data);
  } catch (error) {
    setConnection('offline', 'Controller error');
    showToast(error.message, true);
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
    renderGrowPlan(data.plan);
    showToast(data.message);
    await refreshStatus();
  } catch (error) {
    showToast(error.message, true);
  } finally {
    elements.growPlanApplyButton.disabled =
      elements.connection.dataset.state !== 'online' || !currentGrowPlan;
  }
}

async function sendCommand(body) {
  const pending = pendingControl(body);
  if (pending) {
    pending.button.classList.remove('mode-active');
    pending.button.classList.add('mode-pending');
    pending.button.setAttribute('aria-pressed', 'false');
    pending.button.textContent = `${pending.label} — Requesting…`;
  }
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
    const returnValue =
      data.returnValue === null || data.returnValue === undefined
        ? ''
        : ` Return value: ${data.returnValue}`;
    showToast(`${data.message}.${returnValue}`, !data.ok);
    await new Promise((resolve) => setTimeout(resolve, 800));
    await refreshStatus();
  } catch (error) {
    showToast(error.message, true);
    await refreshStatus();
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
  const enabled = elements.growFloweringType.value === 'photoperiod';
  elements.growHeightTrigger.disabled = !enabled;
  elements.growHeightTriggerField.title = enabled
    ? 'Mary can enter flowering automatically after the vegetative minimum duration when this height is reached'
    : 'Autoflowers transition by age and do not use the photoperiod flowering-height trigger';
}

elements.growFloweringType.addEventListener('change', updateHeightTriggerAvailability);
updateHeightTriggerAvailability();

function resetGrowPlanBuilder() {
  elements.growCultivar.value = '';
  elements.growCultivarType.value = 'hybrid';
  elements.growFloweringType.value = 'photoperiod';
  elements.growOrigin.value = 'seed';
  elements.growSeedState.value = 'taproot';
  elements.growSeedStateField.hidden = true;
  elements.growStartingPhase.value = 'germination';
  elements.growLightsOn.value = '06:00';
  elements.growHeightTrigger.value = '35';
  updateHeightTriggerAvailability();

  const resetPlan = buildGrowPlan({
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
  showToast('Grow-plan builder reset to defaults; Mary’s saved plan was not changed');
}

elements.growPlanResetButton.addEventListener('click', () => {
  confirmAction(
    'Reset the grow-plan builder?',
    'This restores the original form and phase defaults and removes draft extensions. It does not change the grow plan already saved on Mary.',
    resetGrowPlanBuilder
  );
});

elements.growPlanPreviewButton.addEventListener('click', async () => {
  const profile = {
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
    `This will replace Mary’s current factory phase data with ${currentGrowPlan.phases.length} locally reconstructed phases. Mary will remain in StandBy with grow lights off.${germinationCopy}`,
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
  button.addEventListener('click', () => {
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
      const scope = document.querySelector('input[name="accentScope"]:checked').value;
      sendCommand({
        command: 'accent',
        scope,
        color: elements.accentColor.value
      });
    }
  });
});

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
  activeDeviceId = elements.deviceSelect.value;
  localStorage.setItem('maryActiveDeviceId', activeDeviceId);
  renderMaintenance();
  await loadGrowPlan();
  await loadAutomation();
  await refreshStatus();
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
loadDevices();
refreshTimer = setInterval(() => {
  if (document.visibilityState === 'visible') refreshStatus();
}, 15000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') refreshStatus();
});
window.addEventListener('beforeunload', () => clearInterval(refreshTimer));
