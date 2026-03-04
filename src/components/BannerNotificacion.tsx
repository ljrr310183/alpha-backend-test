import { useEffect, type CSSProperties } from "react";
import { Button } from "./Button";

// 1. Toast UI Tokens (Flotante, Glassmorphism, Rounded)
const toastStyle: CSSProperties = {
  position: "fixed",
  bottom: "24px", // Anclado abajo
  right: "24px", // Anclado a la derecha
  backgroundColor: "rgba(29, 161, 242, 0.85)", // Glass effect ajustado
  backdropFilter: "blur(12px)",
  color: "#FFFFFF",
  padding: "16px 20px",
  borderRadius: "12px", // Bordes de tarjeta (Toast)
  zIndex: "1000",
  display: "flex",
  flexDirection: "row", // Elementos uno al lado del otro
  justifyContent: "space-between",
  alignItems: "center",
  gap: "16px", // Separación controlada texto-botón
  boxShadow: "0 8px 24px rgba(0, 0, 0, 0.22)", // Sombra de elevación flotante
  border: "1px solid rgba(255, 255, 255, 0.15)", // Borde sutil
  fontWeight: "500",
  maxWidth: "400px", // Limite ancho para descripciones largas
};

// 2. Ajuste del <p> para que no empuje el botón
const textStyle: CSSProperties = {
  margin: 0,
  fontSize: "14px",
  lineHeight: "1.4",
};

export const BannerNotificacion = (props: any) => {
  const { message } = props;

  useEffect(() => {
    console.log("[Toast Update]:", message);
  }, [message]);

  if (!message) return null; // Fallback limpio

  return (
    <div style={toastStyle}>
      <p style={textStyle}>{message}</p>

      {/* 3. Botón compacto adaptado al Toast */}
      <Button
        text="Instalar Update"
        onClick={() => {
            console.log("Instalar Update");
          window.electronAPI.downloadUpdate();
        }}
        color="success"
        size="small"
      />
    </div>
  );
};
