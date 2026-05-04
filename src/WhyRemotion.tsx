import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";

export const WhyRemotion: React.FC = () => {
  const frame = useCurrentFrame();
  const bulletPoints = [
    "✅ 用程式碼控制每一幀",
    "✅ React 生態系全部能用",
    "✅ AI 一句話生成動畫",
  ];

  const titleSlideIn = interpolate(
    frame,
    [0, 60],
    [100, 0],
    {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
      easing: Easing.out(Easing.ease),
    }
  );

  const titleFadeIn = interpolate(
    frame,
    [0, 60],
    [0, 1],
    {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
      easing: Easing.out(Easing.ease),
    }
  );

  const fadeOut = interpolate(
    frame,
    [210, 240],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.ease),
    }
  );

  return (
    <AbsoluteFill
      style={{ backgroundColor: "#0f172a", color: "#ffffff" }}
    >
      <AbsoluteFill style={{ opacity: fadeOut }}>
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "system-ui, -apple-system, sans-serif",
          }}
        >
          <h1
            style={{
              fontSize: 64,
              fontWeight: "bold",
              textAlign: "center",
              opacity: titleFadeIn,
              transform: `translateY(${titleSlideIn}px)`,
              marginBottom: 80,
            }}
          >
            為什麼要用 Remotion？
          </h1>

          {bulletPoints.map((point, index) => (
            <Sequence
              key={index}
              from={60 + index * 15}
            >
              <BulletPoint point={point} />
            </Sequence>
          ))}
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

interface BulletPointProps {
  point: string;
}

const BulletPoint: React.FC<BulletPointProps> = ({ point }) => {
  const frame = useCurrentFrame();

  const slideIn = interpolate(
    frame,
    [0, 15],
    [-300, 0],
    {
      extrapolateRight: "clamp",
      extrapolateLeft: "clamp",
      easing: Easing.out(Easing.ease),
    }
  );

  return (
    <div
      style={{
        fontSize: 32,
        marginTop: 20,
        transform: `translateX(${slideIn}px)`,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {point}
    </div>
  );
};
