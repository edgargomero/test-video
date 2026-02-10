import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

const { fontFamily: serifFont } = loadFont("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

const { fontFamily: sansFont } = loadMontserrat("normal", {
  weights: ["300"],
  subsets: ["latin"],
});

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo animation
  const logoOpacity = interpolate(frame, [0, fps * 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  const logoScale = interpolate(frame, [0, fps * 0.5], [0.8, 1], {
    extrapolateRight: "clamp",
  });

  // Tagline animation
  const taglineOpacity = interpolate(frame, [fps * 0.6, fps * 1.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineY = interpolate(frame, [fps * 0.6, fps * 1.2], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Decorative line
  const lineWidth = interpolate(frame, [fps * 0.3, fps * 0.8], [0, 200], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Particles background effect */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
        }}
      >
        {[...Array(20)].map((_, i) => {
          const particleOpacity = interpolate(
            frame,
            [i * 3, i * 3 + fps * 2],
            [0, 0.3],
            { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
          );
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                width: 4 + (i % 4) * 2,
                height: 4 + (i % 4) * 2,
                borderRadius: "50%",
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                left: `${(i * 5) % 100}%`,
                top: `${(i * 7) % 100}%`,
                opacity: particleOpacity,
              }}
            />
          );
        })}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
        }}
      >
        <h1
          style={{
            fontFamily: serifFont,
            fontSize: 90,
            fontWeight: 700,
            color: "white",
            margin: 0,
            letterSpacing: 8,
          }}
        >
          AEQUITAS
        </h1>
        <span
          style={{
            fontFamily: sansFont,
            fontSize: 32,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.9)",
            letterSpacing: 12,
            marginTop: 8,
          }}
        >
          CAPITAL
        </span>

        {/* Decorative line */}
        <div
          style={{
            width: lineWidth,
            height: 2,
            backgroundColor: "rgba(255, 255, 255, 0.6)",
            marginTop: 40,
            marginBottom: 40,
          }}
        />

        <p
          style={{
            fontFamily: sansFont,
            fontSize: 28,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.9)",
            margin: 0,
            opacity: taglineOpacity,
            transform: `translateY(${taglineY}px)`,
          }}
        >
          Inversi&oacute;n y Administraci&oacute;n de Patrimonio
        </p>
      </div>
    </AbsoluteFill>
  );
};
