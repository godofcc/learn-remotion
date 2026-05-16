// CoinGecko API wrapper
// Documentation: https://www.coingecko.com/en/api/documentation

const COINGECKO_API = "https://api.coingecko.com/api/v3";

export type CoinMarketData = {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  last_updated: string;
};

export async function fetchCryptoPrices(
  symbols: string[],
  abortSignal?: AbortSignal
): Promise<CoinMarketData[]> {
  try {
    const symbolsStr = symbols.join(",");
    const params = new URLSearchParams({
      vs_currency: "usd",
      ids: symbolsStr,
      order: "market_cap_desc",
      per_page: "10",
      page: "1",
    });
    const url = `${COINGECKO_API}/coins/markets?${params.toString()}`;

    console.log("Fetching crypto prices from:", url);

    const response = await fetch(url, {
      signal: abortSignal,
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      console.error("API request failed:", response.status, response.statusText);
      return [];
    }

    const data = await response.json();
    console.log("API response data:", JSON.stringify(data, null, 2));

    return Array.isArray(data) ? data : [];
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      console.log("API request was aborted");
      return [];
    }
    console.error("Error fetching crypto prices:", error);
    return [];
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