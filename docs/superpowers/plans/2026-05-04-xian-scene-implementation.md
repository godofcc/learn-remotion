# 西安城市展示场景实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为个人vlog创建一个快速节奏的西安城市展示片段（3-5秒），展示"好吃、好玩、方便"三个特点，使用SVG动画和简洁标题，活泼有趣风格。

**Architecture:** 组件化设计，主组件XianScene包含背景、主标题和三个图标子组件。使用Remotion的Sequence控制动画时机，spring动画实现弹跳效果。

**Tech Stack:** Remotion 4.0.456, React 19.2.3, TypeScript, Tailwind CSS

---

## 文件结构映射

**创建文件：**
- `src/compositions/xian-scene/Background.tsx` - 渐变背景组件
- `src/compositions/xian-scene/MainTitle.tsx` - "西安"标题组件
- `src/compositions/xian-scene/DeliciousIcon.tsx` - 好吃（面条）图标组件
- `src/compositions/xian-scene/FunIcon.tsx` - 好玩（古城）图标组件
- `src/compositions/xian-scene/ConvenientIcon.tsx` - 方便（地铁）图标组件
- `src/compositions/XianScene.tsx` - 主组件

**修改文件：**
- `src/Root.tsx:66` - 添加XianScene composition注册

---

### Task 1: 创建xian-scene目录结构

**Files:**
- Create: `src/compositions/xian-scene/` (directory)

- [ ] **Step 1: 创建xian-scene目录**

```bash
mkdir -p /Users/chengchengwwc/workspace/weicheng/remotion-test/remotion-base/src/compositions/xian-scene
```

- [ ] **Step 2: 验证目录创建成功**

```bash
ls -la /Users/chengchengwwc/workspace/weicheng/remotion-test/remotion-base/src/compositions/xian-scene
```

Expected: 目录存在且为空

- [ ] **Step 3: 提交**

```bash
git add src/compositions/xian-scene
git commit -m "feat: create xian-scene directory structure"
```

---

### Task 2: 创建Background渐变背景组件

**Files:**
- Create: `src/compositions/xian-scene/Background.tsx`

- [ ] **Step 1: 创建Background组件文件**

```typescript
import { AbsoluteFill } from "remotion";

export const Background: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #FF8C00 0%, #FFD700 100%)",
      }}
    />
  );
};
```

- [ ] **Step 2: 验证TypeScript编译**

```bash
npx tsc --noEmit
```

Expected: 无编译错误

- [ ] **Step 3: 运行lint检查**

```bash
npx eslint src/compositions/xian-scene/Background.tsx
```

Expected: 无lint错误

- [ ] **Step 4: 提交**

```bash
git add src/compositions/xian-scene/Background.tsx
git commit -m "feat: add Background gradient component"
```

---

### Task 3: 创建MainTitle标题组件

**Files:**
- Create: `src/compositions/xian-scene/MainTitle.tsx`

- [ ] **Step 1: 创建MainTitle组件文件**

```typescript
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const MainTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 淡入动画 (0-30帧)
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 缩放动画 (从1.2倍缩放到1.0)
  const scale = spring({
    frame,
    fps,
    config: {
      stiffness: 150,
      damping: 12,
    },
    mass: 1,
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity,
      }}
    >
      <div
        style={{
          fontFamily: "sans-serif",
          fontSize: 80,
          fontWeight: "bold",
          color: "#1E40AF",
          transform: `scale(${scale})`,
        }}
      >
        西安
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: 验证TypeScript编译**

```bash
npx tsc --noEmit
```

Expected: 无编译错误

- [ ] **Step 3: 运行lint检查**

```bash
npx eslint src/compositions/xian-scene/MainTitle.tsx
```

Expected: 无lint错误

- [ ] **Step 4: 提交**

```bash
git add src/compositions/xian-scene/MainTitle.tsx
git commit -m "feat: add MainTitle component with fade-in and scale animation"
```

---

### Task 4: 创建DeliciousIcon好吃图标组件（面条）

**Files:**
- Create: `src/compositions/xian-scene/DeliciousIcon.tsx`

- [ ] **Step 1: 创建DeliciousIcon组件文件**

```typescript
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const DeliciousIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 动画开始帧 (30-70帧)
  const animFrame = Math.max(0, frame - 30);

  // 从左侧弹入动画 (translateX: -300px -> 0)
  const translateX = spring({
    frame: animFrame,
    fps,
    config: {
      stiffness: 150,
      damping: 12,
    },
  });

  // 图标本身位置 (300px -> 0)
  const finalTranslateX = 300 - translateX * 300;

  // 淡入动画
  const opacity = interpolate(animFrame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 文字标签淡入 (延迟5帧)
  const labelOpacity = interpolate(animFrame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "65%",
          transform: `translateX(calc(-50% + ${finalTranslateX}px))`,
          opacity,
        }}
      >
        {/* 圆形背景 */}
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            backgroundColor: "#F97316",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            margin: "0 auto",
          }}
        >
          {/* 面条图标SVG */}
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <path
              d="M20 60 Q30 40, 40 60 T60 60"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M20 50 Q30 30, 40 50 T60 50"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M20 40 Q30 20, 40 40 T60 40"
              stroke="white"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="35" cy="30" r="3" fill="white" />
            <circle cx="45" cy="25" r="2" fill="white" />
          </svg>
        </div>
        {/* 文字标签 */}
        <div
          style={{
            textAlign: "center",
            marginTop: 16,
            fontSize: 32,
            fontWeight: "normal",
            color: "#1E40AF",
            opacity: labelOpacity,
          }}
        >
          好吃
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: 验证TypeScript编译**

```bash
npx tsc --noEmit
```

Expected: 无编译错误

- [ ] **Step 3: 运行lint检查**

```bash
npx eslint src/compositions/xian-scene/DeliciousIcon.tsx
```

Expected: 无lint错误

- [ ] **Step 4: 提交**

```bash
git add src/compositions/xian-scene/DeliciousIcon.tsx
git commit -m "feat: add DeliciousIcon component with noodle SVG and spring animation"
```

---

### Task 5: 创建FunIcon好玩图标组件（古城）

**Files:**
- Create: `src/compositions/xian-scene/FunIcon.tsx`

- [ ] **Step 1: 创建FunIcon组件文件**

```typescript
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const FunIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 动画开始帧 (70-110帧)
  const animFrame = Math.max(0, frame - 70);

  // 从上方弹入动画 (translateY: -200px -> 0)
  const translateY = spring({
    frame: animFrame,
    fps,
    config: {
      stiffness: 150,
      damping: 12,
    },
  });

  const finalTranslateY = 200 - translateY * 200;

  // 淡入动画
  const opacity = interpolate(animFrame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 文字标签淡入 (延迟5帧)
  const labelOpacity = interpolate(animFrame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "65%",
          transform: `translate(calc(-50%), calc(-50% + ${finalTranslateY}px))`,
          opacity,
        }}
      >
        {/* 圆形背景 */}
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            backgroundColor: "#3B82F6",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            margin: "0 auto",
          }}
        >
          {/* 古城图标SVG */}
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            {/* 城墙 */}
            <rect x="15" y="40" width="50" height="30" stroke="white" strokeWidth="3" fill="none" />
            <rect x="20" y="45" width="12" height="20" stroke="white" strokeWidth="2" fill="none" />
            <rect x="48" y="45" width="12" height="20" stroke="white" strokeWidth="2" fill="none" />
            {/* 城楼顶 */}
            <path
              d="M12 40 L20 25 L60 25 L68 40"
              stroke="white"
              strokeWidth="3"
              fill="none"
            />
            <line x1="20" y1="25" x2="20" y2="15" stroke="white" strokeWidth="2" />
            <line x1="60" y1="25" x2="60" y2="15" stroke="white" strokeWidth="2" />
            {/* 城门 */}
            <rect x="35" y="55" width="10" height="15" stroke="white" strokeWidth="2" fill="none" />
          </svg>
        </div>
        {/* 文字标签 */}
        <div
          style={{
            textAlign: "center",
            marginTop: 16,
            fontSize: 32,
            fontWeight: "normal",
            color: "#1E40AF",
            opacity: labelOpacity,
          }}
        >
          好玩
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: 验证TypeScript编译**

```bash
npx tsc --noEmit
```

Expected: 无编译错误

- [ ] **Step 3: 运行lint检查**

```bash
npx eslint src/compositions/xian-scene/FunIcon.tsx
```

Expected: 无lint错误

- [ ] **Step 4: 提交**

```bash
git add src/compositions/xian-scene/FunIcon.tsx
git commit -m "feat: add FunIcon component with ancient city SVG and spring animation"
```

---

### Task 6: 创建ConvenientIcon方便图标组件（地铁）

**Files:**
- Create: `src/compositions/xian-scene/ConvenientIcon.tsx`

- [ ] **Step 1: 创建ConvenientIcon组件文件**

```typescript
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const ConvenientIcon: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 动画开始帧 (110-150帧)
  const animFrame = Math.max(0, frame - 110);

  // 从右侧弹入动画 (translateX: 300px -> 0)
  const translateX = spring({
    frame: animFrame,
    fps,
    config: {
      stiffness: 150,
      damping: 12,
    },
  });

  const finalTranslateX = translateX * 300 - 300;

  // 淡入动画
  const opacity = interpolate(animFrame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 文字标签淡入 (延迟5帧)
  const labelOpacity = interpolate(animFrame, [5, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "65%",
          transform: `translateX(calc(-50% + ${finalTranslateX}px))`,
          opacity,
        }}
      >
        {/* 圆形背景 */}
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: "50%",
            backgroundColor: "#10B981",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            margin: "0 auto",
          }}
        >
          {/* 地铁图标SVG */}
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            {/* 地铁车身 */}
            <rect x="15" y="30" width="50" height="35" rx="5" stroke="white" strokeWidth="3" fill="none" />
            {/* 车窗 */}
            <rect x="20" y="35" width="15" height="12" stroke="white" strokeWidth="2" fill="none" />
            <rect x="45" y="35" width="15" height="12" stroke="white" strokeWidth="2" fill="none" />
            {/* 车门 */}
            <rect x="32" y="50" width="16" height="15" stroke="white" strokeWidth="2" fill="none" />
            {/* 车轮 */}
            <circle cx="25" cy="68" r="5" stroke="white" strokeWidth="2" fill="none" />
            <circle cx="55" cy="68" r="5" stroke="white" strokeWidth="2" fill="none" />
            {/* 地铁标志M */}
            <text x="40" y="28" fontSize="16" fontWeight="bold" fill="white" textAnchor="middle">
              M
            </text>
          </svg>
        </div>
        {/* 文字标签 */}
        <div
          style={{
            textAlign: "center",
            marginTop: 16,
            fontSize: 32,
            fontWeight: "normal",
            color: "#1E40AF",
            opacity: labelOpacity,
          }}
        >
          方便
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: 验证TypeScript编译**

```bash
npx tsc --noEmit
```

Expected: 无编译错误

- [ ] **Step 3: 运行lint检查**

```bash
npx eslint src/compositions/xian-scene/ConvenientIcon.tsx
```

Expected: 无lint错误

- [ ] **Step 4: 提交**

```bash
git add src/compositions/xian-scene/ConvenientIcon.tsx
git commit -m "feat: add ConvenientIcon component with subway SVG and spring animation"
```

---

### Task 7: 创建XianScene主组件

**Files:**
- Create: `src/compositions/XianScene.tsx`

- [ ] **Step 1: 创建XianScene主组件文件**

```typescript
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { Background } from "./xian-scene/Background";
import { MainTitle } from "./xian-scene/MainTitle";
import { DeliciousIcon } from "./xian-scene/DeliciousIcon";
import { FunIcon } from "./xian-scene/FunIcon";
import { ConvenientIcon } from "./xian-scene/ConvenientIcon";

export const XianScene: React.FC = () => {
  const { durationInFrames } = useVideoConfig();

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
```

- [ ] **Step 2: 验证TypeScript编译**

```bash
npx tsc --noEmit
```

Expected: 无编译错误

- [ ] **Step 3: 运行lint检查**

```bash
npx eslint src/compositions/XianScene.tsx
```

Expected: 无lint错误

- [ ] **Step 4: 提交**

```bash
git add src/compositions/XianScene.tsx
git commit -m "feat: add XianScene main component with animated sub-components"
```

---

### Task 8: 在Root.tsx中注册XianScene composition

**Files:**
- Modify: `src/Root.tsx:66` - 在最后一个Composition之后添加

- [ ] **Step 1: 在Root.tsx中导入XianScene**

在文件顶部导入区域添加：
```typescript
import { XianScene } from "./XianScene";
```

- [ ] **Step 2: 在Root组件中添加XianScene composition**

在`</>`结束标签之前添加（第66行之后）：
```typescript
      <Composition
        id="XianScene"
        component={XianScene}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
```

- [ ] **Step 3: 验证TypeScript编译**

```bash
npx tsc --noEmit
```

Expected: 无编译错误

- [ ] **Step 4: 运行lint检查**

```bash
npx eslint src/Root.tsx
```

Expected: 无lint错误

- [ ] **Step 5: 启动Remotion Studio验证**

```bash
npm run dev
```

Expected: Remotion Studio启动成功，可以在侧边栏看到"XianScene"选项

- [ ] **Step 6: 在Remotion Studio中预览XianScene**

在浏览器中打开Remotion Studio，点击侧边栏的"XianScene"，查看动画效果
Expected:
- 0-30帧：西安标题淡入并从1.2倍缩放到1.0
- 30-70帧：好吃图标从左侧弹入，标签淡入
- 70-110帧：好玩图标从上方弹入，标签淡入
- 110-150帧：方便图标从右侧弹入，标签淡入

- [ ] **Step 7: 停止开发服务器**

在终端按 Ctrl+C 停止

- [ ] **Step 8: 提交**

```bash
git add src/Root.tsx
git commit -m "feat: register XianScene composition in Root"
```

---

### Task 9: 最终验证和质量检查

**Files:**
- All created files

- [ ] **Step 1: 运行完整的TypeScript类型检查**

```bash
npx tsc --noEmit
```

Expected: 无编译错误

- [ ] **Step 2: 运行完整的ESLint检查**

```bash
npx eslint src/
```

Expected: 无lint错误

- [ ] **Step 3: 验证所有文件都已提交**

```bash
git status
```

Expected: 工作目录干净，无未提交的文件

- [ ] **Step 4: 查看git提交历史**

```bash
git log --oneline -10
```

Expected: 应该看到9个提交记录

- [ ] **Step 5: 运行Remotion bundle验证打包**

```bash
npm run build
```

Expected: 打包成功，无错误

- [ ] **Step 6: 提交最终验证**

```bash
git add -A
git commit -m "chore: complete XianScene implementation with all verifications"
```

---

## 验收检查清单

在完成任务后，验证以下项目：

- ✅ 主标题"西安"在第0-30帧淡入显示（opacity: 0→1）并从1.2倍缩放到1.0
- ✅ 好吃图标在第30-70帧从左侧弹入（translateX: -300px→0，spring动画），标签延迟5帧淡入
- ✅ 好玩图标在第70-110帧从上方弹入（translateY: -200px→0，spring动画），标签延迟5帧淡入
- ✅ 方便图标在第110-150帧从右侧弹入（translateX: 300px→0，spring动画），标签延迟5帧淡入
- ✅ 每个图标下方都有对应的文字标签（"好吃"、"好玩"、"方便"）
- ✅ 背景是橙色到黄色的渐变（#FF8C00到#FFD700）
- ✅ 主标题是深蓝色（#1E40AF），80px，粗体，居中
- ✅ 三个图标都有圆形背景（橙色、蓝色、绿色）
- ✅ 动画流畅，无卡顿
- ✅ 代码通过TypeScript类型检查
- ✅ 代码符合项目ESLint规范
- ✅ 组件结构清晰，易于维护
- ✅ 在Remotion Studio中正常预览

---

## 技术说明

### Remotion API使用
- `useCurrentFrame()`: 获取当前帧号
- `useVideoConfig()`: 获取视频配置（fps, duration等）
- `spring()`: 创建弹性动画，配置stiffness=150, damping=12实现活泼弹跳效果
- `interpolate()`: 创建插值动画，用于淡入效果
- `Sequence`: 控制子组件的显示时间范围
- `AbsoluteFill`: 创建绝对定位的全屏容器

### 动画时序
每个子组件通过`animFrame = Math.max(0, frame - startFrame)`计算本地帧号，确保动画从正确的时间点开始。

### SVG图标
使用内联SVG直接绘制简化版图标，保持灵活性和性能。图标设计符合设计文档要求：面条（好吃）、古城（好玩）、地铁（方便）。
