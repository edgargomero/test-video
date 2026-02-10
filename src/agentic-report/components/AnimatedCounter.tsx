import { interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

interface AnimatedCounterProps {
  value: string;
  label: string;
  startFrame?: number;
  color?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  label,
  startFrame = 0,
  color = COLORS.primary,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [startFrame, startFrame + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(
    frame,
    [startFrame, startFrame + 25],
    [0.6, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Extract numeric part for animation
  const numericMatch = value.match(/([\d.]+)/);
  const suffix = value.replace(/([\d.]+)/, "");
  const targetNum = numericMatch ? parseFloat(numericMatch[1]) : 0;

  const animatedNum = interpolate(
    frame,
    [startFrame + 5, startFrame + 50],
    [0, targetNum],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const formatNumber = (n: number): string => {
    if (value.includes(",")) {
      return Math.round(n).toLocaleString("en-US");
    }
    if (value.includes(".")) {
      const decimals = (value.split(".")[1] || "").replace(/[^0-9]/g, "").length;
      return n.toFixed(decimals);
    }
    return Math.round(n).toString();
  };

  const displayValue = numericMatch ? formatNumber(animatedNum) + suffix : value;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 64,
          fontWeight: 700,
          color,
          lineHeight: 1,
        }}
      >
        {displayValue}
      </span>
      <span
        style={{
          fontFamily: FONTS.body,
          fontSize: 20,
          fontWeight: 500,
          color: COLORS.muted,
          marginTop: 8,
          textAlign: "center",
        }}
      >
        {label}
      </span>
    </div>
  );
};
