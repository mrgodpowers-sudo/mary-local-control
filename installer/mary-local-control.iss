#ifndef SourceRoot
  #error SourceRoot must be supplied by build-installer.ps1
#endif
#ifndef OutputDir
  #error OutputDir must be supplied by build-installer.ps1
#endif
#ifndef AppVersion
  #define AppVersion "0.3.3"
#endif

#define AppName "Mary Local Control"
#define AppPublisher "Mary Local Control Community Project"
#define AppURL "https://github.com/mrgodpowers-sudo/mary-local-control"
#define AppExeName "start-mary.ps1"

[Setup]
AppId={{4C0A67AB-30E3-49B9-83FC-A5A480633035}
AppName={#AppName}
AppVersion={#AppVersion}
AppPublisher={#AppPublisher}
AppPublisherURL={#AppURL}
AppSupportURL={#AppURL}
AppUpdatesURL={#AppURL}
DefaultDirName={autopf}\Mary Local Control
DefaultGroupName={#AppName}
DisableProgramGroupPage=yes
PrivilegesRequired=admin
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
OutputDir={#OutputDir}
OutputBaseFilename=Mary-Local-Control-Setup-{#AppVersion}
Compression=lzma2/max
SolidCompression=yes
WizardStyle=modern
SetupLogging=yes
CloseApplications=no
RestartApplications=no
UninstallDisplayName={#AppName}
VersionInfoVersion={#AppVersion}
VersionInfoCompany={#AppPublisher}
VersionInfoDescription=Local recovery and control for Mary cabinets
VersionInfoProductName={#AppName}
VersionInfoProductVersion={#AppVersion}

[Dirs]
Name: "{localappdata}\Mary Local Control"; Permissions: users-full
Name: "{localappdata}\Mary Local Control\local-cloud"; Permissions: users-full

[Files]
Source: "{#SourceRoot}\runtime\node.exe"; DestDir: "{app}\runtime"; Flags: ignoreversion
Source: "{#SourceRoot}\control-ui\*"; DestDir: "{app}\control-ui"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "{#SourceRoot}\node_modules\*"; DestDir: "{app}\node_modules"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "{#SourceRoot}\mary-cloud-watch.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-control-start.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-control.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-export-server-key.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-local-api-loopback.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-local-cloud-reset-auth.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-local-cloud-start.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-local-cloud.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-onboarding.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-p1-serial-probe.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-paths.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-recovery.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\mary-usb-wifi.js"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\package.json"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\package-lock.json"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\README.md"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\THIRD_PARTY_NOTICES.md"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\start-mary.ps1"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#SourceRoot}\stop-mary.ps1"; DestDir: "{app}"; Flags: ignoreversion

[Icons]
Name: "{autoprograms}\Mary Local Control"; Filename: "{sys}\WindowsPowerShell\v1.0\powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""{app}\start-mary.ps1"""; WorkingDir: "{app}"
Name: "{autodesktop}\Start Mary"; Filename: "{sys}\WindowsPowerShell\v1.0\powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""{app}\start-mary.ps1"""; WorkingDir: "{app}"; Tasks: desktopicon

[Tasks]
Name: "desktopicon"; Description: "Create a &Start Mary desktop shortcut"; GroupDescription: "Shortcuts:"; Flags: checkedonce

[Run]
Filename: "{sys}\netsh.exe"; Parameters: "advfirewall firewall delete rule name=""Mary Local Control Cabinet Connection"""; Flags: runhidden; Check: not IsTestMode
Filename: "{sys}\netsh.exe"; Parameters: "advfirewall firewall add rule name=""Mary Local Control Cabinet Connection"" dir=in action=allow program=""{app}\runtime\node.exe"" protocol=TCP localport=5683 profile=private"; Flags: runhidden; Check: not IsTestMode
Filename: "{sys}\WindowsPowerShell\v1.0\powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""{app}\start-mary.ps1"""; Description: "Start Mary Local Control"; Flags: nowait postinstall skipifsilent; Check: not IsTestMode

[UninstallRun]
Filename: "{sys}\WindowsPowerShell\v1.0\powershell.exe"; Parameters: "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File ""{app}\stop-mary.ps1"""; Flags: runhidden skipifdoesntexist
Filename: "{sys}\netsh.exe"; Parameters: "advfirewall firewall delete rule name=""Mary Local Control Cabinet Connection"""; Flags: runhidden; Check: not IsTestMode

[Code]
function IsTestMode: Boolean;
begin
  Result := CompareText(ExpandConstant('{param:MARYTEST|0}'), '1') = 0;
end;

function PrepareToInstall(var NeedsRestart: Boolean): String;
var
  StopScript: String;
  ResultCode: Integer;
begin
  Result := '';
  StopScript := ExpandConstant('{app}\stop-mary.ps1');
  if FileExists(StopScript) then
  begin
    Exec(
      ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe'),
      '-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + StopScript + '"',
      '',
      SW_HIDE,
      ewWaitUntilTerminated,
      ResultCode
    );
  end;
end;
