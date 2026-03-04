var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined")
    return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});

// preload.ts
var { contextBridge, ipcRenderer } = __require("electron");
contextBridge.exposeInMainWorld("electronAPI", {
  getAppVersion: () => ipcRenderer.invoke("get-app-version"),
  wsConnect: () => ipcRenderer.invoke("ws:connect"),
  wsPredict: (texto) => ipcRenderer.invoke("ws:predict", texto),
  wsDisconnect: () => ipcRenderer.invoke("ws:disconnect")
});
