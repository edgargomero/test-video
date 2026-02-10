import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { QuoteCallout } from "../components/QuoteCallout";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

const PRIORITIES = [
  {
    number: "01",
    title: "Master multi-agent coordination",
    color: COLORS.capability,
  },
  {
    number: "02",
    title: "Scale human-agent oversight via AI-automated review",
    color: COLORS.impact,
  },
  {
    number: "03",
    title: "Extend agentic coding beyond engineering",
    color: COLORS.primary,
  },
  {
    number: "04",
    title: "Embed security architecture from day one",
    color: COLORS.priorities,
  },
];

export const PrioritiesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
      <AbsoluteFill style={{ padding: "80px 120px" }}>
        <h2
          style={{
            fontFamily: FONTS.heading,
            fontSize: 52,
            fontWeight: 700,
            color: COLORS.secondary,
            margin: "0 0 48px 0",
            opacity: headingOpacity,
            transform: `translateY(${headingY}px)`,
          }}
        >
          Four Priorities for{" "}
          <span
            style={{
              background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.priorities})`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            2026
          </span>
        </h2>

        {/* Priority cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            marginBottom: 40,
          }}
        >
          {PRIORITIES.map((priority, index) => {
            const cardProgress = spring({
              frame: frame - 25 - index * 14,
              fps,
              config: { damping: 200 },
            });

            return (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 20,
                  backgroundColor: COLORS.white,
                  borderRadius: 16,
                  padding: "28px 32px",
                  border: `1px solid ${COLORS.cardBorder}`,
                  borderLeft: `4px solid ${priority.color}`,
                  boxShadow: `0 4px 24px ${COLORS.cardShadow}`,
                  opacity: cardProgress,
                  transform: `translateY(${(1 - cardProgress) * 30}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 36,
                    fontWeight: 700,
                    color: priority.color,
                    lineHeight: 1,
                    flexShrink: 0,
                  }}
                >
                  {priority.number}
                </span>
                <span
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 24,
                    fontWeight: 600,
                    color: COLORS.secondary,
                    lineHeight: 1.3,
                  }}
                >
                  {priority.title}
                </span>
              </div>
            );
          })}
        </div>

        {/* Final quote */}
        <QuoteCallout
          quote="The goal isn't to remove humans from the loop — it's to make human expertise count where it matters most."
          startFrame={120}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
