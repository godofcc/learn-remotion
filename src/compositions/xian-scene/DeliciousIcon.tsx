import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const DeliciousIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 动画开始帧 (30-70帧)
  const animFrame = Math.max(0, frame - 30);

  // 从左侧弹入动画 (translateX: -300px -> 0)
  const translateX = spring({
    frame: animFrame,
    fps,
    config: {
      stiffness: 150,
      damping: 12,
    },
  });

  // 图标本身位置 (300px -> 0)
  const finalTranslateX = 300 - translateX * 300;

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
          transform: `translateX(calc(-50% + ${finalTranslateX}px))`,
          opacity,
        }}
      >
        {/* 圆形背景 */}
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            backgroundColor: "#F97316",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            margin: "0 auto",
          }}
        >
          {/* 面条图标SVG */}
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <path
              d="M20 60 Q30 40, 40 60 T60 60"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M20 50 Q30 30, 40 50 T60 50"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M20 40 Q30 20, 40 40 T60 40"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="35" cy="30" r="3" fill="white" />
            <circle cx="45" cy="25" r="2" fill="white" />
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
          好吃
        </div>
      </div>
    </AbsoluteFill>
  );
};
