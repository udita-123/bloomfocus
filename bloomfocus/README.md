# 🌸 bloomfocus — Electron Setup Guide

A cute pink desktop focus companion built with Electron.

---

## 📁 Project Structure

```
bloomfocus/
├── main.js          ← Electron main process
├── preload.js       ← IPC bridge (window controls)
├── package.json     ← Dependencies & build config
├── src/
│   └── index.html   ← The full app UI
└── assets/
    └── icon.ico     ← App icon (add your own!)
```

---

## 🚀 Quick Start (Development)

Open a terminal in the `bloomfocus` folder and run:

```powershell
# 1. Install dependencies
npm install

# 2. Launch the app
npm start
```

That's it! The app will open as a frameless desktop window.

---

## 📦 Build a Windows Installer (.exe)

```powershell
# Full NSIS installer + portable .exe
npm run build

# Portable-only (single .exe, no install needed)
npm run build:portable
```

Output will be in the `dist/` folder.

---

## 🍫 Install via Chocolatey (after building)

If you want to wrap your built `.exe` as a Chocolatey package:

```powershell
# 1. Create a new choco package
choco new bloomfocus

# 2. Edit bloomfocus/bloomfocus.nuspec — set version, description, etc.

# 3. Put your installer in the tools/ folder and update chocolateyInstall.ps1:
$packageArgs = @{
  packageName   = 'bloomfocus'
  fileType      = 'exe'
  file          = "$(Split-Path -parent $MyInvocation.MyCommand.Definition)\bloomfocus-Setup-1.0.0.exe"
  silentArgs    = '/S'
  validExitCodes= @(0)
}
Install-ChocolateyInstallPackage @packageArgs

# 4. Pack and install locally
choco pack
choco install bloomfocus -dv -s .
```

---

## 🎨 Customising

| What                  | Where                        |
|-----------------------|------------------------------|
| Change window size    | `main.js` → `width/height`   |
| Add quotes            | `src/index.html` → `quotes[]`|
| Change colors         | `src/index.html` → `:root`   |
| App icon              | Replace `assets/icon.ico`    |
| Add more lofi tracks  | `src/index.html` → `tracks[]`|

---

## ✦ Tips

- The **close button (red)** hides to the system tray — right-click the tray icon to fully quit.
- The app works **100% offline** — no internet required.
- Window is **draggable** from the top title bar.
