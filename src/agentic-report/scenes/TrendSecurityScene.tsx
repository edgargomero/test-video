import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { SectionLabel } from "../components/SectionLabel";
import { StaggeredList } from "../components/StaggeredList";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

export const TrendSecurityScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Shield animation
  const shieldProgress = spring({
    frame: frame - 40,
    fps,
    config: { damping: 200 },
  });

  // Balance scale
  const balanceAngle = interpolate(frame, [120, 180], [-10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GradientBackground />
      <AbsoluteFill style={{ padding: "80px 120px" }}>
        <SectionLabel
          trendNumber={8}
          title="Impact"
          accentColor={COLORS.impact}
        />

        <h2
          style={{
            fontFamily: FONTS.heading,
            fontSize: 44,
            fontWeight: 700,
            color: COLORS.secondary,
            margin: "20px 0 40px 0",
            opacity: headingOpacity,
          }}
        >
          Security:{" "}
          <span style={{ color: COLORS.impact }}>
            Defense & Offense Scale Together
          </span>
        </h2>

        <div style={{ display: "flex", gap: 60 }}>
          {/* Left: Dual-sided visualization */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 40,
            }}
          >
            {/* Balance scale visual */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: 40,
                transform: `rotate(${balanceAngle}deg)`,
              }}
            >
              {/* Defense side */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 12,
                  opacity: shieldProgress,
                }}
              >
                <div
                  style={{
                    width: 80,
                    height: 90,
                    backgroundColor: "rgba(16, 185, 129, 0.1)",
                    border: `2px solid ${COLORS.impact}`,
                    borderRadius: "50% 50% 50% 50% / 30% 30% 70% 70%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 28,
                      fontWeight: 700,
                      color: COLORS.impact,
                    }}
                  >
                    🛡
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 20,
                    fontWeight: 600,
                    color: COLORS.impact,
                  }}
                >
                  Defense
                </span>
              </div>

              {/* Separator */}
              <div
                style={{
                  width: 2,
                  height: 120,
                  background: `linear-gradient(to bottom, transparent, ${COLORS.cardBorder}, transparent)`,
                }}
              />

              {/* Offense side */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 12,
                  opacity: interpolate(frame, [60, 80], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div
                  style={{
                    width: 80,
                    height: 90,
                    backgroundColor: "rgba(239, 68, 68, 0.08)",
                    border: "2px solid #EF4444",
                    borderRadius: "50% 50% 50% 50% / 30% 30% 70% 70%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 28,
                      fontWeight: 700,
                      color: "#EF4444",
                    }}
                  >
                    ⚔
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 20,
                    fontWeight: 600,
                    color: "#EF4444",
                  }}
                >
                  Offense
                </span>
              </div>
            </div>

            {/* Balance favors message */}
            <div
              style={{
                opacity: interpolate(frame, [150, 170], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                backgroundColor: "rgba(16, 185, 129, 0.08)",
                borderRadius: 12,
                padding: "12px 24px",
                border: `1px solid rgba(16, 185, 129, 0.2)`,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 18,
                  fontWeight: 600,
                  color: COLORS.impact,
                }}
              >
                Balance favors prepared organizations
              </span>
            </div>
          </div>

          {/* Right: Key points */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <StaggeredList
              items={[
                "Any engineer → security engineer with agents",
                "Threat actors also scale attacks",
                "Agentic cyber defense at machine speed",
                "Balance favors prepared organizations",
              ]}
              startFrame={50}
              accentColor={COLORS.impact}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
