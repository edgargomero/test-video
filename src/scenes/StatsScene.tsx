import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";

const { fontFamily } = loadFont("normal", {
  weights: ["300", "700"],
  subsets: ["latin"],
});

const stats = [
  { value: "10+", label: "Años de Experiencia" },
  { value: "100%", label: "Confidencialidad" },
  { value: "24/7", label: "Atención Personalizada" },
];

export const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
  const titleOpacity = interpolate(frame, [0, fps * 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [0, fps * 0.4], [-30, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "#f8fafc",
        justifyContent: "center",
        alignItems: "center",
        padding: 60,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
        }}
      >
        <h2
          style={{
            fontFamily,
            fontSize: 48,
            fontWeight: 700,
            background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 80,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          Nuestros Números
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 100,
            width: "100%",
          }}
        >
          {stats.map((stat, index) => {
            const delay = fps * 0.3 + index * fps * 0.2;
            const statScale = spring({
              frame: frame - delay,
              fps,
              config: { damping: 12, stiffness: 100 },
            });

            const statOpacity = interpolate(frame, [delay, delay + fps * 0.3], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={stat.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  opacity: statOpacity,
                  transform: `scale(${statScale})`,
                }}
              >
                <span
                  style={{
                    fontFamily,
                    fontSize: 72,
                    fontWeight: 700,
                    background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontFamily,
                    fontSize: 20,
                    fontWeight: 300,
                    color: "#64748b",
                    marginTop: 12,
                  }}
                >
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
