import {BrowserWindow, type App} from "electron";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

let mainWindow:BrowserWindow | null;

let menuOptions: any | null = null;

const initApp = () => {
    mainWindow = new BrowserWindow({
        width: 1366,
        height: 768,
        webPreferences: {
            preload: path.join(__dirname, '../preload.cjs'),
            contextIsolation: true,
            nodeIntegration: false,
        },
    });
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));

    
    
    if (process.env.NODE_ENV === 'development') {
      try {
        require('electron-reload')(path.join(__dirname), {
          electron: require('electron'),
          hardResetMethod: 'exit'
        });
      } catch (err) {
        console.log('electron-reload not loaded');
      }
    }

    
};


let pythonServer: ReturnType<typeof spawn> | null = null;

const initServer = (application: App): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (!application.isPackaged) return resolve();

    const serverPath = path.join(process.resourcesPath, 'server.exe');
    if (!fs.existsSync(serverPath)) {
      console.warn('[WS Server] server.exe no encontrado en resources; omitiendo arranque.');
      return resolve();
    }
    pythonServer = spawn(serverPath, [], { stdio: 'pipe', detached: false });

    // Timeout de seguridad: PyInstaller puede no emitir stdout
    const timeout = setTimeout(() => {
      console.log('[WS Server] Timeout alcanzado, iniciando app sin confirmación');
      resolve();
    }, 8000);

    pythonServer.stdout?.once('data', () => {
      clearTimeout(timeout);
      resolve();
    });

    pythonServer.stdout?.on('data', (data) => {
      console.log(`[WS Server]: ${data}`);
    });

    pythonServer.stderr?.on('data', (data) => {
      console.error(`[WS Server Error]: ${data}`);
    });

    pythonServer.on('error', (err) => {
      clearTimeout(timeout);
      reject(err);
    });

    pythonServer.on('close', (code) => {
      clearTimeout(timeout);
      console.log(`[WS Server] proceso cerrado con código: ${code}`);
    });
  });
}

const stopServer = () => {
  if (!pythonServer) return;
  pythonServer.kill('SIGTERM'); // shutdown graceful; el SO lo fuerza si no responde
  pythonServer = null;
};

export default initApp;
export {mainWindow, initServer, stopServer}