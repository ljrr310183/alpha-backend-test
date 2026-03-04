import { ipcMain, app } from 'electron';
import WebSocket from "ws";
import {  downloadUpdate, downloadUpdateNow, installUpdate } from "./src/updater.ts"

let wsClient: WebSocket | null = null;

ipcMain.handle("ws:connect", async () => {
  try {
    if (wsClient && wsClient.readyState === WebSocket.OPEN) return { ok: true };

    // Limpiar socket previo en estado fallido
    if (wsClient) {
      wsClient.removeAllListeners();
      wsClient = null;
    }

    return await new Promise<{ ok: boolean; message?: string }>((resolve) => {
      const ws = new WebSocket("ws://localhost:8765");
      const timeout = setTimeout(() => {
        ws.removeAllListeners();
        ws.terminate();
        resolve({ ok: false, message: "Timeout: servidor no responde en 5s" });
      }, 5000);

      ws.on("open", () => {
        clearTimeout(timeout);
        wsClient = ws;
        resolve({ ok: true });
      });

      ws.on("error", (err) => {
        clearTimeout(timeout);
        console.error("[WS] Connection error:", err.message);
        ws.removeAllListeners();
        resolve({ ok: false, message: err.message || "Error desconocido" });
      });
    });
  } catch (e: any) {
    // Catch-all: garantiza que nunca escape un Error no serializable
    console.error("[WS] Unexpected error:", e);
    return { ok: false, message: e.message || String(e) };
  }
});

ipcMain.handle("ws:predict",async (_event, input :string) => {
  if(!wsClient || wsClient.readyState !== WebSocket.OPEN){
    return {ok:false, message:"WebSocket connection not available"};
  }

  return new Promise((res)=> {
    wsClient?.send(input);
    wsClient?.once("message",(data) => {
      try {
        res({ok:true, data:JSON.parse(data.toString())})
      } catch (error) {
        res({ok:false, message:(error as Error).message})
      }
    })
    wsClient?.once("error",(err) => {
      res({ok:false, message:err.message})
    })
  })
});

ipcMain.handle("ws:disconnect",() => {
  if(wsClient){
    wsClient.close();
    wsClient = null;
    return {ok:true}
  }
});

ipcMain.handle("get-app-version", () => app.getVersion())

// 2. Aquí creas el "oído" (Paso 3 del diagrama)
ipcMain.handle("install-update", async () => {
    try {
        console.log("Recibida petición de React para instalar actualización");
        
        // 3. Ejecutas la función real (Paso 4 del diagrama)
        const success = await installUpdate(); 
        
        return { ok: success };
    } catch (error) {
        console.error("Error al instalar update:", error);
        return { ok: false, message: "Error al instalar" };
    }
});

ipcMain.handle("download-update", async () => {
    try {
        console.log("Recibida petición de React para descargar actualización");
        
        // 3. Ejecutas la función real (Paso 4 del diagrama)
        const success = await downloadUpdateNow(); 
        
        return { ok: success };
    } catch (error) {
        console.error("Error al descargar update:", error);
        return { ok: false, message: "Error al descargar" };
    }
});