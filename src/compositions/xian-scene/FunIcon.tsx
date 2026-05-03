import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const FunIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 动画开始帧 (70-110帧)
  const animFrame = Math.max(0, frame - 70);

  // 从上方弹入动画 (translateY: -200px -> 0)
  const translateY = spring({
    frame: animFrame,
    fps,
    config: {
      stiffness: 150,
      damping: 12,
    },
  });

  const finalTranslateY = 200 - translateY * 200;

  // 淡入动画
  const opacity = interpolate(animFrame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 文字标签淡入 (延迟5帧)
  const labelOpacity = interpolate(animFrame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "65%",
          transform: `translate(calc(-50%), calc(-50% + ${finalTranslateY}px))`,
          opacity,
        }}
      >
        {/* 圆形背景 */}
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            backgroundColor: "#3B82F6",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            margin: "0 auto",
          }}
        >
          {/* 古城图标SVG */}
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            {/* 城墙 */}
            <rect x="15" y="40" width="50" height="30" stroke="white" strokeWidth="3" fill="none" />
            <rect x="20" y="45" width="12" height="20" stroke="white" strokeWidth="2" fill="none" />
            <rect x="48" y="45" width="12" height="20" stroke="white" strokeWidth="2" fill="none" />
            {/* 城楼顶 */}
            <path
              d="M12 40 L20 25 L60 25 L68 40"
              stroke="white"
              strokeWidth="3"
              fill="none"
            />
            <line x1="20" y1="25" x2="20" y2="15" stroke="white" strokeWidth="2" />
            <line x1="60" y1="25" x2="60" y2="15" stroke="white" strokeWidth="2" />
            {/* 城门 */}
            <rect x="35" y="55" width="10" height="15" stroke="white" strokeWidth="2" fill="none" />
          </svg>
        </div>
        {/* 文字标签 */}
        <div
          style={{
            textAlign: "center",
            marginTop: 16,
            fontSize: 32,
            fontWeight: "normal",
            color: "#1E40AF",
            opacity: labelOpacity,
          }}
        >
          好玩
        </div>
      </div>
    </AbsoluteFill>
  );
};
