const { app, BrowserWindow, ipcMain, Tray, Menu, nativeImage } = require('electron');
const path = require('path');

let mainWindow;
let tray;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 600,
    frame: false,           // frameless = custom title bar
    transparent: false,
    backgroundColor: '#f9e4ec',
    titleBarStyle: 'hidden',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, 'assets', 'icon.ico'),
    show: false,            // don't flash before ready
  });

  mainWindow.loadFile(path.join(__dirname, 'src', 'index.html'));

  // Show once fully loaded (no white flash)
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Devtools — comment out for production
  // mainWindow.webContents.openDevTools();
}

// ─── Tray Icon ───────────────────────────────────────────────
function createTray() {
  // Fallback: tiny pink 16x16 PNG encoded as base64
  const pinkPng = nativeImage.createFromDataURL(
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAA' +
    'BmJLR0QA/wD/AP+gvaeTAAAATklEQVQ4jWNgGAVEg/9EaCYGBgZGIjQzMDAw/idCMwMD' +
    'A+N/IjQzMDAw/idCMwMDA+N/IjQzMDAw/idGMwMDA+N/GBgY/hOhmRgGMwAAknIFqcU5' +
    'qRcAAAAASUVORK5CYII='
  );
  tray = new Tray(pinkPng);
  const menu = Menu.buildFromTemplate([
    { label: '🌸 bloomfocus', enabled: false },
    { type: 'separator' },
    { label: 'Open', click: () => mainWindow.show() },
    { label: 'Hide', click: () => mainWindow.hide() },
    { type: 'separator' },
    { label: 'Quit', click: () => { app.isQuitting = true; app.quit(); } }
  ]);
  tray.setToolTip('bloomfocus 🌸');
  tray.setContextMenu(menu);
  tray.on('double-click', () => mainWindow.isVisible() ? mainWindow.hide() : mainWindow.show());
}

// ─── IPC handlers (called from renderer via preload) ─────────
ipcMain.on('window-minimize', () => mainWindow.minimize());
ipcMain.on('window-maximize', () => mainWindow.isMaximized() ? mainWindow.unmaximize() : mainWindow.maximize());
ipcMain.on('window-close',    () => mainWindow.hide());   // hide to tray instead of closing
ipcMain.on('window-quit',     () => { app.isQuitting = true; app.quit(); });

// ─── App lifecycle ────────────────────────────────────────────
app.whenReady().then(() => {
  createWindow();
  createTray();
});

// On close, hide to tray instead of quitting
app.on('before-quit', () => { app.isQuitting = true; });
mainWindow?.on('close', (e) => {
  if (!app.isQuitting) { e.preventDefault(); mainWindow.hide(); }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
