import React, { useState, useEffect } from "react";
import { BadgeCheck, Loader2 } from "lucide-react";
import "./App.css";
import { BannerNotificacion } from "./components/BannerNotificacion";

declare global {
  interface Window {
    electronAPI: {
      getAppVersion: () => Promise<string>;
      wsConnect: () => Promise<{ ok: boolean }>;
      wsPredict: (
        texto: string,
      ) => Promise<{ ok: boolean; data?: any; message?: string }>;
      wsDisconnect: () => Promise<{ ok: boolean }>;
      onUpdateAvailable: (callback: (message: string) => void) => void;
      removeAllUpdateListeners: () => void;
      downloadUpdate: () => Promise<{ ok: boolean }>;
      installUpdate: () => Promise<{ ok: boolean }>;
    };
  }
}

function App() {
  const [version, setVersion] = useState<string>("");
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isConnecting, setIsConnecting] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [updateAvailable, setUpdateAvailableState] = useState<boolean>(false);

  useEffect(() => {
    const getVersion = async () => {
      try {
        const appVersion = await window.electronAPI.getAppVersion();
        setVersion(appVersion);
      } catch (error) {
        console.error("Error getting version:", error);
      }
    };
    getVersion();
  }, []);

  const handleConnect = async () => {
    setIsConnecting(true);
    setStatusMessage("Conectando al motor inteligente...");

    try {
      const result = await window.electronAPI.wsConnect();
      if (result.ok) {
        setIsConnected(true);
        setStatusMessage("Conectado al motor con éxito");
      } else {
        setStatusMessage("Fallo al conectar con el servidor.");
      }
    } catch (error: any) {
      const msg = error?.message || String(error);
      setStatusMessage(`Error de conexión: ${msg}`);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      await window.electronAPI.wsDisconnect();
      setIsConnected(false);
      setStatusMessage("Desconectado.");
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    window.electronAPI.onUpdateAvailable((message: string) => {
      setStatusMessage(`Info: ${message}`);
      setUpdateAvailableState(true);
    });

    setUpdateAvailableState(true);
    setStatusMessage("Hay una nueva versión disponible!!!");

    return () => {
      window.electronAPI.removeAllUpdateListeners();
    };
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        {updateAvailable ? <BannerNotificacion message={statusMessage} /> : null}
        <h1>Alpha Backend - Versión {version}</h1>

        {/* Verification / Connection Badge Section */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            margin: "20px 0",
            padding: "10px 20px",
            backgroundColor: "rgba(0,0,0,0.2)",
            borderRadius: "20px",
          }}
        >
          <span>Estado del Servidor AI:</span>
          {isConnecting ? (
            <Loader2 className="animate-spin" color="#1DA1F2" size={24} />
          ) : isConnected ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                color: "#1DA1F2",
                fontWeight: "bold",
              }}
            >
              <BadgeCheck fill="#1DA1F2" color="white" size={24} />
              Verificado y Conectado
            </div>
          ) : (
            <span style={{ color: "#aaa" }}>Desconectado</span>
          )}
        </div>

        <p style={{ fontSize: "14px", color: "#ccc" }}>{statusMessage}</p>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
          {!isConnected ? (
            <button
              onClick={handleConnect}
              disabled={isConnecting}
              style={{
                padding: "10px 20px",
                cursor: "pointer",
                backgroundColor: "#1DA1F2",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              {isConnecting ? "Conectando..." : "Conectar Servidor AI"}
            </button>
          ) : (
            <button
              onClick={handleDisconnect}
              style={{
                padding: "10px 20px",
                cursor: "pointer",
                backgroundColor: "#e0245e",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Desconectar
            </button>
          )}
        </div>
      </header>
    </div>
  );
}

export default App;
