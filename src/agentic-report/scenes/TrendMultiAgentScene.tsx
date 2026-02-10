import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { SectionLabel } from "../components/SectionLabel";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

const AGENTS = [
  { label: "Planner", color: "#3B82F6" },
  { label: "Coder", color: "#10B981" },
  { label: "Tester", color: "#F59E0B" },
  { label: "Reviewer", color: "#8B5CF6" },
];

export const TrendMultiAgentScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingOpacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Orchestrator appears first
  const orchProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 200 },
  });

  return (
    <AbsoluteFill>
      <GradientBackground />
      <AbsoluteFill style={{ padding: "80px 120px" }}>
        <SectionLabel
          trendNumber={2}
          title="Capability"
          accentColor={COLORS.capability}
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
          Single Agents →{" "}
          <span style={{ color: COLORS.capability }}>Coordinated Teams</span>
        </h2>

        <div style={{ display: "flex", gap: 60 }}>
          {/* Left: Multi-agent diagram */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Orchestrator node */}
            <div
              style={{
                opacity: orchProgress,
                transform: `scale(${orchProgress})`,
                backgroundColor: COLORS.secondary,
                borderRadius: 16,
                padding: "16px 32px",
                marginBottom: 40,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.background,
                }}
              >
                Orchestrator
              </span>
            </div>

            {/* Connection lines + agent nodes */}
            <div style={{ display: "flex", gap: 24, position: "relative" }}>
              {AGENTS.map((agent, index) => {
                const agentProgress = spring({
                  frame: frame - 50 - index * 12,
                  fps,
                  config: { damping: 200 },
                });

                return (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                      opacity: agentProgress,
                      transform: `translateY(${(1 - agentProgress) * 30}px)`,
                    }}
                  >
                    {/* Connection line */}
                    <div
                      style={{
                        width: 2,
                        height: 30,
                        backgroundColor: agent.color,
                        opacity: 0.5,
                      }}
                    />
                    <div
                      style={{
                        backgroundColor: COLORS.white,
                        border: `2px solid ${agent.color}`,
                        borderRadius: 12,
                        padding: "14px 20px",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: "50%",
                          backgroundColor: agent.color,
                          margin: "0 auto 8px",
                        }}
                      />
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 16,
                          fontWeight: 500,
                          color: COLORS.text,
                        }}
                      >
                        {agent.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Parallel label */}
            <div
              style={{
                marginTop: 24,
                opacity: interpolate(frame, [100, 120], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  color: COLORS.muted,
                  letterSpacing: 2,
                }}
              >
                PARALLEL REASONING
              </span>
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
              company="Fountain"
              result="50% faster screening, 2x conversions"
              detail="Fulfillment center staffing: weeks → <72 hours"
              startFrame={90}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
