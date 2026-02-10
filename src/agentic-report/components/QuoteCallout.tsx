import { interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

interface QuoteCalloutProps {
  quote: string;
  startFrame?: number;
}

export const QuoteCallout: React.FC<QuoteCalloutProps> = ({
  quote,
  startFrame = 60,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 25],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const borderHeight = interpolate(
    frame,
    [startFrame + 5, startFrame + 35],
    [0, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        opacity,
        display: "flex",
        alignItems: "stretch",
        gap: 24,
        padding: "24px 0",
      }}
    >
      <div
        style={{
          width: 4,
          backgroundColor: COLORS.primary,
          borderRadius: 2,
          height: `${borderHeight}%`,
          alignSelf: "stretch",
        }}
      />
      <p
        style={{
          fontFamily: FONTS.body,
          fontSize: 26,
          fontWeight: 500,
          fontStyle: "italic",
          color: COLORS.secondary,
          margin: 0,
          lineHeight: 1.6,
          maxWidth: 700,
        }}
      >
        &ldquo;{quote}&rdquo;
      </p>
    </div>
  );
};
