// Gives the game a tiny, safe bridge to Steam. The game calls window.steam.achieve('knight') etc.
const {contextBridge, ipcRenderer} = require('electron');
contextBridge.exposeInMainWorld('steam', {
  achieve: id => ipcRenderer.send('achieve', String(id))
});
