import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const Scene1Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textScale = spring({
    frame,
    fps,
    config: { stiffness: 100, damping: 10 },
  });

  const glowScale = interpolate(frame, [0, 180], [1, 2], {
    extrapolateRight: "clamp",
  });

  const glowOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%)",
          filter: "blur(100px)",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${glowScale})`,
          opacity: glowOpacity,
        }}
      />
      
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${textScale})`,
          fontSize: 100,
          color: "white",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        Remotion 是什麼？
      </div>
    </AbsoluteFill>
  );
};
