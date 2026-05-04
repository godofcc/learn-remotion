import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene2Workflow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const arrowScale = spring({
    frame: frame - 10,
    fps,
    config: { stiffness: 120, damping: 12 },
  });

  const textOpacity = spring({
    frame: frame - 30,
    fps,
    config: { stiffness: 80, damping: 20 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1e293b" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "40%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          alignItems: "center",
          gap: "80px",
        }}
      >
        <span style={{ fontSize: 120 }}>💻</span>
        
        <span 
          style={{ 
            fontSize: 100,
            transform: `scale(${arrowScale})`,
            display: "inline-block"
          }}
        >
          →
        </span>
        
        <span style={{ fontSize: 120 }}>🎬</span>
      </div>
      
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "25%",
          transform: "translateX(-50%)",
          fontSize: 48,
          color: "white",
          opacity: textOpacity,
        }}
      >
        程式碼 → 影片
      </div>
    </AbsoluteFill>
  );
};
