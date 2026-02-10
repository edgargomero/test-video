import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { StaggeredList } from "../components/StaggeredList";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

export const ForewordScene: React.FC = () => {
  const frame = useCurrentFrame();

  const headingOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headingY = interpolate(frame, [0, 20], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GradientBackground />
      <AbsoluteFill
        style={{
          padding: "80px 120px",
          display: "flex",
          flexDirection: "row",
        }}
      >
        {/* Left column: text */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2
            style={{
              fontFamily: FONTS.heading,
              fontSize: 48,
              fontWeight: 700,
              color: COLORS.secondary,
              margin: "0 0 16px 0",
              opacity: headingOpacity,
              transform: `translateY(${headingY}px)`,
              lineHeight: 1.2,
            }}
          >
            From Assistance{"\n"}to Collaboration
          </h2>
          <div style={{ marginTop: 16 }}>
            <StaggeredList
              items={[
                "2025: Agents moved to production",
                "2026: Single agents → coordinated teams",
                "AI is a collaborator, not a replacement",
              ]}
              startFrame={30}
              fontSize={26}
            />
          </div>

          {/* Key insight highlight */}
          <div
            style={{
              marginTop: 40,
              opacity: interpolate(frame, [180, 210], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(frame, [180, 210], [20, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
              backgroundColor: "rgba(217, 119, 87, 0.08)",
              borderLeft: `4px solid ${COLORS.primary}`,
              padding: "20px 24px",
              borderRadius: "0 12px 12px 0",
            }}
          >
            <p
              style={{
                fontFamily: FONTS.body,
                fontSize: 22,
                fontWeight: 500,
                color: COLORS.secondary,
                margin: 0,
                lineHeight: 1.5,
              }}
            >
              AI is a constant collaborator, not a replacement
            </p>
          </div>
        </div>

        {/* Right column: stats */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 60,
          }}
        >
          <AnimatedCounter
            value="60%"
            label="of work uses AI"
            startFrame={60}
          />
          <AnimatedCounter
            value="0-20%"
            label="fully delegated"
            startFrame={100}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
