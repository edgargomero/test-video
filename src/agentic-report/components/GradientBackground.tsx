import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../constants/colors";

interface GradientBackgroundProps {
  variant?: "default" | "dark" | "accent";
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  variant = "default",
}) => {
  const frame = useCurrentFrame();

  const gradients: Record<string, string> = {
    default: `linear-gradient(135deg, ${COLORS.background} 0%, ${COLORS.accent} 100%)`,
    dark: `linear-gradient(135deg, ${COLORS.secondary} 0%, #2D2D4E 100%)`,
    accent: `linear-gradient(135deg, ${COLORS.primary} 0%, #E8945F 100%)`,
  };

  return (
    <AbsoluteFill style={{ background: gradients[variant] }}>
      {/* Subtle animated particles */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        {Array.from({ length: 12 }).map((_, i) => {
          const particleOpacity = interpolate(
            frame,
            [i * 5, i * 5 + 40],
            [0, 0.15],
            { extrapolateRight: "clamp", extrapolateLeft: "clamp" },
          );
          const y = interpolate(
            frame,
            [0, 600],
            [(i * 9) % 100, ((i * 9) % 100) - 10],
            { extrapolateRight: "clamp" },
          );
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                width: 6 + (i % 3) * 4,
                height: 6 + (i % 3) * 4,
                borderRadius: "50%",
                backgroundColor:
                  variant === "dark"
                    ? "rgba(217, 119, 87, 0.25)"
                    : "rgba(26, 26, 46, 0.08)",
                left: `${(i * 8.3) % 100}%`,
                top: `${y}%`,
                opacity: particleOpacity,
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
