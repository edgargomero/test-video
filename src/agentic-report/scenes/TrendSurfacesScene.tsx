import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { SectionLabel } from "../components/SectionLabel";
import { StaggeredList } from "../components/StaggeredList";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

const USER_TYPES = [
  { label: "Engineers", radius: 0 },
  { label: "Cybersecurity", radius: 1 },
  { label: "Operations", radius: 1 },
  { label: "Design", radius: 2 },
  { label: "Data Science", radius: 2 },
  { label: "Legal", radius: 2 },
];

export const TrendSurfacesScene: React.FC = () => {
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
          trendNumber={5}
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
          Expanding to New{" "}
          <span style={{ color: COLORS.capability }}>Surfaces & Users</span>
        </h2>

        <div style={{ display: "flex", gap: 60 }}>
          {/* Left: Expanding circles visualization */}
          <div
            style={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
              minHeight: 380,
            }}
          >
            {/* Concentric circles */}
            {[200, 320, 440].map((size, ringIndex) => {
              const ringProgress = spring({
                frame: frame - 30 - ringIndex * 20,
                fps,
                config: { damping: 200 },
              });

              return (
                <div
                  key={ringIndex}
                  style={{
                    position: "absolute",
                    width: size * ringProgress,
                    height: size * ringProgress,
                    borderRadius: "50%",
                    border: `2px solid ${
                      ringIndex === 0
                        ? COLORS.capability
                        : `rgba(59, 130, 246, ${0.3 - ringIndex * 0.1})`
                    }`,
                    backgroundColor:
                      ringIndex === 0
                        ? "rgba(59, 130, 246, 0.08)"
                        : "transparent",
                  }}
                />
              );
            })}

            {/* User type labels */}
            {USER_TYPES.map((user, index) => {
              const userProgress = spring({
                frame: frame - 50 - index * 10,
                fps,
                config: { damping: 200 },
              });

              const angles = [0, -60, 60, -120, 120, 180];
              const angle = (angles[index] * Math.PI) / 180;
              const dist = user.radius === 0 ? 0 : 80 + user.radius * 70;
              const x = Math.cos(angle) * dist;
              const y = Math.sin(angle) * dist;

              return (
                <div
                  key={index}
                  style={{
                    position: "absolute",
                    transform: `translate(${x}px, ${y}px)`,
                    opacity: userProgress,
                  }}
                >
                  <div
                    style={{
                      backgroundColor: COLORS.white,
                      border: `1px solid ${COLORS.cardBorder}`,
                      borderRadius: 8,
                      padding: "8px 16px",
                      boxShadow: `0 2px 8px ${COLORS.cardShadow}`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 14,
                        fontWeight: 500,
                        color:
                          user.radius === 0
                            ? COLORS.capability
                            : COLORS.text,
                      }}
                    >
                      {user.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Key points + case study */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 32,
            }}
          >
            <StaggeredList
              items={[
                "Legacy languages: COBOL, Fortran, domain-specific",
                "New users: cybersecurity, ops, design, data science",
                "Everyone becomes more full-stack",
                "Coding barrier becomes permeable",
              ]}
              startFrame={40}
              accentColor={COLORS.capability}
              fontSize={22}
            />
            <CaseStudyCard
              company="Legora"
              result="Agentic workflows for legal technology"
              detail="Lawyers creating automations without engineering expertise"
              startFrame={120}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
