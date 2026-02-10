import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { SectionLabel } from "../components/SectionLabel";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

const ROLES = [
  { from: "Code Writer", to: "System Architect", icon: "📐" },
  { from: "Bug Fixer", to: "Agent Coordinator", icon: "🔗" },
  { from: "Reviewer", to: "Quality Evaluator", icon: "✓" },
  { from: "Implementer", to: "Strategic Planner", icon: "🎯" },
];

export const TrendDetailScene: React.FC = () => {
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
          title="Role Transformation"
          accentColor={COLORS.foundation}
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
          From Implementer to{" "}
          <span style={{ color: COLORS.primary }}>Orchestrator</span>
        </h2>

        <div style={{ display: "flex", gap: 60 }}>
          {/* Left: Role transformation */}
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {ROLES.map((role, index) => {
                const roleProgress = spring({
                  frame: frame - 30 - index * 14,
                  fps,
                  config: { damping: 200 },
                });

                return (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      opacity: roleProgress,
                      transform: `translateX(${(1 - roleProgress) * 40}px)`,
                      backgroundColor: COLORS.white,
                      borderRadius: 12,
                      padding: "16px 24px",
                      border: `1px solid ${COLORS.cardBorder}`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.body,
                        fontSize: 20,
                        color: COLORS.muted,
                        textDecoration: "line-through",
                        width: 140,
                      }}
                    >
                      {role.from}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 18,
                        color: COLORS.primary,
                      }}
                    >
                      →
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.heading,
                        fontSize: 22,
                        fontWeight: 600,
                        color: COLORS.secondary,
                      }}
                    >
                      {role.to}
                    </span>
                  </div>
                );
              })}
            </div>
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
              company="Augment Code"
              result="4-8 month project → 2 weeks"
              detail="Using Claude for contextual code understanding"
              startFrame={80}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
