const { app, BrowserWindow, desktopCapturer, ipcMain, session } = require('electron');
const path = require('path');
const { startLocalSignaling } = require('./local-server');
let signalingServer;

function createWindow() {
  const win = new BrowserWindow({
    width: 1200, height: 780, minWidth: 900, minHeight: 600,
    backgroundColor: '#090d16',
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });
  win.loadFile('index.html');
}
app.whenReady().then(() => {
  try { signalingServer = startLocalSignaling(); } catch (_) {}
  session.defaultSession.setDisplayMediaRequestHandler(async (_request, callback) => {
    const sources = await desktopCapturer.getSources({ types: ['screen', 'window'], thumbnailSize: { width: 320, height: 180 } });
    const win = BrowserWindow.getFocusedWindow();
    if (!win || !sources.length) { callback({}); return; }
    const { dialog } = require('electron');
    const result = await dialog.showMessageBox(win, {
      type: 'question', title: 'Compartir pantalla',
      message: 'Selecciona qué pantalla o ventana compartir',
      buttons: [...sources.map(s => s.name), 'Cancelar'], cancelId: sources.length
    });
    const source = sources[result.response];
    if (!source) { callback({}); return; }
    callback({ video: source, audio: 'loopback' });
  });
  createWindow();
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('will-quit', () => signalingServer?.close());
