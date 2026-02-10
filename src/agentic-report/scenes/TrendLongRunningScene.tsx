import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { SectionLabel } from "../components/SectionLabel";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { StaggeredList } from "../components/StaggeredList";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

const TIMELINE_ITEMS = [
  { label: "Minutes", past: true },
  { label: "Hours", past: true },
  { label: "Days", past: false },
  { label: "Weeks", past: false },
];

export const TrendLongRunningScene: React.FC = () => {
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
          trendNumber={3}
          title="Capability"
          accentColor={COLORS.capability}
        />

        <h2
          style={{
            fontFamily: FONTS.heading,
            fontSize: 44,
            fontWeight: 700,
            color: COLORS.secondary,
            margin: "20px 0 32px 0",
            opacity: headingOpacity,
          }}
        >
          Long-Running Agents Build{" "}
          <span style={{ color: COLORS.capability }}>Complete Systems</span>
        </h2>

        {/* Timeline expanding animation */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 0,
            marginBottom: 40,
          }}
        >
          {TIMELINE_ITEMS.map((item, index) => {
            const itemProgress = spring({
              frame: frame - 30 - index * 15,
              fps,
              config: { damping: 200 },
            });

            const lineProgress = interpolate(
              frame,
              [40 + index * 15, 60 + index * 15],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );

            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  opacity: itemProgress,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      backgroundColor: item.past
                        ? COLORS.muted
                        : COLORS.capability,
                      border: item.past
                        ? "none"
                        : `3px solid rgba(59, 130, 246, 0.3)`,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 16,
                      fontWeight: 500,
                      color: item.past ? COLORS.muted : COLORS.capability,
                    }}
                  >
                    {item.label}
                  </span>
                </div>
                {index < TIMELINE_ITEMS.length - 1 && (
                  <div
                    style={{
                      width: 120 * lineProgress,
                      height: 2,
                      backgroundColor: COLORS.cardBorder,
                      margin: "0 8px",
                      marginBottom: 28,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: 60 }}>
          {/* Left: Key points */}
          <div style={{ flex: 1 }}>
            <StaggeredList
              items={[
                "Task horizons: minutes → days/weeks",
                "Agents adapt, recover, maintain state",
                "Non-viable projects become feasible",
                "Path to market accelerates dramatically",
              ]}
              startFrame={70}
              accentColor={COLORS.capability}
              fontSize={24}
            />
          </div>

          {/* Right: Case Study + Counter */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 32,
              justifyContent: "center",
            }}
          >
            <div style={{ display: "flex", gap: 40, justifyContent: "center" }}>
              <AnimatedCounter
                value="7h"
                label="autonomous work"
                startFrame={100}
                color={COLORS.capability}
              />
              <AnimatedCounter
                value="99.9%"
                label="accuracy"
                startFrame={120}
                color={COLORS.capability}
              />
            </div>
            <CaseStudyCard
              company="Rakuten"
              result="12.5M line codebase (vLLM)"
              detail="Activation vector extraction with autonomous implementation"
              startFrame={130}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
