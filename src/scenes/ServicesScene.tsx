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

const services = [
  { icon: "📈", title: "Inversión de Capital" },
  { icon: "🏢", title: "Gestión Inmobiliaria" },
  { icon: "📋", title: "Asesoría Patrimonial" },
  { icon: "💼", title: "Consultoría Financiera" },
];

export const ServicesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, fps * 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [0, fps * 0.4], [-30, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "white",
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
            background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: 60,
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
          }}
        >
          Nuestros Servicios
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
            width: "80%",
          }}
        >
          {services.map((service, index) => {
            const delay = fps * 0.3 + index * fps * 0.15;
            const cardScale = spring({
              frame: frame - delay,
              fps,
              config: { damping: 15, stiffness: 100 },
            });

            const cardOpacity = interpolate(frame, [delay, delay + fps * 0.3], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

            return (
              <div
                key={service.title}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: 32,
                  background: "#f8fafc",
                  borderRadius: 16,
                  opacity: cardOpacity,
                  transform: `scale(${cardScale})`,
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    fontSize: 28,
                  }}
                >
                  {service.icon}
                </div>
                <span
                  style={{
                    fontFamily,
                    fontSize: 24,
                    fontWeight: 600,
                    color: "#1e293b",
                  }}
                >
                  {service.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
