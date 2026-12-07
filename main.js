const { app, BrowserWindow } = require("electron");

// Windowsのインストール関連イベントを処理
if (require("electron-squirrel-startup")) app.quit();

const path = require("path");

// ウィンドウを作成する関数
function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1000,
        height: 700,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    mainWindow.loadFile("index.html");
}

// Electronの初期化が完了したらウィンドウを作成
app.whenReady().then(() => {
    createWindow();
});