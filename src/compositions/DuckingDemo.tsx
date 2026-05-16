import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion";
import { buildDuckingVolume, VoiceWindow } from "../audio/ducking";

const VOICE_START = 105;
const VOICE_END = 215;
const FADE = 12;

const VOICE_WINDOWS: VoiceWindow[] = [{ start: VOICE_START, end: VOICE_END }];

const VolumeBar: React.FC<{
  volume: number;
  label: string;
  color: string;
  height: number;
  y: number;
}> = ({ volume, label, color, height, y }) => {
  const barWidth = 400;
  const filledWidth = barWidth * volume;

  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: y,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <div
        style={{
          fontSize: 24,
          fontWeight: "bold",
          color: "#ffffff",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            backgroundColor: color,
            borderRadius: 2,
          }}
        />
        {label}
      </div>
      <div
        style={{
          width: barWidth,
          height,
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          borderRadius: 4,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: filledWidth,
            height: "100%",
            backgroundColor: color,
            transition: "none",
          }}
        />
      </div>
      <div
        style={{
          fontSize: 20,
          color: "#94a3b8",
          fontFamily: "monospace",
        }}
      >
        Volume: {volume.toFixed(3)}
      </div>
    </div>
  );
};

const Timeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const timelineWidth = 1720;
  const timelineHeight = 60;
  const timelineLeft = 100;
  const timelineTop = 700;
  const pixelsPerFrame = timelineWidth / durationInFrames;

  const voiceX = timelineLeft + VOICE_START * pixelsPerFrame;
  const voiceWidth = (VOICE_END - VOICE_START) * pixelsPerFrame;
  const playheadX = timelineLeft + frame * pixelsPerFrame;

  const isDucking = frame >= VOICE_START - FADE && frame <= VOICE_END + FADE;

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: timelineLeft,
          top: timelineTop - 50,
          fontSize: 32,
          fontWeight: "bold",
          color: isDucking ? "#fbbf24" : "#ffffff",
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        {isDucking && (
          <div
            style={{
              width: 10,
              height: 10,
              backgroundColor: "#fbbf24",
              borderRadius: "50%",
            }}
          />
        )}
        {isDucking ? "DUCKING ACTIVE" : "NORMAL BGM"}
        {isDucking && (
          <span style={{ fontSize: 28, color: "#fbbf24" }}>
            (-12 dB)
          </span>
        )}
      </div>

      <div
        style={{
          position: "absolute",
          left: timelineLeft,
          top: timelineTop,
          width: timelineWidth,
          height: timelineHeight,
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: voiceX - timelineLeft,
            height: "100%",
            backgroundColor: "rgba(96, 165, 250, 0.3)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: voiceX - timelineLeft,
            top: 0,
            width: voiceWidth,
            height: "100%",
            backgroundColor: "rgba(251, 191, 36, 0.3)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: voiceX + voiceWidth - timelineLeft,
            top: 0,
            width: timelineWidth - (voiceX + voiceWidth - timelineLeft),
            height: "100%",
            backgroundColor: "rgba(96, 165, 250, 0.3)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: 4,
            background: `linear-gradient(to right, #60a5fa 0%, #60a5fa ${(VOICE_START / durationInFrames) * 100}%, #fbbf24 ${(VOICE_START / durationInFrames) * 100}%, #fbbf24 ${(VOICE_END / durationInFrames) * 100}%, #60a5fa ${(VOICE_END / durationInFrames) * 100}%, #60a5fa 100%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: playheadX - timelineLeft - 2,
            top: 0,
            width: 4,
            height: "100%",
            backgroundColor: "#ef4444",
            boxShadow: "0 0 10px rgba(239, 68, 68, 0.8)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: timelineLeft,
          top: timelineTop + timelineHeight + 12,
          fontSize: 20,
          color: "#94a3b8",
          display: "flex",
          gap: 40,
        }}
      >
        <div>Frame: {frame}</div>
        <div>Time: {(frame / 30).toFixed(2)}s</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: voiceX,
          top: timelineTop - 25,
          fontSize: 18,
          color: "#fbbf24",
          fontWeight: "bold",
          whiteSpace: "nowrap",
        }}
      >
        VOICE
      </div>
    </>
  );
};

export const DuckingDemo: React.FC = () => {
  const frame = useCurrentFrame();

  const bgmVolume = interpolate(
    frame,
    [VOICE_START - FADE, VOICE_START, VOICE_END, VOICE_END + FADE],
    [0.5, 0.15, 0.15, 0.5],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <Audio
        src={staticFile("audio/bgm.wav")}
        volume={(frame) => buildDuckingVolume(VOICE_WINDOWS)(frame)}
      />

      <Sequence from={VOICE_START} durationInFrames={VOICE_END - VOICE_START}>
        <Audio src={staticFile("audio/voiceover.wav")} volume={() => 1.0} />
      </Sequence>

      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: "bold",
            color: "#ffffff",
          }}
        >
          Audio Ducking Demo
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: 28,
            color: "#94a3b8",
          }}
        >
          BGM 自动降低，为配音让路
        </div>
      </div>

      <VolumeBar
        volume={bgmVolume}
        label="BGM Volume"
        color="#60a5fa"
        height={30}
        y={250}
      />

      <VolumeBar
        volume={interpolate(
          frame,
          [VOICE_START, VOICE_END],
          [0.0, 1.0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        )}
        label="Voiceover Volume"
        color="#fbbf24"
        height={30}
        y={400}
      />

      <Timeline />

      <div
        style={{
          position: "absolute",
          bottom: 30,
          right: 30,
          fontSize: 20,
          color: "#64748b",
          fontFamily: "monospace",
          textAlign: "right",
        }}
      >
        <div>Base Volume: 0.5</div>
        <div>Ducked Volume: 0.15 (-12 dB)</div>
        <div>Fade: 12 frames (0.4s)</div>
      </div>
    </AbsoluteFill>
  );
};