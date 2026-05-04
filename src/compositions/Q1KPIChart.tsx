import {
  AbsoluteFill,
  spring,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MONTHLY } from "../data/q1-2026";

interface MonthlyData {
  month: string;
  value: number;
}

interface ProcessedData {
  label: string;
  displayValue: number;
  displayString: string;
  percentage: number;
  color: string;
  highlightColor: string;
}

const BAR_COLORS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6"];
const BAR_COLORS_HIGHLIGHT = ["#dc2626", "#ea580c", "#ca8a04", "#16a34a", "#0891b2", "#2563eb"];

const processMonthlyData = (): ProcessedData[] => {
  const processed = MONTHLY.map((data) => ({
    label: data.month,
    displayValue: data.value,
    displayString: data.value.toFixed(2),
  }));

  const maxValue = Math.max(...processed.map((data) => data.displayValue));

  return processed.map((data, i) => ({
    ...data,
    percentage: (data.displayValue / maxValue) * 100,
    color: BAR_COLORS[i % BAR_COLORS.length],
    highlightColor: BAR_COLORS_HIGHLIGHT[i % BAR_COLORS_HIGHLIGHT.length],
  }));
};

const Bar: React.FC<{
  data: ProcessedData;
  isHighlighted: boolean;
  animationProgress: number;
  heightProgress: number;
  index: number;
}> = ({ data, isHighlighted, animationProgress, heightProgress, index }) => {
  const maxBarHeight = 350;
  const minBarHeight = 80;
  const targetHeight = (data.percentage / 100) * (maxBarHeight - minBarHeight) + minBarHeight;
  const barHeight = targetHeight;

  const scale = isHighlighted
    ? interpolate(animationProgress, [0, 1], [1, 1.1])
    : 1;

  const glowOpacity = isHighlighted
    ? interpolate(animationProgress, [0, 1], [0, 0.5])
    : 0;

  const scaleY = heightProgress;

  return (
    <div
      style={{
        position: "absolute",
        left: `${140 + index * 270}px`,
        bottom: "150px",
        width: "220px",
        height: `${barHeight}px`,
        transform: `translateX(-50%) scale(${scale})`,
        transformOrigin: "bottom center",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          borderRadius: "16px",
          background: `radial-gradient(circle, ${data.highlightColor} 0%, transparent 70%)`,
          filter: "blur(40px)",
          opacity: glowOpacity,
          transform: "scale(1.5)",
          transformOrigin: "bottom center",
        }}
      />
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "16px",
          border: isHighlighted ? "4px solid #fbbf24" : "3px solid rgba(255,255,255,0.4)",
          boxShadow: isHighlighted 
            ? "0 0 40px rgba(251, 191, 36, 0.7), 0 15px 30px rgba(0,0,0,0.4)"
            : "0 8px 20px rgba(0,0,0,0.4)",
          background: `linear-gradient(135deg, ${data.color} 0%, ${data.highlightColor} 100%)`,
          transform: `scaleY(${scaleY})`,
          transformOrigin: "bottom center",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "-80px",
          left: "50%",
          transform: `translateX(-50%) scale(${scaleY})`,
          textAlign: "center",
          width: "240px",
          transformOrigin: "bottom center",
        }}
      >
        <div
          style={{
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            marginBottom: "6px",
            textShadow: "0 3px 6px rgba(0,0,0,0.4)",
            letterSpacing: "0.02em",
          }}
        >
          {data.displayString}億元
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: "-60px",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "40px",
          fontWeight: "bold",
          color: "#f8fafc",
          whiteSpace: "nowrap",
          textShadow: "0 2px 4px rgba(0,0,0,0.3)",
          letterSpacing: "0.05em",
        }}
      >
        {data.label}
      </div>
    </div>
  );
};

const getStage = (frame: number): number => {
  if (frame < 40) return 0;
  if (frame < 70) return 1;
  if (frame < 100) return 2;
  if (frame < 130) return 3;
  if (frame < 160) return 4;
  if (frame < 190) return 5;
  return 6;
};

const getHighlightIndex = (frame: number): number => {
  if (frame < 40) return -1;
  if (frame < 70) return 0;
  if (frame < 100) return 1;
  if (frame < 130) return 2;
  if (frame < 160) return 3;
  if (frame < 190) return 4;
  return -1;
};

const getAnimationProgress = (frame: number, stage: number): number => {
  if (stage === 0) return 1;
  const stageStart = stage * 30;
  const stageEnd = (stage + 1) * 30;
  const progress = (frame - stageStart) / 30;
  return Math.max(0, Math.min(1, progress));
};

const getHeightProgress = (
  frame: number,
  index: number,
  stage: number
): number => {
  if (stage === 0) {
    const delayedFrame = frame - index * 5;
    const progress = spring({
      frame: Math.max(0, delayedFrame),
      fps: 30,
      config: { stiffness: 80, damping: 15 },
    });
    return Math.min(1, Math.max(0.1, progress));
  }
  return 1;
};

export const Q1KPIChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const data = processMonthlyData();
  const stage = getStage(frame);
  const highlightIndex = getHighlightIndex(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "80px",
          transform: "translateX(-50%)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "64px",
            fontWeight: "bold",
            color: "white",
          }}
        >
          月度數據趨勢
        </div>
        <div
          style={{
            fontSize: "28px",
            color: "#94a3b8",
            marginTop: "12px",
          }}
        >
          Monthly Data Trend (2025 Oct - 2026 Mar)
        </div>
      </div>

      <div style={{ position: "absolute", width: "100%", height: "100%" }}>
        {data.map((item, i) => (
          <Bar
            key={i}
            data={item}
            isHighlighted={i === highlightIndex}
            animationProgress={getAnimationProgress(frame, stage)}
            heightProgress={getHeightProgress(frame, i, stage)}
            index={i}
          />
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: "100px",
          right: "100px",
          bottom: "150px",
          height: "4px",
          background: "linear-gradient(to right, rgba(255,255,255,0.1), rgba(255,255,255,0.5), rgba(255,255,255,0.1))",
          borderRadius: "2px",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "50px",
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: "24px",
          color: "#94a3b8",
        }}
      >
        數值單位：億元
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "20px",
          right: "30px",
          fontSize: "16px",
          color: "#475569",
          fontFamily: "monospace",
          textAlign: "right",
        }}
      >
        <div>Frame: {frame} | Stage: {stage}</div>
        <div>Data count: {data.length}</div>
        <div>{data.map((d, i) => `${d.label}: ${d.displayString}% (${d.percentage.toFixed(1)}%)`).join(" | ")}</div>
      </div>
    </AbsoluteFill>
  );
};
