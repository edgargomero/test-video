import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadSerif } from "@remotion/google-fonts/PlayfairDisplay";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

const { fontFamily: serifFont } = loadSerif("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

const values = [
  { title: "Confianza", description: "Relaciones basadas en transparencia y ética profesional" },
  { title: "Excelencia", description: "Compromiso con los más altos estándares de calidad" },
  { title: "Seguridad", description: "Protección integral de activos y confidencialidad" },
];

export const ValuesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, fps * 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)",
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
            fontFamily: serifFont,
            fontSize: 52,
            fontWeight: 700,
            color: "white",
            marginBottom: 60,
            opacity: titleOpacity,
          }}
        >
          Nuestros Valores
        </h2>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            width: "70%",
          }}
        >
          {values.map((value, index) => {
            const delay = fps * 0.3 + index * fps * 0.25;
            const valueX = spring({
              frame: frame - delay,
              fps,
              config: { damping: 20, stiffness: 100 },
            });

            const slideX = interpolate(valueX, [0, 1], [-100, 0]);

            const valueOpacity = interpolate(frame, [delay, delay + fps * 0.3], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={value.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: 32,
                  background: "rgba(255, 255, 255, 0.1)",
                  borderRadius: 16,
                  backdropFilter: "blur(10px)",
                  opacity: valueOpacity,
                  transform: `translateX(${slideX}px)`,
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "rgba(255, 255, 255, 0.2)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 26,
                      fontWeight: 600,
                      color: "white",
                    }}
                  >
                    {value.title}
                  </span>
                  <span
                    style={{
                      fontFamily,
                      fontSize: 18,
                      fontWeight: 400,
                      color: "rgba(255, 255, 255, 0.85)",
                    }}
                  >
                    {value.description}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
