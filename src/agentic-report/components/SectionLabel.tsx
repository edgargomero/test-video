import { interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

interface SectionLabelProps {
  trendNumber: number;
  title: string;
  accentColor?: string;
  startFrame?: number;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  trendNumber,
  title,
  accentColor = COLORS.primary,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [startFrame, startFrame + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slideY = interpolate(frame, [startFrame, startFrame + 15], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const lineWidth = interpolate(
    frame,
    [startFrame + 5, startFrame + 30],
    [0, 60],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        opacity,
        transform: `translateY(${slideY}px)`,
      }}
    >
      <span
        style={{
          fontFamily: FONTS.mono,
          fontSize: 16,
          fontWeight: 700,
          color: accentColor,
          textTransform: "uppercase",
          letterSpacing: 3,
        }}
      >
        Trend {trendNumber}
      </span>
      <div
        style={{
          width: lineWidth,
          height: 2,
          backgroundColor: accentColor,
        }}
      />
      <span
        style={{
          fontFamily: FONTS.heading,
          fontSize: 16,
          fontWeight: 500,
          color: COLORS.muted,
        }}
      >
        {title}
      </span>
    </div>
  );
};
