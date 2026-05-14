import type { CoinData, CryptoApiResponse } from "../types/crypto";

const COINGECKO_API = "https://api.coingecko.com/api/v3";

export async function fetchCryptoPrices(
  symbols: string[],
  abortSignal?: AbortSignal
): Promise<CoinData[]> {
  try {
    const symbolsStr = symbols.join(",");
    const url = `${COINGECKO_API}/coins/markets?vs_currency=usd&ids=${symbolsStr}&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h`;

    const response = await fetch(url, {
      signal: abortSignal,
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const data: CoinData[] = await response.json();

    return data;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      console.log("API request was aborted");
      throw error;
    }
    console.error("Error fetching crypto prices:", error);
    throw error;
  }
}

export function getTopCryptos(count: number = 5): string[] {
  const topCryptos = [
    "bitcoin",
    "ethereum",
    "tether",
    "binancecoin",
    "solana",
    "ripple",
    "usd-coin",
    "cardano",
    "dogecoin",
    "tron",
  ];
  return topCryptos.slice(0, count);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercentage(value: number): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}