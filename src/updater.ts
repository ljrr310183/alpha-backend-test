import electronUpdater, { type AppUpdater} from "electron-updater";

import { mainWindow } from "./app.ts";

export const getAutoUpdater = (): AppUpdater => {
    const {autoUpdater} = electronUpdater
    autoUpdater.autoDownload = false;
    return autoUpdater;
}


export const hasUpdateAvailable = ():Promise<boolean> => {
    return new Promise((res,rej)=> {
        const autoUpdater = getAutoUpdater();
        autoUpdater.on("update-available", ()=> {
            res(true);
        });
        autoUpdater.on("update-not-available", ()=> {
            res(false);
        });
        autoUpdater.on("error", (err)=> {
            rej(err);
        });
        autoUpdater.checkForUpdates().catch(() => rej(false));
    })
}

const downloadUpdate = ():Promise<void> => {
    return new Promise((res,rej)=> {
        const autoUpdater = getAutoUpdater();
        autoUpdater.on("update-downloaded", ()=> {
            res();
        });
        autoUpdater.on("error", (err)=> {
            rej(err);
        });
        autoUpdater.downloadUpdate().catch(() => rej());
    })
}

const updaterFlow = async ()=> {
    try {
        const hasUpdate = await hasUpdateAvailable();
        if(hasUpdate) {
            if(mainWindow){
                mainWindow.webContents.send("update-available", "A new version is available!");
            }
            await downloadUpdate();
            await installUpdate();
        }
    } catch (error) {
        console.log(error);
    }
}

export const checkUpdateSilently = async () => {
    try {
        const autoUpdater = getAutoUpdater();
        const result = await autoUpdater.checkForUpdates(); 
        
        if(result && result.updateInfo && mainWindow) {
            mainWindow.webContents.send("update-available", `Versión ${result.updateInfo.version} disponible.`);
        }
    } catch (error) {
        console.log("No update or error checking:", error);
    }
}

// --- 2. La Accion Manual (Para el botón "Instalar Update") ---
export const downloadUpdateNow = async (): Promise<boolean> => {
    return new Promise((res) => {
        const autoUpdater = getAutoUpdater();
        
        autoUpdater.once("update-downloaded", () => res(true));
        autoUpdater.once("error", () => res(false));
        
        // Ahora funcionará porque checkUpdateSilently() ya se ejecutó antes
        autoUpdater.downloadUpdate().catch(() => res(false));
    });
}

// Conservamos tu installUpdate (reinicia la app)
export const installUpdate = ():Promise<boolean> => {
    return new Promise((res,rej) => {
        const autoUpdater = getAutoUpdater();
        try {
            autoUpdater.quitAndInstall();
            res(true);
        } catch (error) {
            rej(false);
        }
    })
}


export {updaterFlow, downloadUpdate}