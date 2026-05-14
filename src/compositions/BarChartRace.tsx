import * as d3 from "d3";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { useMemo } from "react";
import { COUNTRIES, KEYFRAME_YEARS, type Country } from "../data/bar-chart-race";

const DEMO_DURATION_FRAMES = 450;
const INTRO = 30;
const OUTRO = 30;

const CHART_LEFT = 100;
const CHART_TOP = 200;
const CHART_WIDTH = 1720;
const ROW_HEIGHT = 70;
const BAR_HEIGHT = 50;

const frameToYearTime = (frame: number): number => {
  const totalRace = DEMO_DURATION_FRAMES - INTRO - OUTRO;
  const racePos = Math.max(0, Math.min(totalRace, frame - INTRO));
  const t = racePos / totalRace;
  const first = KEYFRAME_YEARS[0];
  const last = KEYFRAME_YEARS[KEYFRAME_YEARS.length - 1];
  return first + t * (last - first);
};

const valueAtYear = (country: Country, year: number): number => {
  if (year <= KEYFRAME_YEARS[0]) return country.values[0];
  if (year >= KEYFRAME_YEARS[KEYFRAME_YEARS.length - 1]) {
    return country.values[country.values.length - 1];
  }

  for (let i = 0; i < KEYFRAME_YEARS.length - 1; i++) {
    const a = KEYFRAME_YEARS[i];
    const b = KEYFRAME_YEARS[i + 1];
    if (year >= a && year <= b) {
      const t = (year - a) / (b - a);
      const eased = t * t * (3 - 2 * t);
      return country.values[i] * (1 - eased) + country.values[i + 1] * eased;
    }
  }
  return country.values[0];
};

export const BarChartRace: React.FC = () => {
  const frame = useCurrentFrame();

  const yearTime = frameToYearTime(frame);

  const ranked = useMemo(() => {
    const arr = COUNTRIES.map((c) => ({
      country: c,
      value: valueAtYear(c, yearTime),
    }));
    return d3.sort(arr, (a, b) => d3.descending(a.value, b.value));
  }, [yearTime]);

  const rankByCode = useMemo(() => {
    const m = new Map<string, number>();
    ranked.forEach((r, i) => m.set(r.country.code, i));
    return m;
  }, [ranked]);

  const maxValue = ranked[0]?.value ?? 1;

  const colorScale = useMemo(
    () =>
      d3
        .scaleOrdinal<string>()
        .domain(COUNTRIES.map((c) => c.code))
        .range(d3.schemeTableau10 as readonly string[]),
    []
  );

  const widthScale = useMemo(
    () =>
      d3
        .scaleLinear()
        .domain([0, maxValue])
        .range([0, CHART_WIDTH - 480]),
    [maxValue]
  );

  const formatValue = useMemo(() => d3.format(",.0f"), []);

  const progress = frame / (DEMO_DURATION_FRAMES - 1);

  const introOpacity = interpolate(frame, [0, INTRO], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const outroOpacity = interpolate(frame, [DEMO_DURATION_FRAMES - OUTRO, DEMO_DURATION_FRAMES - 1], [1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const raceOpacity = interpolate(frame, [INTRO, DEMO_DURATION_FRAMES - OUTRO], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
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
          opacity: introOpacity,
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: "bold",
            color: "#ffffff",
          }}
        >
          GDP 排行榜競賽
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: 28,
            color: "#94a3b8",
          }}
        >
          8 個國家從 1990 年到 2025 年
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 70,
          right: 80,
          fontSize: 128,
          fontWeight: 900,
          color: "#ffffff",
          fontVariantNumeric: "tabular-nums",
          opacity: raceOpacity,
        }}
      >
        {yearTime.toFixed(1)}
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: CHART_TOP,
          bottom: 80,
          display: "flex",
          justifyContent: "center",
          opacity: raceOpacity,
        }}
      >
        {ranked.map(({ country, value }) => {
          const rank = rankByCode.get(country.code) ?? 0;
          const y = rank * ROW_HEIGHT + (ROW_HEIGHT - BAR_HEIGHT) / 2;
          const w = Math.max(2, widthScale(value));
          const color = colorScale(country.code);

          return (
            <div
              key={country.code}
              style={{
                position: "absolute",
                left: CHART_LEFT,
                top: y,
                width: CHART_WIDTH,
                height: BAR_HEIGHT,
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 96,
                  height: BAR_HEIGHT,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  borderRadius: 8,
                }}
              >
                <span style={{ fontSize: 32 }}>{country.flag}</span>
                <span
                  style={{
                    fontSize: 24,
                    fontWeight: "bold",
                    color: "#cbd5e1",
                  }}
                >
                  {country.code}
                </span>
              </div>

              <div
                style={{
                  position: "relative",
                  height: BAR_HEIGHT,
                  flex: 1,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    height: BAR_HEIGHT,
                    width: w,
                    borderRadius: BAR_HEIGHT / 2,
                    background: `linear-gradient(90deg, ${color} 0%, ${color}cc 70%, ${color}88 100%)`,
                    boxShadow: `0 8px 28px ${color}55, inset 0 0 0 1px ${color}aa`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: w + 16,
                    top: 0,
                    height: BAR_HEIGHT,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <span
                    style={{
                      fontSize: 36,
                      fontWeight: 800,
                      color: "#ffffff",
                    }}
                  >
                    ${formatValue(value)}B
                  </span>
                  <span
                    style={{
                      fontSize: 28,
                      color: "#cbd5e1",
                    }}
                  >
                    {country.name}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 60,
          height: 8,
          opacity: raceOpacity,
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            background: "linear-gradient(90deg, #38bdf8, #818cf8, #f472b6, #fb923c)",
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 30,
          left: 100,
          right: 100,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 20,
          color: "#64748b",
          opacity: outroOpacity,
        }}
      >
        <span>Source: World Bank</span>
        <span>Updated: 2025-Q1</span>
      </div>
    </AbsoluteFill>
  );
};