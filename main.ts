import "./ipc-handlers.ts";
import { updaterFlow } from "./src/updater.ts";
import { app, BrowserWindow} from "electron";
import initApp, { initServer, mainWindow, stopServer } from "./src/app.ts";

app.whenReady().then(async ()=> {
    if(app.isPackaged){
        try {
            await updaterFlow();            
        } catch (error: unknown) {
            if(mainWindow && app.isReady() ){
                mainWindow.webContents.send("update-error", "An error occurred while updating");
            }
            console.error(error);
        }

        try {
            await initServer(app); // espera que el WS server esté escuchando
        } catch (error) {
            console.error('[WS Server] falló al iniciar:', error);
        }
    }

    initApp();
})


app.on("window-all-closed", ()=> {
    if(process.platform !== "darwin") {
        app.quit();      
    }
})

app.on("activate", ()=> {
    if(BrowserWindow.getAllWindows().length === 0) {
        initApp();
    }
})

app.on("before-quit", ()=> {
    stopServer();
    console.log("Application is quitting");
})

app.on("quit", ()=> {
    console.log("Application has quit");
})