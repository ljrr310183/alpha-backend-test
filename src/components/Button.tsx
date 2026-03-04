import type { CSSProperties } from "react";

type Color =
  | "primary"
  | "secondary"
  | "danger"
  | "warning"
  | "info"
  | "success"
  | "light"
  | "dark";

type Size = "small" | "medium" | "large";

type Props = {
  text: string;
  onClick: () => void;
  disabled?: boolean;
  color?: Color;
  icon?: string;
  className?: string;
  size?: Size;
};

// 1. Abstracción del Layout Base (DRY / UI Consistent)
const baseStyle: CSSProperties = {
  padding: "8px 16px",
  borderRadius: "6px",
  border: "none",
  fontWeight: 500,
  cursor: "pointer",
  transition: "all 0.2s ease", // Micro-animación
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
};

// 2. Transición Estructural (O(1) Map Lookup) + Tokens UI (Colores)
const colorStyles: Record<Color, CSSProperties> = {
  primary: { backgroundColor: "#1DA1F2", color: "#FFFFFF" },
  secondary: { backgroundColor: "#657786", color: "#FFFFFF" },
  danger: { backgroundColor: "#E0245E", color: "#FFFFFF" },
  warning: { backgroundColor: "#FFAD1F", color: "#14171A" }, // Contraste oscuro (A11y)
  info: { backgroundColor: "#00BCD4", color: "#FFFFFF" },
  success: { backgroundColor: "#17BF63", color: "#FFFFFF" },
  light: {
    backgroundColor: "#F5F8FA",
    color: "#14171A",
    border: "1px solid #E1E8ED",
  },
  dark: { backgroundColor: "#14171A", color: "#FFFFFF" },
};

export const Button = (props: Props) => {
  // Asigno "primary" por defecto si color no viene
  const {
    text,
    onClick,
    disabled,
    color = "primary",
    icon,
    className,
    size,
  } = props;

  // 3. Fusión de Estilos y Manejo de Estados (Disabled)
  const finalStyle = {
    ...baseStyle,
    ...colorStyles[color],
    ...(disabled && { opacity: 0.6, cursor: "not-allowed" }),
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={finalStyle}
    >
      {text}
    </button>
  );
};
