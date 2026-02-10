import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { SectionLabel } from "../components/SectionLabel";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { StaggeredList } from "../components/StaggeredList";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

export const TrendNonTechScene: React.FC = () => {
  const frame = useCurrentFrame();

  const headingOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GradientBackground />
      <AbsoluteFill style={{ padding: "80px 120px" }}>
        <SectionLabel
          trendNumber={7}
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
          Non-Technical Use Cases{" "}
          <span style={{ color: COLORS.impact }}>Expand</span>
        </h2>

        <div style={{ display: "flex", gap: 60 }}>
          {/* Left: Points + Stats */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 32 }}>
            <StaggeredList
              items={[
                "Sales, marketing, legal, operations gain coding ability",
                "Domain experts implement solutions directly",
                "Problems not worth engineering time get solved",
                "Manual processes get automated",
              ]}
              startFrame={30}
              accentColor={COLORS.impact}
              fontSize={22}
            />

            <div style={{ display: "flex", gap: 32, marginTop: 16 }}>
              <AnimatedCounter
                value="89%"
                label="AI adoption at Zapier"
                startFrame={90}
                color={COLORS.impact}
              />
              <AnimatedCounter
                value="800+"
                label="AI agents deployed"
                startFrame={110}
                color={COLORS.impact}
              />
            </div>
          </div>

          {/* Right: Two case studies */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 24,
            }}
          >
            {/* Zapier card */}
            <div
              style={{
                opacity: interpolate(frame, [80, 100], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateX(${interpolate(frame, [80, 105], [60, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}px)`,
                backgroundColor: COLORS.white,
                border: `1px solid ${COLORS.cardBorder}`,
                borderRadius: 16,
                padding: "24px 32px",
                boxShadow: `0 4px 24px ${COLORS.cardShadow}`,
              }}
            >
              <h4
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.secondary,
                  margin: "0 0 8px 0",
                }}
              >
                Zapier
              </h4>
              <p
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  color: COLORS.impact,
                  margin: 0,
                }}
              >
                89% org-wide AI adoption, 800+ agents
              </p>
            </div>

            {/* Anthropic Legal card */}
            <div
              style={{
                opacity: interpolate(frame, [110, 130], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateX(${interpolate(frame, [110, 135], [60, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}px)`,
                backgroundColor: COLORS.white,
                border: `1px solid ${COLORS.cardBorder}`,
                borderRadius: 16,
                padding: "24px 32px",
                boxShadow: `0 4px 24px ${COLORS.cardShadow}`,
              }}
            >
              <h4
                style={{
                  fontFamily: FONTS.heading,
                  fontSize: 24,
                  fontWeight: 700,
                  color: COLORS.secondary,
                  margin: "0 0 8px 0",
                }}
              >
                Anthropic Legal
              </h4>
              <p
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 18,
                  color: COLORS.impact,
                  margin: "0 0 4px 0",
                }}
              >
                Review: 2-3 days → 24 hours
              </p>
              <p
                style={{
                  fontFamily: FONTS.body,
                  fontSize: 16,
                  color: COLORS.muted,
                  margin: 0,
                }}
              >
                Lawyers building self-service tools with zero coding experience
              </p>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
