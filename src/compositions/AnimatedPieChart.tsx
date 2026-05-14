import {
  AbsoluteFill,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface PieData {
  label: string;
  value: number;
  color: string;
}

const PIE_DATA: PieData[] = [
  { label: "iOS", value: 48, color: "#60a5fa" },
  { label: "Android", value: 35, color: "#34d399" },
  { label: "Web", value: 12, color: "#facc15" },
  { label: "Others", value: 5, color: "#f87171" },
];

interface Point {
  x: number;
  y: number;
}

const polarToCartesian = (
  cx: number,
  cy: number,
  r: number,
  angleDeg: number,
): Point => {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
};

const buildArcPath = (
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
): string => {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
};

interface ProcessedSlice extends PieData {
  startAngle: number;
  fullEndAngle: number;
}

export const AnimatedPieChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cx = 540;
  const cy = 540;
  const r = 280;

  const slices: ProcessedSlice[] = [];
  let cumulative = 0;
  for (const d of PIE_DATA) {
    const angle = (d.value / 100) * 360;
    slices.push({
      ...d,
      startAngle: cumulative,
      fullEndAngle: cumulative + angle,
    });
    cumulative += angle;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <g transform="translate(420, 0)">
          {slices.map((s, i) => {
            const reveal = spring({
              frame: frame - 20 - i * 12,
              fps,
              config: { damping: 18, stiffness: 80 },
              durationInFrames: 30,
            });
            const currentEnd =
              s.startAngle + (s.fullEndAngle - s.startAngle) * reveal;
            const d = buildArcPath(cx, cy, r, s.startAngle, currentEnd);
            return <path key={s.label} d={d} fill={s.color} />;
          })}
          <circle cx={cx} cy={cy} r={140} fill="#0f172a" />
        </g>
      </svg>

      <div
        style={{
          position: "absolute",
          left: "1100px",
          top: "360px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {slices.map((s, i) => {
          const legendOpacity = spring({
            frame: frame - 30 - i * 12,
            fps,
            config: { damping: 14, stiffness: 100 },
            durationInFrames: 20,
          });
          return (
            <div
              key={s.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                opacity: legendOpacity,
              }}
            >
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  backgroundColor: s.color,
                  borderRadius: "4px",
                }}
              />
              <span
                style={{
                  fontSize: "36px",
                  color: "#fff",
                  fontWeight: "600",
                }}
              >
                {s.label}
              </span>
              <span
                style={{
                  fontSize: "36px",
                  color: "#94a3b8",
                  marginLeft: "auto",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {s.value}%
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};