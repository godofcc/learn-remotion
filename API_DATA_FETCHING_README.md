# API Data Fetching Videos

这个项目实现了从 API 获取数据并自动生成视频的功能。

## 功能说明

使用 CoinGecko API（免费）获取实时加密货币价格数据，生成动态价格展示视频。

## 使用方法

### 1. 在 Remotion Studio 中预览

```bash
npm run dev
```

在左侧选择 "APIDataVideo" 即可看到实时加密货币价格视频。

### 2. 渲染视频

```bash
npx remotion render APIDataVideo out/crypto-prices.mp4 --codec=h264
```

## 工作原理

### calculateMetadata 阶段

1. 在渲染开始前，调用 `calculateMetadata` 函数
2. 调用 CoinGecko API 获取前 5 名加密货币的实时价格
3. 计算视频时长（300 帧 = 10 秒 @ 30fps）
4. 将获取的数据传递给组件的 props

### 组件渲染阶段

1. **标题区域**（0-30 帧）：
   - "加密货币实时行情"
   - "Real-time Cryptocurrency Prices"

2. **价格卡片**（30-270 帧）：
   - 每 48 帧显示一个加密货币价格
   - 价格从 90% 到 100% 做动画
   - 显示 24 小时涨跌百分比（绿色上涨，红色下跌）
   - 显示货币代码（BTC, ETH 等）

3. **结尾区域**（270-300 帧）：
   - 数据来源信息
   - "CoinGecko API"
   - "Data updates every 10 seconds"

## 技术特点

### ✅ 正确的实现方式

1. **abortSignal 支持**：
   - API 请求使用 `abortSignal`
   - 支持用户取消渲染
   - 避免请求泄漏

2. **错误处理**：
   - try-catch 包装 API 请求
   - 错误时返回空数据，不中断渲染
   - console.error 记录错误信息

3. **类型安全**：
   - 使用 TypeScript 类型定义
   - Zod schema 验证 props
   - 完整的类型推断

4. **性能优化**：
   - 使用 `interpolate` 而不是 `spring`（更轻量）
   - 不使用 `useMemo`（数据来自 props，不需要缓存）
   - 减少 re-render

### ❌ 常见错误避免

1. **不要在渲染函数中调用 API**：
   ```typescript
   // ❌ 错误：每帧都调用 API
   const CoinCard = () => {
     const data = await fetchData(); // 会造成大量请求
   }

   // ✅ 正确：只在 calculateMetadata 中调用
   const calculateMetadata = async ({ props, abortSignal }) => {
     const data = await fetchData(abortSignal);
     return { props: { data } };
   }
   ```

2. **不要使用 CSS 动画**：
   ```typescript
   // ❌ 错误：使用 CSS transition
   <div style={{ transition: "all 0.3s" }} />

   // ✅ 正确：使用 Remotion interpolate
   const opacity = interpolate(frame, [0, 30], [0, 1]);
   ```

3. **不要忘记处理 abortSignal**：
   ```typescript
   // ❌ 错误：不传递 abortSignal
   const response = await fetch(url);

   // ✅ 正确：传递 abortSignal
   const response = await fetch(url, { signal: abortSignal });
   ```

## 自定义配置

### 修改显示的加密货币

编辑 `src/services/cryptoApi.ts` 中的 `getTopCryptos` 函数：

```typescript
export function getTopCryptos(count: number = 5): string[] {
  const topCryptos = [
    "bitcoin",      // BTC
    "ethereum",     // ETH
    "tether",       // USDT
    "binancecoin",  // BNB
    "solana",       // SOL
    "ripple",       // XRP
    "usd-coin",    // USDC
    "cardano",      // ADA
    "dogecoin",    // DOGE
    "tron",        // TRX
  ];
  return topCryptos.slice(0, count);
}
```

### 修改视频时长

编辑 `src/Root.tsx` 中的 duration：

```typescript
calculateMetadata={async ({ props, abortSignal }) => {
  // ...获取数据

  return {
    durationInFrames: 300, // 修改这里（10 秒 @ 30fps）
    props: { cryptoData },
  };
}}
```

### 修改显示的加密货币数量

```typescript
// 在 Root.tsx 中传递给 fetchCryptoPrices
const cryptoData = await fetchCryptoPrices(
  getTopCryptos(10), // 修改这里（默认是 5）
  abortSignal
);
```

## API 限制

CoinGecko API 免费计划限制：
- 请求频率：约 10-30 请求/分钟
- 如果遇到速率限制，API 会返回 429 错误
- 代码中已实现错误处理，会返回空数据

## 扩展功能

你可以基于这个模板实现其他数据类型的视频：

### 1. 股票数据

使用 Alpha Vantage 或其他股票 API：

```typescript
export async function fetchStockPrices(symbols: string[]) {
  const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbols.join(',')}`;
  const response = await fetch(url);
  return await response.json();
}
```

### 2. 天气数据

使用 OpenWeatherMap API：

```typescript
export async function fetchWeather(city: string) {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
  const response = await fetch(url);
  return await response.json();
}
```

### 3. 体育比分

使用 TheSportsDB 或其他体育 API：

```typescript
export async function fetchScores(sport: string) {
  const url = `https://www.thesportsdb.com/api/v1/json/1/eventsseasonleague.php?s=${sport}`;
  const response = await fetch(url);
  return await response.json();
}
```

## 常见问题

### Q: 如何修改 API 端点？

A: 编辑 `src/services/cryptoApi.ts` 中的 `COINGECKO_API` 常量。

### Q: 如何添加 API Key？

A: 如果使用需要 API Key 的服务：
1. 创建 `.env` 文件：`API_KEY=your_key_here`
2. 在代码中访问：`process.env.API_KEY`
3. 确保将 `.env` 添加到 `.gitignore`

### Q: 如何处理 API 错误？

A: 代码中已实现错误处理：
- try-catch 捕获错误
- 错误时返回空数据
- console.error 记录错误
- 视频会渲染成功（但显示空数据）

### Q: 如何添加更多数据源？

A: 创建新的服务文件并注册多个 Composition：
```typescript
// src/services/stocksApi.ts
export async function fetchStockPrices(symbols: string[]) { ... }

// src/services/weatherApi.ts
export async function fetchWeather(city: string) { ... }

// src/Root.tsx
<Composition id="StockPrices" component={StockPrices} ... />
<Composition id="WeatherReport" component={WeatherReport} ... />
```

## 相关文档

- [Remotion 官方文档 - calculateMetadata](https://www.remotion.dev/docs/dynamic-metadata)
- [Remotion 官方文档 - parametrized-rendering](https://www.remotion.dev/docs/parametrized-rendering)
- [Zod 官方文档](https://zod.dev)
- [CoinGecko API 文档](https://www.coingecko.com/en/api/documentation)

## 许可证

本项目仅用于学习和演示目的。
CoinGecko API 的使用需遵守其服务条款。
