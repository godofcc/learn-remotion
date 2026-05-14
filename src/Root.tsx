import "./index.css";
import { Composition, staticFile } from "remotion";
import { CalculateMetadataFunction } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { Logo, myCompSchema2 } from "./HelloWorld/Logo";
import { WhyRemotion } from "./WhyRemotion";
import { YouTubeIntro } from "./compositions/YouTubeIntro";
import { XianScene } from "./compositions/XianScene";
import { MultiSceneDemo } from "./compositions/MultiSceneDemo";
import { Q1KPIChart } from "./compositions/Q1KPIChart";
import { AnimatedPieChart } from "./compositions/AnimatedPieChart";
import { AnimatedLineChart } from "./compositions/AnimatedLineChart";
import { PodcastWaveform } from "./compositions/PodcastWaveform";
import { DuckingDemo } from "./compositions/DuckingDemo";
import { BarChartRace } from "./compositions/BarChartRace";
import { APIDataVideo } from "./compositions/APIDataVideo";
import { getTopCryptos, fetchCryptoPrices } from "./services/cryptoApi";
import { z } from "@remotion/zod-types";
import type { CoinData } from "./types/crypto";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        // You can take the "id" to render a video:
        // npx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        schema={myCompSchema}
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
          logoColor1: "#91EAE4",
          logoColor2: "#86A8E7",
        }}
      />

      {/* Mount any React component to make it show up in the sidebar and work on it individually! */}
      <Composition
        id="OnlyLogo"
        component={Logo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={myCompSchema2}
        defaultProps={{
          logoColor1: "#91dAE2" as const,
          logoColor2: "#86A8E7" as const,
        }}
      />

      <Composition
        id="WhyRemotion"
        component={WhyRemotion}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="YouTubeIntro"
        component={YouTubeIntro}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="XianScene"
        component={XianScene}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="MultiSceneDemo"
        component={MultiSceneDemo}
        durationInFrames={810}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Q1KPIChart"
        component={Q1KPIChart}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="AnimatedPieChart"
        component={AnimatedPieChart}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="AnimatedLineChart"
        component={AnimatedLineChart}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="PodcastWaveform"
        component={PodcastWaveform}
        fps={30}
        width={1920}
        height={1080}
        calculateMetadata={async () => {
          try {
            const { getAudioDurationInSeconds } = await import("@remotion/media-utils");
            const duration = await getAudioDurationInSeconds(
              staticFile("podcast/demo-audio.wav"),
            );
            return {
              durationInFrames: Math.floor(duration * 30),
            };
          } catch (error) {
            console.error("Error getting audio duration:", error);
            return {
              durationInFrames: 300,
            };
          }
        }}
      />

      <Composition
        id="DuckingDemo"
        component={DuckingDemo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="BarChartRace"
        component={BarChartRace}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="APIDataVideo"
        component={APIDataVideo}
        fps={30}
        width={1920}
        height={1080}
        schema={z.object({
          cryptoData: z.array(
            z.object({
              id: z.string(),
              symbol: z.string(),
              name: z.string(),
              current_price: z.number(),
              price_change_percentage_24h: z.number(),
              market_cap: z.number(),
              last_updated: z.string(),
            })
          ),
        })}
        calculateMetadata={async ({ props, abortSignal }) => {
          try {
            const cryptoData = await fetchCryptoPrices(
              getTopCryptos(5),
              abortSignal
            );
            return {
              durationInFrames: 300,
              props: {
                cryptoData: cryptoData,
              },
            };
          } catch (error) {
            console.error("Error fetching crypto data:", error);
            return {
              durationInFrames: 300,
              props: {
                cryptoData: [],
              },
            };
          }
        }}
      />
    </>
  );
};
