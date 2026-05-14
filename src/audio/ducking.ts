import { interpolate } from "remotion";

export type VoiceWindow = {
  start: number;
  end: number;
};

export const buildDuckingVolume = (
  windows: VoiceWindow[],
  baseVolume = 0.5,
  duckedVolume = 0.15,
  fade = 12
) => {
  return (frame: number) => {
    for (const w of windows) {
      if (frame > w.start - fade && frame < w.end + fade) {
        return interpolate(
          frame,
          [w.start - fade, w.start, w.end, w.end + fade],
          [baseVolume, duckedVolume, duckedVolume, baseVolume]
        );
      }
    }
    return baseVolume;
  };
};