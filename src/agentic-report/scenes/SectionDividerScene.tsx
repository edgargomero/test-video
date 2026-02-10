import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

interface SectionDividerSceneProps {
  headline: string;
  subtitle?: string;
  accentColor?: string;
}

export const SectionDividerScene: React.FC<SectionDividerSceneProps> = ({
  headline,
  subtitle,
  accentColor = COLORS.primary,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Zoom-in spring snappy
  const zoomProgress = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 200 },
  });

  const scale = interpolate(zoomProgress, [0, 1], [0.7, 1]);
  const opacity = interpolate(zoomProgress, [0, 1], [0, 1]);

  // Subtle background pulse
  const pulseOpacity = Math.sin(frame * 0.05) * 0.1 + 0.9;

  // Accent line width
  const lineWidth = interpolate(frame, [10, 40], [0, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtitle fade
  const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], {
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
      {/* Animated background circles */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          border: `2px solid rgba(217, 119, 87, ${0.1 * pulseOpacity})`,
          opacity: pulseOpacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          border: `1px solid rgba(217, 119, 87, ${0.05 * pulseOpacity})`,
          opacity: pulseOpacity,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <h1
          style={{
            fontFamily: FONTS.heading,
            fontSize: 72,
            fontWeight: 700,
            color: COLORS.background,
            margin: 0,
            textAlign: "center",
          }}
        >
          {headline}
        </h1>

        <div
          style={{
            width: lineWidth,
            height: 4,
            background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
            marginTop: 24,
            marginBottom: 24,
          }}
        />

        {subtitle && (
          <p
            style={{
              fontFamily: FONTS.body,
              fontSize: 32,
              fontWeight: 400,
              color: accentColor,
              margin: 0,
              opacity: subtitleOpacity,
              textAlign: "center",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </AbsoluteFill>
  );
};
