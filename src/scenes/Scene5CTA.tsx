import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const Scene5CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    frame,
    fps,
    config: { stiffness: 80, damping: 15 },
  });

  const subtitleOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  const subtitleY = interpolate(frame, [20, 40], [30, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#facc15" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "40%",
          transform: `translate(-50%, -50%) scale(${titleScale})`,
          fontSize: 160,
          color: "black",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        開始做吧
      </div>
      
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "25%",
          transform: `translate(-50%, ${subtitleY}px)`,
          fontSize: 48,
          color: "black",
          fontFamily: "'Fira Code', 'Courier New', monospace",
          opacity: subtitleOpacity,
        }}
      >
        npx create-video@latest
      </div>
    </AbsoluteFill>
  );
};
