# Mary Local Control

An experimental, local replacement for the discontinued cloud services used by
Mary AG grow cabinets with a Particle P1 controller.

This project restores local access to supported cabinet telemetry, hardware
controls, grow schedules, multi-phase grow plans, maintenance reminders, and a
browser-based dashboard at `http://127.0.0.1:3180/`.

## How to install (Windows)

You do not need Git, Node.js, or programming experience to use the Windows
installer.

1. Open the [latest Mary Local Control release](https://github.com/mrgodpowers-sudo/mary-local-control/releases/latest).
2. Under **Assets**, download `Mary-Local-Control-Setup-0.3.3.exe`. Do not
   download the **Source code** ZIP files unless you intend to work on the
   software.
3. Optionally download `CHECKSUMS.txt` from the same release. It lets you verify
   that the installer was not changed or damaged after it was published.
4. Double-click the downloaded installer and follow the setup wizard.
5. When setup finishes, open the **Start Mary** shortcut on the Windows desktop.
   The dashboard should open at `http://127.0.0.1:3180/`.
6. If this is the first installation on that computer, select **Set up a Mary**
   and follow the on-screen cabinet onboarding instructions.

### Important unsigned-installer warning

This installer is **not digitally code-signed**. Windows SmartScreen may say
**Windows protected your PC** or identify the publisher as **Unknown
publisher**. Microsoft Defender or another antivirus program may also flag,
block, or quarantine the file because it is a new, uncommon, unsigned program.
That warning can occur even when the installer has not been altered, but it
should not be ignored blindly.

Before allowing the installer to run:

1. Download it only from this repository's
   [GitHub Releases page](https://github.com/mrgodpowers-sudo/mary-local-control/releases).
2. Right-click the downloaded file, select **Scan with Microsoft Defender** (or
   scan it with your installed antivirus), and review the result.
3. Verify its SHA-256 checksum in PowerShell:

   ```powershell
   (Get-FileHash .\Mary-Local-Control-Setup-0.3.3.exe -Algorithm SHA256).Hash
   ```

   For version 0.3.3, the result must be:

   ```text
   71270508B4FF066B28140833846DCBE8367D58AB7A39AEB20D8B2E489629BB6C
   ```

   It must also match the release's `CHECKSUMS.txt`. If it does not match, do
   not run the file.

After those checks, if SmartScreen still displays **Windows protected your
PC**, select **More info**, confirm that the app name is
`Mary-Local-Control-Setup-0.3.3.exe`, and select **Run anyway**. Do not disable
your antivirus globally. If your antivirus reports a specific confirmed
threat rather than only an unsigned, unknown, or low-reputation application,
stop and report the exact detection before making an exception.

## Current capabilities

- Local Particle-compatible cloud and device API
- Cabinet connection and live sensor telemetry
- Fast post-command telemetry confirmation with clear requested/pending states
- StandBy and Growing modes
- Grow-light, glass, climate, air-pump, and guarded water-pump controls
- Single-phase factory schedules
- Guided photoperiod and autoflower grow plans
- Phase extensions and optional plant-height flowering triggers
- Maintenance reminders and local activity history
- Automated USB and Wi-Fi onboarding for additional Mary cabinets
- Read-only device health checks with plain-language recovery guidance
- Supervised one-component hardware tests with automatic restoration
- Plant profiles for cannabis, leafy greens, herbs, fruiting crops, and strawberries
- Portable backup and validated draft restore without credentials or hardware commands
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

1. Gives access directions for either the early cabinet with one exterior
   **Reset** button and an internal upward-facing USB port, or a layout whose
   controls and edge-mounted USB may be accessible from outside.
2. Detects the Particle P1 serial connection instead of assuming a COM port.
3. Reads that cabinet's own 24-character Particle ID.
4. Installs this computer's local server key over USB.
5. Sends a selected 2.4 GHz Wi-Fi profile without retaining its password.
6. Enrolls the cabinet and checks until it is connected.

Connect only one Mary or Particle device during the server-key step. A visible
yellow cabinet light is not required; the wizard requests the necessary USB
mode electronically and verifies the result from the USB tools.

For the early cabinet, the only exterior button is the cabinet's **Reset**
button. The internal controller board has separate **Reset** and **Setup**
pushbuttons. Unplug normal cabinet power before removing the top cover.
Remove the four Phillips screws along the upper rear edge, lift the cover, and
locate the Micro-USB port beneath the wire bundle. The socket faces straight
upward from the board rather than outward from its edge, so it can be reached
only after opening the top cover. Connect the cable without pressing either
board button unless the wizard specifically tells you to. Keep the cable clear
of the grow-light cooling fans. The top-cover LED wires do not need to be
unplugged; support the cover so the wiring is not strained. USB alone can make
Windows detect `P1` even though the cabinet lights remain off.

After reconnecting normal cabinet power, wait 2 to 5 minutes before deciding
that the final top-light state is red. Some early cabinets hold red for about 30
seconds during startup before ending on white.

Do not copy another owner's configured `local-cloud` directory or
`.mary-local-cloud.json`. Each installation generates and retains its own server
credentials and cabinet records.

## Health and recovery

The **Health & recovery** tab checks the local controller, private local cloud,
cabinet assignment, cabinet connection, live telemetry, grow-plan readiness,
water-hardware profile, and lower-fan feedback without activating hardware. It
also provides state-specific recovery steps and a copyable support summary. The
summary masks the cabinet's 24-character ID and excludes Wi-Fi passwords and
local-server credentials.

Lower-fan warnings require 30 continuous seconds of requested airflow with no
tachometer feedback. The supervised test center can briefly test the glass,
grow lights, air pump, cooling, heating, and enabled water-transfer pump one
component at a time. Lower-filter fans remain monitoring-only until their
factory manual-control command is verified.

## Plant profiles

The grow-plan builder includes conservative starting profiles for photoperiod
and autoflower cannabis, leafy greens, culinary herbs, compact fruiting
vegetables, strawberries, and a custom phased plan. Profiles are starting
points rather than cultivar-specific guarantees. Users should review every
phase, choose compact cultivars where cabinet height is limited, and confirm
plant response after changes.

## Portable backup and restore

The **Health & recovery** tab can export the selected cabinet's current grow
plan and factory-schedule drafts, maintenance reminders, and supervised-test
observations to a JSON file. The file excludes Wi-Fi passwords, local-cloud
keys, and the complete Particle ID.

Import validates the file before restoring anything. It restores editable
drafts and browser-local history but does not enable water hardware or send
commands to a cabinet. Review the imported plan or schedule and save it to Mary
deliberately when ready.

## Windows installer

Versioned Windows setup packages can be built with:

```powershell
npm.cmd run installer:build
```

The build requires Inno Setup 6 or 7 and the production dependencies in
`node_modules`. The resulting setup file is written to `installer/output`.
It bundles Node.js and the Particle/serial dependencies, creates a **Start
Mary** desktop shortcut, and adds a private-network firewall rule only for the
cabinet connection port.

Installed program files live under Program Files. Credentials, cabinet records,
grow-plan metadata, logs, and other mutable data live separately under
`%LOCALAPPDATA%\Mary Local Control`, so upgrades and normal uninstall/reinstall
operations do not overwrite them.

### Current community installer

The current source and installer version is **0.3.3**:

```text
Mary-Local-Control-Setup-0.3.3.exe
```

Verify a downloaded copy in PowerShell:

```powershell
(Get-FileHash .\Mary-Local-Control-Setup-0.3.3.exe -Algorithm SHA256).Hash
```

Compare the result with the published value in
[`installer/CHECKSUMS.txt`](installer/CHECKSUMS.txt).

This community installer is currently unsigned, so Windows SmartScreen may
identify it as an unrecognized app. Confirm that the hash matches before
running it. The installer binary is excluded from the Git source history and
published as a downloadable asset on the
[GitHub Releases page](https://github.com/mrgodpowers-sudo/mary-local-control/releases).

## Licensing and third-party software

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the direct runtime
dependencies and their licenses. The installer retains the license files
provided by bundled dependencies.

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
