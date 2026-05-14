import {
  AbsoluteFill,
  Audio,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
} from "remotion";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";

interface BarProps {
  amplitude: number;
}

const Bar: React.FC<BarProps> = ({ amplitude }) => {
  const maxHeight = 420;
  const height = Math.max(8, amplitude * maxHeight);

  return (
    <div
      style={{
        width: 16,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      <div
        style={{
          width: 16,
          height,
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          borderRadius: 4,
          boxShadow: "0 0 12px rgba(255, 255, 255, 0.4)",
        }}
      />
      <div
        style={{
          width: 16,
          height: height * 0.6,
          backgroundColor: "rgba(255, 255, 255, 0.4)",
          borderRadius: 4,
        }}
      />
    </div>
  );
};

const BlurredCover: React.FC = () => (
  <AbsoluteFill>
    <div
      style={{
        width: "100%",
        height: "100%",
        background:
          "linear-gradient(135deg, #7c3aed, #3b82f6, #06b6d4, #10b981)",
        filter: "blur(60px) saturate(1.3)",
        transform: "scale(1.15)",
      }}
    />
    <AbsoluteFill style={{ backgroundColor: "rgba(10, 10, 15, 0.7)" }} />
  </AbsoluteFill>
);

const Waveform: React.FC = () => {
  const audioData = useAudioData(staticFile("podcast/demo-audio.wav"));
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!audioData) return null;

  const samples = visualizeAudio({
    audioData,
    frame,
    fps,
    numberOfSamples: 64,
  });

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: 0,
        right: 0,
        transform: "translateY(-50%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 6,
      }}
    >
      {samples.map((amplitude, i) => (
        <Bar key={i} amplitude={amplitude} />
      ))}
    </div>
  );
};

const EpisodeInfo: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 80,
      left: 100,
      display: "flex",
      flexDirection: "column",
      gap: 8,
    }}
  >
    <div
      style={{
        fontSize: 32,
        fontWeight: "bold",
        color: "#60a5fa",
        letterSpacing: "0.1em",
      }}
    >
      EP 1
    </div>
    <div
      style={{
        fontSize: 48,
        fontWeight: "bold",
        color: "#ffffff",
        letterSpacing: "0.05em",
      }}
    >
      Remotion 入門系列
    </div>
    <div
      style={{
        fontSize: 36,
        color: "#94a3b8",
        letterSpacing: "0.03em",
      }}
    >
      音波視覺化教學
    </div>
  </div>
);

export const PodcastWaveform: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0f" }}>
      <Audio src={staticFile("podcast/demo-audio.wav")} />
      <BlurredCover />
      <Waveform />
      <EpisodeInfo />
    </AbsoluteFill>
  );
};