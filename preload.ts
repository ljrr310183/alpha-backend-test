const { contextBridge, ipcRenderer } = require("electron");

// Define interfaces for IPC
interface IpcApi {
  getAppVersion: () => Promise<string>;
  wsConnect: () => Promise<{ ok: boolean }>;
  wsPredict: (texto: string) => Promise<{ ok: boolean; data?: any; message?: string }>;
  wsDisconnect: () => Promise<{ ok: boolean }>;
  onUpdateAvailable: (callback: (message: string) => void) => void;
  removeAllUpdateListeners: () => void;
  downloadUpdate: () => Promise<{ ok: boolean }>;
  installUpdate: () => Promise<{ ok: boolean }>;
}

// Expose secure API to renderer
contextBridge.exposeInMainWorld('electronAPI', {
  getAppVersion: () => ipcRenderer.invoke("get-app-version"),

  wsConnect: () => ipcRenderer.invoke("ws:connect"),
  wsPredict: (texto: string) => ipcRenderer.invoke("ws:predict", texto),
  wsDisconnect: () => ipcRenderer.invoke("ws:disconnect"),
  onUpdateAvailable: (callback: (message: string) => void) => {
    ipcRenderer.on("update-available", (_event: any, message: string) => callback(message));
  },
  removeAllUpdateListeners: () => {
    ipcRenderer.removeAllListeners("update-available");
  },
  downloadUpdate: () => ipcRenderer.invoke("download-update"),
  installUpdate: () => ipcRenderer.invoke("install-update"),
} as IpcApi);


