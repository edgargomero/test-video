import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

const CATEGORIES = [
  {
    label: "Foundation Trends",
    description: "The Tectonic Shift",
    color: COLORS.foundation,
    trends: ["1. SDLC Changes Dramatically"],
  },
  {
    label: "Capability Trends",
    description: "What Agents Can Do",
    color: COLORS.capability,
    trends: [
      "2. Coordinated Agent Teams",
      "3. Long-Running Agents",
      "4. Intelligent Oversight",
      "5. New Surfaces & Users",
    ],
  },
  {
    label: "Impact Trends",
    description: "What Changes in 2026",
    color: COLORS.impact,
    trends: [
      "6. Productivity Economics",
      "7. Non-Technical Expansion",
      "8. Security Defense & Offense",
    ],
  },
];

export const ContentsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headingOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GradientBackground />
      <AbsoluteFill
        style={{
          padding: "80px 120px",
          justifyContent: "center",
        }}
      >
        <h2
          style={{
            fontFamily: FONTS.heading,
            fontSize: 52,
            fontWeight: 700,
            color: COLORS.secondary,
            margin: "0 0 60px 0",
            opacity: headingOpacity,
          }}
        >
          Contents
        </h2>

        <div style={{ display: "flex", gap: 48 }}>
          {CATEGORIES.map((cat, catIndex) => {
            const catProgress = spring({
              frame: frame - 20 - catIndex * 18,
              fps,
              config: { damping: 200 },
            });

            return (
              <div
                key={catIndex}
                style={{
                  flex: 1,
                  opacity: catProgress,
                  transform: `translateY(${(1 - catProgress) * 40}px)`,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 4,
                    backgroundColor: cat.color,
                    borderRadius: 2,
                    marginBottom: 16,
                  }}
                />
                <h3
                  style={{
                    fontFamily: FONTS.heading,
                    fontSize: 28,
                    fontWeight: 700,
                    color: COLORS.secondary,
                    margin: "0 0 4px 0",
                  }}
                >
                  {cat.label}
                </h3>
                <p
                  style={{
                    fontFamily: FONTS.body,
                    fontSize: 18,
                    fontWeight: 400,
                    color: COLORS.muted,
                    margin: "0 0 24px 0",
                  }}
                >
                  {cat.description}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {cat.trends.map((trend, tIndex) => {
                    const trendProgress = spring({
                      frame: frame - 40 - catIndex * 18 - tIndex * 10,
                      fps,
                      config: { damping: 200 },
                    });
                    return (
                      <span
                        key={tIndex}
                        style={{
                          fontFamily: FONTS.body,
                          fontSize: 20,
                          fontWeight: 500,
                          color: COLORS.text,
                          opacity: trendProgress,
                          transform: `translateX(${(1 - trendProgress) * 20}px)`,
                        }}
                      >
                        {trend}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
