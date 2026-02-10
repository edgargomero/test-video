import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../constants/fonts";
import { COLORS } from "../constants/colors";

interface StaggeredListProps {
  items: string[];
  startFrame?: number;
  staggerDelay?: number;
  accentColor?: string;
  fontSize?: number;
}

export const StaggeredList: React.FC<StaggeredListProps> = ({
  items,
  startFrame = 30,
  staggerDelay = 12,
  accentColor = COLORS.primary,
  fontSize = 28,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {items.map((item, index) => {
        const itemFrame = frame - startFrame - index * staggerDelay;
        const progress = spring({
          frame: itemFrame,
          fps,
          config: { damping: 200 },
        });

        return (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 16,
              opacity: progress,
              transform: `translateX(${(1 - progress) * 40}px)`,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: accentColor,
                marginTop: 10,
                flexShrink: 0,
              }}
            />
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize,
                fontWeight: 400,
                color: COLORS.text,
                lineHeight: 1.5,
              }}
            >
              {item}
            </span>
          </div>
        );
      })}
    </div>
  );
};
