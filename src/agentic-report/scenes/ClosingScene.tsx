import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
  });

  const fadeOut = interpolate(frame, [100, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${COLORS.secondary} 0%, #2D2D4E 100%)`,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          opacity: logoProgress * fadeOut,
          transform: `scale(${0.9 + logoProgress * 0.1})`,
        }}
      >
        {/* Anthropic logo dot */}
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: "50%",
            backgroundColor: COLORS.primary,
          }}
        />

        <h1
          style={{
            fontFamily: FONTS.heading,
            fontSize: 64,
            fontWeight: 700,
            color: COLORS.background,
            margin: 0,
            letterSpacing: 2,
          }}
        >
          claude.ai
        </h1>
      </div>
    </AbsoluteFill>
  );
};
