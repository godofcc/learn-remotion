import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import type { CoinData } from "../types/crypto";
import { formatCurrency, formatPercentage } from "../services/cryptoApi";

const DEMO_DURATION_FRAMES = 300;
const INTRO = 30;
const OUTRO = 30;

const INTRO_TIME = 5;

type CoinCardProps = {
  coin: CoinData;
  index: number;
  progress: number;
};

const CoinCard: React.FC<CoinCardProps> = ({ coin, index, progress }) => {
  if (!coin || typeof coin !== "object") {
    console.error("Invalid coin data:", coin);
    return null;
  }

  const currentPrice = typeof coin.current_price === "number" ? coin.current_price : 0;
  const priceChange = typeof coin.price_change_percentage_24h === "number" ? coin.price_change_percentage_24h : 0;
  const coinName = typeof coin.name === "string" ? coin.name : "Unknown";
  const coinSymbol = typeof coin.symbol === "string" ? coin.symbol : "???";

  const priceInterpolated = interpolate(
    progress,
    [0, 1],
    [currentPrice * 0.9, currentPrice],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const isPositive = priceChange >= 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: 200 + index * 100,
        width: 1720,
        height: 80,
        display: "flex",
        alignItems: "center",
        gap: 20,
        backgroundColor: index % 2 === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0)",
        borderRadius: 12,
        padding: 20,
        opacity: progress,
      }}
    >
      <div
        style={{
          width: 300,
          fontSize: 32,
          fontWeight: "bold",
          color: "#ffffff",
          flexShrink: 0,
        }}
      >
        {coinName}
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 4,
          opacity: progress,
        }}
      >
        <div
          style={{
            fontSize: 48,
            fontWeight: "bold",
            color: "#ffffff",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {formatCurrency(priceInterpolated)}
        </div>
        <div
          style={{
            fontSize: 24,
            fontWeight: "bold",
            color: isPositive ? "#4ade80" : "#f87171",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          {priceChange > 0 ? "▲" : "▼"}
          {formatPercentage(priceChange)}
          <span style={{ fontSize: 16, color: "#64748b", fontWeight: "normal" }}>
            24h
          </span>
        </div>
      </div>

      <div
        style={{
          width: 300,
          textAlign: "right",
          fontSize: 20,
          color: "#64748b",
          flexShrink: 0,
        }}
      >
        {coinSymbol.toUpperCase()}
      </div>
    </div>
  );
};

export const APIDataVideo: React.FC<{
  cryptoData: CoinData[];
}> = ({ cryptoData = [] }) => {
  const frame = useCurrentFrame();

  const introOpacity = interpolate(frame, [0, INTRO], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const outroOpacity = interpolate(frame, [DEMO_DURATION_FRAMES - OUTRO, DEMO_DURATION_FRAMES - 1], [1, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const safeCryptoData = Array.isArray(cryptoData) ? cryptoData : [];
  const numCoins = Math.max(safeCryptoData.length, 1);
  const totalCoinTime = DEMO_DURATION_FRAMES - INTRO - OUTRO;
  const framesPerCoin = Math.floor(totalCoinTime / numCoins);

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
            fontSize: 64,
            fontWeight: "bold",
            color: "#ffffff",
            marginBottom: 12,
          }}
        >
          加密货币实时行情
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#94a3b8",
          }}
        >
          Real-time Cryptocurrency Prices
        </div>
      </div>

      {safeCryptoData.length === 0 ? (
        <div
          style={{
            position: "absolute",
            top: 300,
            left: 0,
            right: 0,
            textAlign: "center",
            fontSize: 32,
            color: "#94a3b8",
          }}
        >
          暂无数据或 API 请求失败
        </div>
      ) : (
        safeCryptoData.map((coin, index) => {
          const coinStartTime = INTRO + index * framesPerCoin;
          const coinProgress = interpolate(
            frame,
            [coinStartTime, coinStartTime + framesPerCoin - INTRO_TIME],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          return (
            <CoinCard
              key={coin.id || `coin-${index}`}
              coin={coin}
              index={index}
              progress={coinProgress}
            />
          );
        })
      )}

      <div
        style={{
          position: "absolute",
          top: 720,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: outroOpacity,
        }}
      >
        <div
          style={{
            fontSize: 32,
            color: "#64748b",
            display: "flex",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <span>Data source: </span>
          <span style={{ color: "#38bdf8", fontWeight: "bold" }}>
            CoinGecko API
          </span>
        </div>
        <div
          style={{
            fontSize: 24,
            color: "#94a3b8",
            marginTop: 8,
          }}
        >
          Data updates every 10 seconds
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 100,
          right: 100,
          height: 8,
          background:
            "linear-gradient(90deg, #38bdf8, #818cf8, #f472b6, #fb923c)",
          opacity: outroOpacity,
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 20,
          right: 100,
          fontSize: 20,
          color: "#64748b",
          opacity: outroOpacity,
        }}
      >
        Frame: {frame} / {DEMO_DURATION_FRAMES}
      </div>
    </AbsoluteFill>
  );
};