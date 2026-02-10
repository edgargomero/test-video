import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { SectionLabel } from "../components/SectionLabel";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

const MULTIPLIERS = [
  { label: "Agent\nCapabilities", icon: "⚡" },
  { label: "Orchestration\nImprovements", icon: "🔄" },
  { label: "Human\nExperience", icon: "🧠" },
];

export const TrendProductivityScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GradientBackground />
      <AbsoluteFill style={{ padding: "80px 100px" }}>
        <SectionLabel
          trendNumber={6}
          title="Impact"
          accentColor={COLORS.impact}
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
          Productivity Gains Reshape{" "}
          <span style={{ color: COLORS.impact }}>Economics</span>
        </h2>

        {/* 3 Multipliers */}
        <div
          style={{
            display: "flex",
            gap: 24,
            marginBottom: 40,
            justifyContent: "center",
          }}
        >
          {MULTIPLIERS.map((mult, index) => {
            const multProgress = spring({
              frame: frame - 30 - index * 12,
              fps,
              config: { damping: 200 },
            });

            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  opacity: multProgress,
                  transform: `translateY(${(1 - multProgress) * 20}px)`,
                  backgroundColor: COLORS.white,
                  borderRadius: 12,
                  padding: "16px 24px",
                  border: `1px solid ${COLORS.cardBorder}`,
                  flex: 1,
                }}
              >
                <span style={{ fontSize: 28 }}>{mult.icon}</span>
                <span
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 18,
                    fontWeight: 500,
                    color: COLORS.text,
                    whiteSpace: "pre-line",
                    lineHeight: 1.3,
                  }}
                >
                  {mult.label}
                </span>
                {index < MULTIPLIERS.length - 1 && (
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 24,
                      color: COLORS.impact,
                      position: "absolute",
                      right: -16,
                    }}
                  >
                    ×
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: 48 }}>
          {/* Left: 4 stat counters */}
          <div
            style={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 32,
            }}
          >
            <AnimatedCounter
              value="27%"
              label="new tasks enabled by AI"
              startFrame={70}
              color={COLORS.impact}
            />
            <AnimatedCounter
              value="13,000+"
              label="custom AI solutions at TELUS"
              startFrame={90}
              color={COLORS.impact}
            />
            <AnimatedCounter
              value="500,000+"
              label="hours saved at TELUS"
              startFrame={110}
              color={COLORS.impact}
            />
            <AnimatedCounter
              value="40 min"
              label="saved per AI interaction"
              startFrame={130}
              color={COLORS.impact}
            />
          </div>

          {/* Right: Case Study */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <CaseStudyCard
              company="TELUS"
              result="13,000+ AI solutions, 500K+ hours saved"
              detail="30% faster engineering code shipping"
              startFrame={100}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
