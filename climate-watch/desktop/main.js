const { app, BrowserWindow, Menu, shell, session } = require('electron');
const path = require('path');
const fs = require('fs');

// 单实例
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) app.quit();

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1560,
    height: 980,
    minWidth: 1024,
    minHeight: 680,
    backgroundColor: '#e7ebf4',
    title: '全球气候与灾害实时监测台',
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    show: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false
    }
  });

  Menu.setApplicationMenu(null);

  // 允许页面使用定位（右上角显示当前所在地经纬度）
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => {
    cb(permission === 'geolocation');
  });
  session.defaultSession.setPermissionCheckHandler((wc, permission) => permission === 'geolocation');

  win.maximize();
  // 首次显示即处于最大化尺寸，避免启动动画按小窗口布局后发生偏左
  win.once('ready-to-show', () => {
    win.maximize();
    win.show();
    win.focus();
  });

  // 调试用：--shot=<path> 截取窗口后退出（必须在 loadFile 之前挂监听，否则容易漏掉 did-finish-load）
  const shotArg = process.argv.find(a => a.startsWith('--shot='));
  if (shotArg) {
    const out = shotArg.slice(7);
    const delayArg = process.argv.find(a => a.startsWith('--delay='));
    const delay = delayArg ? parseInt(delayArg.slice(8), 10) : 9000;
    const shoot = () => setTimeout(async () => {
      try {
        const img = await win.webContents.capturePage();
        fs.writeFileSync(out, img.toPNG());
        console.log('captured', out);
      } catch (err) {
        console.error(err);
      }
      app.quit();
    }, delay);
    if (win.webContents.isLoading()) win.webContents.once('did-finish-load', shoot);
    else shoot();
  }

  win.loadFile(path.join(__dirname, 'index.html'));

  // 外部链接交给系统浏览器
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) {
      e.preventDefault();
      if (/^https?:/i.test(url)) shell.openExternal(url);
    }
  });
}

app.on('second-instance', () => {
  if (win) {
    if (win.isMinimized()) win.restore();
    win.focus();
  }
});

app.whenReady().then(createWindow);

app.on('window-all-closed', () => app.quit());