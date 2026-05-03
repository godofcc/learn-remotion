import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const MainTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 淡入动画 (0-30帧)
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 缩放动画 (从1.2倍缩放到1.0)
  const scaleSpring = spring({
    frame,
    fps,
    config: {
      stiffness: 150,
      damping: 12,
      mass: 1,
    },
  });

  // 将spring的0→1映射到1.2→1.0
  const scale = 1.2 - scaleSpring * 0.2;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <div
        style={{
          fontFamily: "sans-serif",
          fontSize: 80,
          fontWeight: "bold",
          color: "#1E40AF",
          transform: `scale(${scale})`,
        }}
      >
        西安
      </div>
    </AbsoluteFill>
  );
};
