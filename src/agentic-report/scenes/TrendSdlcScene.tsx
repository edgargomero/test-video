import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { SectionLabel } from "../components/SectionLabel";
import { StaggeredList } from "../components/StaggeredList";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

const SDLC_STEPS = [
  { label: "Plan", traditional: "Weeks", agentic: "Hours" },
  { label: "Code", traditional: "Days", agentic: "Minutes" },
  { label: "Test", traditional: "Days", agentic: "Automated" },
  { label: "Deploy", traditional: "Hours", agentic: "CI/CD" },
  { label: "Monitor", traditional: "Manual", agentic: "Agentic" },
];

export const TrendSdlcScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GradientBackground />
      <AbsoluteFill style={{ padding: "80px 120px" }}>
        <SectionLabel
          trendNumber={1}
          title="Foundation"
          accentColor={COLORS.foundation}
        />

        <h2
          style={{
            fontFamily: FONTS.heading,
            fontSize: 48,
            fontWeight: 700,
            color: COLORS.secondary,
            margin: "20px 0 40px 0",
            opacity: headingOpacity,
            lineHeight: 1.2,
          }}
        >
          The SDLC Changes{" "}
          <span style={{ color: COLORS.primary }}>Dramatically</span>
        </h2>

        <div style={{ display: "flex", gap: 60 }}>
          {/* Left: SDLC Diagram */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                backgroundColor: COLORS.white,
                borderRadius: 16,
                padding: "32px",
                border: `1px solid ${COLORS.cardBorder}`,
                boxShadow: `0 4px 24px ${COLORS.cardShadow}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 24,
                  paddingLeft: 100,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: COLORS.muted,
                    textTransform: "uppercase",
                    letterSpacing: 2,
                  }}
                >
                  Traditional
                </span>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: COLORS.primary,
                    textTransform: "uppercase",
                    letterSpacing: 2,
                  }}
                >
                  Agentic
                </span>
              </div>
              {SDLC_STEPS.map((step, index) => {
                const stepProgress = spring({
                  frame: frame - 40 - index * 15,
                  fps,
                  config: { damping: 200 },
                });

                // Collapse animation for traditional column
                const collapseProgress = interpolate(
                  frame,
                  [120 + index * 10, 150 + index * 10],
                  [1, 0.3],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                );

                return (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "12px 0",
                      borderBottom:
                        index < SDLC_STEPS.length - 1
                          ? `1px solid ${COLORS.cardBorder}`
                          : "none",
                      opacity: stepProgress,
                      transform: `translateX(${(1 - stepProgress) * 30}px)`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.heading,
                        fontSize: 22,
                        fontWeight: 600,
                        color: COLORS.secondary,
                        width: 100,
                      }}
                    >
                      {step.label}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 18,
                        color: COLORS.muted,
                        opacity: collapseProgress,
                      }}
                    >
                      {step.traditional}
                    </span>
                    <div
                      style={{
                        width: 40,
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 18,
                          color: COLORS.primary,
                        }}
                      >
                        →
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 18,
                        fontWeight: 500,
                        color: COLORS.primary,
                      }}
                    >
                      {step.agentic}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Key Points */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <StaggeredList
              items={[
                "Most significant change since the GUI",
                "Tactical coding work shifts to AI",
                "Engineers focus on architecture & strategy",
                "Onboarding collapses from weeks to hours",
                "Engineers become more full-stack",
              ]}
              startFrame={60}
              accentColor={COLORS.foundation}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
