# Mary Local Control

An experimental, local replacement for the discontinued cloud services used by
Mary AG grow cabinets with a Particle P1 controller.

This project restores local access to supported cabinet telemetry, hardware
controls, grow schedules, multi-phase grow plans, maintenance reminders, and a
browser-based dashboard at `http://127.0.0.1:3180/`.

## Current capabilities

- Local Particle-compatible cloud and device API
- Cabinet connection and live sensor telemetry
- StandBy and Growing modes
- Grow-light, glass, climate, air-pump, and guarded water-pump controls
- Single-phase factory schedules
- Guided photoperiod and autoflower grow plans
- Phase extensions and optional plant-height flowering triggers
- Maintenance reminders and local activity history
- Automated USB and Wi-Fi onboarding for additional Mary cabinets
- One-click Windows launcher

Some hardware controls remain intentionally unavailable until their firmware
arguments can be verified. Water-level and water-transfer hardware can be
disabled per cabinet.

## Requirements

- Windows
- Node.js
- A Mary cabinet you own or are authorized to repair
- A 2.4 GHz Wi-Fi network
- One-time physical provisioning of each cabinet

## Install

```powershell
npm install
node mary-local-cloud-start.js
node mary-control-start.js
```

Then open:

```text
http://127.0.0.1:3180/
```

After initial setup, `start-mary.ps1` starts any missing local services and
opens the dashboard.

## Automated device onboarding

Each cabinet has its own Particle device identity and must be enrolled once.
Open the dashboard and select **Set up a Mary**. The wizard:

1. Gives access directions for either the early one-button/hidden-USB cabinet
   or the two-button PlantMonCTL v1.2 layout.
2. Detects the Particle P1 serial connection instead of assuming a COM port.
3. Reads that cabinet's own 24-character Particle ID.
4. Installs this computer's local server key over USB.
5. Sends a selected 2.4 GHz Wi-Fi profile without retaining its password.
6. Enrolls the cabinet and checks until it is connected.

Connect only one Mary or Particle device during the server-key step. A visible
yellow cabinet light is not required; the wizard requests the necessary USB
mode electronically and verifies the result from the USB tools.

For the early cabinet, unplug normal cabinet power before removing the top
cover. Remove the four Phillips screws along the upper rear edge, lift the cover,
and locate the upward-facing Micro-USB port beneath the wire bundle. Keep the
cable clear of the grow-light cooling fans. USB alone can make Windows detect
`P1` even though the cabinet lights remain off.

Do not copy another owner's configured `local-cloud` directory or
`.mary-local-cloud.json`. Each installation generates and retains its own server
credentials and cabinet records.

## Local data and privacy

Runtime databases, credentials, cryptographic keys, logs, extracted official
applications, and cabinet-specific state are excluded from version control.
Never commit `.mary-local-cloud.json` or `local-cloud/`.

## Safety

This is an independent recovery project, not an official Mary AG product.
Confirm the physical state of pumps, tubing, reservoirs, fans, power supplies,
and lighting before sending commands. Software status is not a substitute for
direct inspection, and automatic pump shutdown depends on the local controller
remaining powered and connected.
