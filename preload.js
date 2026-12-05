const { contextBridge } = require("electron");

// レンダラープロセスに公開する機能
contextBridge.exposeInMainWorld("electronAPI", {
    // 動作確認用
    getAppName: () => "Aniscope"
});