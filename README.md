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

## Device onboarding

Each cabinet has its own Particle device identity and must be enrolled once.
The recovery tools can read the device ID from listening mode and configure
Wi-Fi, but a cabinet that still trusts the discontinued vendor cloud may also
need its trusted server key changed over USB.

Do not copy another owner's configured `local-cloud` directory or
`.mary-local-cloud.json`. Each installation should generate and retain its own
server credentials and device records.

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
