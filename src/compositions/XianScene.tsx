import { AbsoluteFill, Sequence } from "remotion";
import { Background } from "./xian-scene/Background";
import { MainTitle } from "./xian-scene/MainTitle";
import { DeliciousIcon } from "./xian-scene/DeliciousIcon";
import { FunIcon } from "./xian-scene/FunIcon";
import { ConvenientIcon } from "./xian-scene/ConvenientIcon";

export const XianScene: React.FC = () => {

  return (
    <AbsoluteFill>
      {/* 背景 - 全程显示 */}
      <Background />

      {/* 主标题 - 0-30帧淡入 + 缩放 */}
      <MainTitle />

      {/* 好吃图标 - 30-70帧从左侧弹入 */}
      <Sequence from={30} durationInFrames={120}>
        <DeliciousIcon />
      </Sequence>

      {/* 好玩图标 - 70-110帧从上方弹入 */}
      <Sequence from={70} durationInFrames={80}>
        <FunIcon />
      </Sequence>

      {/* 方便图标 - 110-150帧从右侧弹入 */}
      <Sequence from={110} durationInFrames={40}>
        <ConvenientIcon />
      </Sequence>
    </AbsoluteFill>
  );
};
