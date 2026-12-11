const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    webPreferences: { nodeIntegration: false, contextIsolation: true },
    autoHideMenuBar: true,
    title: 'GA Studio v3 - COCESKI'
  });
  mainWindow.loadURL('http://localhost:3000');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'win32') app.quit(); });
