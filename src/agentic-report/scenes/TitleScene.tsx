import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background subtle zoom
  const bgScale = interpolate(frame, [0, 240], [1, 1.05], {
    extrapolateRight: "clamp",
  });

  // Title fade in + slide up
  const titleOpacity = interpolate(frame, [15, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [15, 45], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "2026" year animation
  const yearProgress = spring({
    frame: frame - 5,
    fps,
    config: { damping: 200 },
  });

  // Subtitle reveal
  const subtitleOpacity = interpolate(frame, [50, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleY = interpolate(frame, [50, 75], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Decorative line
  const lineWidth = interpolate(frame, [35, 70], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Source label
  const sourceOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div style={{ transform: `scale(${bgScale})`, width: "100%", height: "100%" }}>
        <GradientBackground variant="dark" />
      </div>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
          }}
        >
          {/* Year badge */}
          <div
            style={{
              opacity: yearProgress,
              transform: `scale(${yearProgress})`,
              marginBottom: 24,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.primary,
                letterSpacing: 6,
                textTransform: "uppercase",
                border: `2px solid ${COLORS.primary}`,
                padding: "8px 24px",
                borderRadius: 8,
              }}
            >
              2026 Report
            </span>
          </div>

          {/* Main title */}
          <h1
            style={{
              fontFamily: FONTS.heading,
              fontSize: 72,
              fontWeight: 700,
              color: COLORS.background,
              margin: 0,
              textAlign: "center",
              lineHeight: 1.15,
              opacity: titleOpacity,
              transform: `translateY(${titleY}px)`,
              maxWidth: 1000,
            }}
          >
            Agentic Coding{"\n"}
            <span
              style={{
                background: `linear-gradient(90deg, ${COLORS.primary}, #E8945F)`,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Trends Report
            </span>
          </h1>

          {/* Decorative line */}
          <div
            style={{
              width: lineWidth,
              height: 3,
              background: `linear-gradient(90deg, transparent, ${COLORS.primary}, transparent)`,
              marginTop: 32,
              marginBottom: 32,
            }}
          />

          {/* Subtitle */}
          <p
            style={{
              fontFamily: FONTS.body,
              fontSize: 28,
              fontWeight: 400,
              color: "rgba(232, 221, 211, 0.9)",
              margin: 0,
              opacity: subtitleOpacity,
              transform: `translateY(${subtitleY}px)`,
              textAlign: "center",
            }}
          >
            How coding agents are reshaping software development
          </p>

          {/* Source */}
          <div
            style={{
              marginTop: 48,
              opacity: sourceOpacity,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: COLORS.primary,
              }}
            />
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: 18,
                fontWeight: 500,
                color: "rgba(232, 221, 211, 0.6)",
              }}
            >
              Anthropic / Claude Code
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
