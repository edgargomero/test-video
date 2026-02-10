import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { GradientBackground } from "../components/GradientBackground";
import { SectionLabel } from "../components/SectionLabel";
import { StaggeredList } from "../components/StaggeredList";
import { CaseStudyCard } from "../components/CaseStudyCard";
import { QuoteCallout } from "../components/QuoteCallout";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

export const TrendOversightScene: React.FC = () => {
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
          trendNumber={4}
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
          Human Oversight Scales{" "}
          <span style={{ color: COLORS.capability }}>Intelligently</span>
        </h2>

        <div style={{ display: "flex", gap: 60 }}>
          {/* Left: Key points + Quote */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            <StaggeredList
              items={[
                "Agents learn when to ask for help",
                "Agentic quality control becomes standard",
                "Review shifts from everything to what matters",
                "Collaboration paradox: 60% use, 0-20% delegation",
              ]}
              startFrame={30}
              accentColor={COLORS.capability}
              fontSize={24}
            />
            <div style={{ marginTop: 24 }}>
              <QuoteCallout
                quote="I'm primarily using AI in cases where I know what the answer should be or should look like."
                startFrame={120}
              />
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
              company="CRED"
              result="2x execution speed"
              detail="15M users, shifting developers to higher-value work"
              startFrame={80}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
