import { useId } from "react";

// Placeholder SVG de una botella. Se muestra mientras no exista la imagen real.
export default function BottleSilhouette({
  type = "tinto",
  label,
  className = "",
}) {
  const id = useId();
  const glassTop = type === "blanco" ? "#3a3724" : "#2a1a1c";
  const glassBottom = type === "blanco" ? "#1c1b12" : "#0f0809";
  const capsule = type === "blanco" ? "#b8975a" : "#5a1420";

  return (
    <svg
      viewBox="0 0 120 440"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={glassBottom} />
          <stop offset="0.3" stopColor={glassTop} />
          <stop offset="1" stopColor={glassBottom} />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#ece3d0" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ece3d0" stopOpacity="0.18" />
          <stop offset="1" stopColor="#ece3d0" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* vidrio */}
      <path
        d="M50 14 L50 132 C50 172 25 192 25 238 L25 420 Q25 432 37 432 L83 432 Q95 432 95 420 L95 238 C95 192 70 172 70 132 L70 14 Z"
        fill={`url(#${id}-glass)`}
        stroke="#b8975a"
        strokeOpacity="0.25"
        strokeWidth="0.75"
      />
      {/* brillo */}
      <rect x="33" y="250" width="9" height="170" fill={`url(#${id}-shine)`} />
      {/* cápsula */}
      <rect x="48" y="6" width="24" height="48" rx="1.5" fill={capsule} />
      <rect x="48" y="52" width="24" height="2" fill="#b8975a" opacity="0.8" />
      {/* etiqueta */}
      <rect
        x="31"
        y="290"
        width="58"
        height="104"
        fill="#ece3d0"
        opacity="0.92"
      />
      <rect x="39" y="306" width="42" height="1.5" fill="#6f5b38" />
      <rect
        x="45"
        y="318"
        width="30"
        height="4"
        fill="#5a1420"
        opacity="0.85"
      />
      <rect x="41" y="372" width="38" height="1.5" fill="#6f5b38" />
    </svg>
  );
}
