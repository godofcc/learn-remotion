import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";

const GRID_COLORS = [
  "#ef4444", "#f97316", "#eab308",
  "#22c55e", "#06b6d4", "#3b82f6",
  "#8b5cf6", "#ec4899", "#f43f5e"
];

const GridBox: React.FC<{ 
  color: string; 
  index: number; 
}> = ({ color, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const delayedFrame = frame - index * 3;
  const scale = spring({
    frame: Math.max(0, delayedFrame),
    fps,
    config: { stiffness: 100, damping: 12 },
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: color,
        borderRadius: 16,
        transform: `scale(${scale})`,
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      }}
    />
  );
};

export const Scene4Showcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1e40af" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows: "repeat(3, 1fr)",
          gap: "24px",
          padding: "120px",
          width: "100%",
          height: "100%",
        }}
      >
        {GRID_COLORS.map((color, index) => (
          <GridBox key={index} color={color} index={index} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
