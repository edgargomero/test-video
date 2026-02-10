import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { loadFont } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

const { fontFamily: serifFont } = loadFont("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

const { fontFamily: sansFont } = loadMontserrat("normal", {
  weights: ["300", "500"],
  subsets: ["latin"],
});

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const contentScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  const ctaOpacity = interpolate(frame, [fps * 0.5, fps * 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaY = interpolate(frame, [fps * 0.5, fps * 1], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pulsating button effect
  const pulseScale = interpolate(
    frame % (fps * 0.8),
    [0, fps * 0.4, fps * 0.8],
    [1, 1.05, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: "50%",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          top: -100,
          right: -100,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          bottom: -80,
          left: -80,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${contentScale})`,
        }}
      >
        <h1
          style={{
            fontFamily: serifFont,
            fontSize: 72,
            fontWeight: 700,
            color: "white",
            margin: 0,
            letterSpacing: 6,
          }}
        >
          AEQUITAS
        </h1>
        <span
          style={{
            fontFamily: sansFont,
            fontSize: 24,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.9)",
            letterSpacing: 10,
            marginTop: 4,
          }}
        >
          CAPITAL
        </span>

        <div
          style={{
            width: 150,
            height: 2,
            backgroundColor: "rgba(255, 255, 255, 0.5)",
            marginTop: 40,
            marginBottom: 40,
          }}
        />

        <p
          style={{
            fontFamily: sansFont,
            fontSize: 24,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.9)",
            marginBottom: 50,
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px)`,
          }}
        >
          Santiago de Chile
        </p>

        <div
          style={{
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px) scale(${pulseScale})`,
          }}
        >
          <div
            style={{
              padding: "20px 50px",
              background: "white",
              borderRadius: 12,
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
            }}
          >
            <span
              style={{
                fontFamily: sansFont,
                fontSize: 22,
                fontWeight: 500,
                color: "#1e3a8a",
              }}
            >
              Solicita tu Asesor&iacute;a
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
