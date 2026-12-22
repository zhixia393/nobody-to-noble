// Desktop wrapper for Steam. Run with `npm install` then `npm start`.
const {app, BrowserWindow} = require('electron');
const path = require('path');

// Set STEAM_APP_ID once the game has a Steam app id (480 is Valve's test app "Spacewar").
let steam = null;
try {
  const appId = Number(process.env.STEAM_APP_ID || 0);
  if (appId) { steam = require('steamworks.js').init(appId); require('steamworks.js').electronEnableSteamOverlay(); }
} catch (e) { console.warn('Steam not available:', e.message); }
global.steamClient = steam;

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 720, minWidth: 640, minHeight: 360,
    backgroundColor: '#120c08', title: 'Nobody to Noble', autoHideMenuBar: true, icon: path.join(__dirname, 'icon.png'),
    webPreferences: {preload: path.join(__dirname, 'preload.js'), contextIsolation: true}
  });
  win.loadFile(path.join(__dirname, '..', 'index.html'));
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') win.setFullScreen(!win.isFullScreen());
  });
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());

const {ipcMain} = require('electron');
ipcMain.on('achieve', (e, id) => {
  try { if (steam) steam.achievement.activate(id.toUpperCase()); } catch (err) { console.warn(err.message); }
});
