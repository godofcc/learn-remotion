import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";

const Slogan: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontFamily: '"Noto Sans TC", sans-serif',
        fontWeight: "normal",
        fontSize: 36,
        color: "#94a3b8",
        letterSpacing: "0.1em",
        opacity,
      }}
    >
      测试223344
    </div>
  );
};

const ChannelName: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const translateY = spring({
    frame,
    fps,
    config: {
      stiffness: 100,
      damping: 15,
    },
  });

  const opacity = interpolate(translateY, [0, 0.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontFamily: '"Noto Sans TC", sans-serif',
        fontWeight: "bold",
        fontSize: 80,
        color: "#ffffff",
        transform: `translateY(${40 - translateY * 40}px)`,
        opacity,
      }}
    >
      Debug 土撥鼠
    </div>
  );
};

const AnimatedLogo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: {
      stiffness: 120,
      damping: 10,
    },
  });

  const opacity = interpolate(frame, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const breatheFrame = Math.max(0, frame - 66);
  const breatheScale = 1 + Math.sin(breatheFrame * 0.1) * 0.03;
  const finalScale = frame < 21 ? scale : breatheScale;

  return (
    <Img
      src={staticFile("base/logo.svg")}
      style={{
        width: 320,
        height: 320,
        transform: `scale(${finalScale})`,
        opacity,
      }}
    />
  );
};

export const YouTubeIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: {
      damping: 20,
      stiffness: 80,
    },
  });

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitTranslateY = interpolate(
    frame,
    [120, 150],
    [0, -200],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    }
  );

  const exitOpacity = interpolate(
    frame,
    [120, 150],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
      }}
    >
      <AbsoluteFill
        style={{
          transform: `translateY(${exitTranslateY}px)`,
          opacity: exitOpacity,
        }}
      >
      <AbsoluteFill>
        <div
          style={{
            width: 800,
            height: 800,
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${scale})`,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)",
            filter: "blur(100px)",
            opacity,
          }}
        />
      </AbsoluteFill>
      <Sequence from={24}>
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
            }}
          >
            <AnimatedLogo />
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={60} durationInFrames={45}>
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, calc(-50% + 200px))",
            }}
          >
            <ChannelName />
          </div>
        </AbsoluteFill>
      </Sequence>
      <Sequence from={75} durationInFrames={45}>
        <AbsoluteFill>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, calc(-50% + 310px))",
            }}
          >
            <Slogan />
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
    </AbsoluteFill>
  );
};
