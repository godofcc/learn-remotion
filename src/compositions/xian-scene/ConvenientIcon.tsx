import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const ConvenientIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 动画开始帧 (110-150帧)
  const animFrame = Math.max(0, frame - 110);

  // 从右侧弹入动画 (translateX: 300px -> 0)
  const translateX = spring({
    frame: animFrame,
    fps,
    config: {
      stiffness: 150,
      damping: 12,
    },
  });

  const finalTranslateX = translateX * 300 - 300;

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
            backgroundColor: "#10B981",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            margin: "0 auto",
          }}
        >
          {/* 地铁图标SVG */}
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            {/* 地铁车身 */}
            <rect x="15" y="30" width="50" height="35" rx="5" stroke="white" strokeWidth="3" fill="none" />
            {/* 车窗 */}
            <rect x="20" y="35" width="15" height="12" stroke="white" strokeWidth="2" fill="none" />
            <rect x="45" y="35" width="15" height="12" stroke="white" strokeWidth="2" fill="none" />
            {/* 车门 */}
            <rect x="32" y="50" width="16" height="15" stroke="white" strokeWidth="2" fill="none" />
            {/* 车轮 */}
            <circle cx="25" cy="68" r="5" stroke="white" strokeWidth="2" fill="none" />
            <circle cx="55" cy="68" r="5" stroke="white" strokeWidth="2" fill="none" />
            {/* 地铁标志M */}
            <text x="40" y="28" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
              M
            </text>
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
          方便
        </div>
      </div>
    </AbsoluteFill>
  );
};
