import { interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

interface CaseStudyCardProps {
  company: string;
  result: string;
  detail: string;
  startFrame?: number;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({
  company,
  result,
  detail,
  startFrame = 60,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const slideX = interpolate(
    frame,
    [startFrame, startFrame + 25],
    [80, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${slideX}px)`,
        backgroundColor: COLORS.white,
        border: `1px solid ${COLORS.cardBorder}`,
        borderRadius: 16,
        padding: "32px 40px",
        boxShadow: `0 4px 24px ${COLORS.cardShadow}`,
        maxWidth: 600,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: COLORS.primary,
          }}
        />
        <span
          style={{
            fontFamily: FONTS.heading,
            fontSize: 18,
            fontWeight: 600,
            color: COLORS.muted,
            textTransform: "uppercase",
            letterSpacing: 2,
          }}
        >
          Case Study
        </span>
      </div>
      <h3
        style={{
          fontFamily: FONTS.heading,
          fontSize: 32,
          fontWeight: 700,
          color: COLORS.secondary,
          margin: "0 0 8px 0",
        }}
      >
        {company}
      </h3>
      <p
        style={{
          fontFamily: FONTS.mono,
          fontSize: 22,
          fontWeight: 500,
          color: COLORS.primary,
          margin: "0 0 12px 0",
        }}
      >
        {result}
      </p>
      <p
        style={{
          fontFamily: FONTS.body,
          fontSize: 20,
          fontWeight: 400,
          color: COLORS.muted,
          margin: 0,
          lineHeight: 1.4,
        }}
      >
        {detail}
      </p>
    </div>
  );
};
