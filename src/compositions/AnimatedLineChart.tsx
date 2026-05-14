import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

interface LineData {
  month: string;
  value: number;
}

const LINE_DATA: LineData[] = [
  { month: "1月", value: 320 },
  { month: "2月", value: 450 },
  { month: "3月", value: 380 },
  { month: "4月", value: 520 },
  { month: "5月", value: 480 },
  { month: "6月", value: 650 },
];

const CHART_WIDTH = 1400;
const CHART_HEIGHT = 500;
const CHART_LEFT = 260;
const CHART_RIGHT = CHART_LEFT + CHART_WIDTH;
const CHART_BOTTOM = 750;
const CHART_TOP = CHART_BOTTOM - CHART_HEIGHT;
const Y_MAX = 800;
const GRID_VALUES = [0, 200, 400, 600, 800];

const POINT_RADIUS = 10;
const LINE_COLOR = "#60a5fa";
const LINE_WIDTH = 4;

interface Point {
  x: number;
  y: number;
}

const mapDataToCoordinates = (data: LineData[]): Point[] => {
  const xStep = CHART_WIDTH / (data.length - 1);
  return data.map((d, i) => ({
    x: CHART_LEFT + i * xStep,
    y: CHART_TOP + CHART_HEIGHT - (d.value / Y_MAX) * CHART_HEIGHT,
  }));
};

const getLinePath = (points: Point[]): string => {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let i = 1; i < points.length; i++) {
    path += ` L ${points[i].x} ${points[i].y}`;
  }

  return path;
};

const getAreaPath = (points: Point[]): string => {
  if (points.length === 0) return "";

  const linePath = getLinePath(points);
  const firstPoint = points[0];
  const lastPoint = points[points.length - 1];

  return (
    linePath +
    ` L ${lastPoint.x} ${CHART_BOTTOM} L ${firstPoint.x} ${CHART_BOTTOM} Z`
  );
};

const getStrokeLength = (path: string): number => {
  const pathElement = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
  );
  pathElement.setAttribute("d", path);
  return pathElement.getTotalLength();
};

const yPos = (value: number): number => {
  return CHART_TOP + CHART_HEIGHT - (value / Y_MAX) * CHART_HEIGHT;
};

export const AnimatedLineChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const points = mapDataToCoordinates(LINE_DATA);
  const linePath = getLinePath(points);
  const areaPath = getAreaPath(points);
  const strokeLength = getStrokeLength(linePath);

  const lineProgress = spring({
    frame: frame - 30,
    fps,
    config: { damping: 20, stiffness: 80 },
    durationInFrames: 60,
  });

  const lineDashOffset = interpolate(
    lineProgress,
    [0, 1],
    [strokeLength, 0]
  );

  const areaOpacity = interpolate(lineProgress, [0.6, 1], [0, 0.3]);

  const titleOpacity = spring({
    frame,
    fps,
    config: { damping: 30, stiffness: 70 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: "bold",
            color: "#ffffff",
          }}
        >
          月度銷售趨勢
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: 28,
            color: "#94a3b8",
          }}
        >
          Monthly Sales Trend (2025)
        </div>
      </div>

      <svg
        width={1920}
        height={1080}
        style={{ position: "absolute", top: 0, left: 0 }}
        viewBox="0 0 1920 1080"
      >
        <defs>
          <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={LINE_COLOR} stopOpacity="0.6" />
            <stop offset="100%" stopColor={LINE_COLOR} stopOpacity="0" />
          </linearGradient>
        </defs>

        {GRID_VALUES.map((gv) => {
          const gy = yPos(gv);
          return (
            <g key={gv}>
              <line
                x1={CHART_LEFT}
                y1={gy}
                x2={CHART_RIGHT}
                y2={gy}
                stroke={gv === 0 ? "rgba(148,163,184,0.5)" : "rgba(71,85,105,0.3)"}
                strokeWidth={gv === 0 ? 2 : 1}
                strokeDasharray={gv === 0 ? "" : "8 8"}
              />
              <text
                x={CHART_LEFT - 20}
                y={gy + 8}
                textAnchor="end"
                fill="#64748b"
                fontSize={24}
                fontWeight={gv === 0 ? "bold" : "normal"}
                fontFamily="sans-serif"
              >
                {gv}
              </text>
            </g>
          );
        })}

        <path
          d={areaPath}
          fill="url(#areaGradient)"
          opacity={areaOpacity}
        />

        <path
          d={linePath}
          stroke={LINE_COLOR}
          strokeWidth={LINE_WIDTH}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={strokeLength}
          strokeDashoffset={lineDashOffset}
        />

        {points.map((point, i) => {
          const pointOpacity = spring({
            frame: frame - 50 - i * 10,
            fps,
            config: { damping: 18, stiffness: 90 },
            durationInFrames: 30,
          });

          const pointScale = spring({
            frame: frame - 50 - i * 10,
            fps,
            config: { damping: 12, stiffness: 200 },
          });

          const radius = POINT_RADIUS * pointScale;
          const data = LINE_DATA[i];

          return (
            <g key={i}>
              <circle
                cx={point.x}
                cy={point.y}
                r={radius}
                fill={LINE_COLOR}
                opacity={pointOpacity}
              />
              <circle
                cx={point.x}
                cy={point.y}
                r={radius + 4}
                fill={LINE_COLOR}
                opacity={pointOpacity * 0.3}
              />
              <text
                x={point.x}
                y={point.y - 30}
                textAnchor="middle"
                fill="#ffffff"
                fontSize={28}
                fontWeight="bold"
                opacity={pointOpacity}
                fontFamily="sans-serif"
              >
                {data.value}
              </text>
              <text
                x={point.x}
                y={CHART_BOTTOM + 40}
                textAnchor="middle"
                fill="#94a3b8"
                fontSize={28}
                fontWeight={pointOpacity > 0.5 ? "bold" : "normal"}
                fontFamily="sans-serif"
              >
                {data.month}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};