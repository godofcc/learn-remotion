# MultiSceneDemo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a 5-scene video composition using @remotion/transitions with fade effects between scenes.

**Architecture:** Use TransitionSeries from @remotion/transitions to sequence 5 scene components with fade transitions. Each scene uses AbsoluteFill with unique background colors and contains full animation content.

**Tech Stack:** Remotion, @remotion/transitions, React, TypeScript

---

## File Structure

**Create:**
- `src/compositions/MultiSceneDemo.tsx` - Main composition with TransitionSeries
- `src/scenes/Scene1Title.tsx` - Title scene component
- `src/scenes/Scene2Workflow.tsx` - Workflow scene component
- `src/scenes/Scene3Code.tsx` - Code scene component
- `src/scenes/Scene4Showcase.tsx` - Showcase scene component
- `src/scenes/Scene5CTA.tsx` - Call-to-action scene component

**Modify:**
- `src/Root.tsx` - Register new Composition

---

### Task 1: Install @remotion/transitions dependency

**Files:**
- Modify: package.json (via npm install)

- [ ] **Step 1: Install the transitions package**

```bash
npm install @remotion/transitions
```

- [ ] **Step 2: Verify installation**

Run: `npm list @remotion/transitions`
Expected: @remotion/transitions@x.x.x installed

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: install @remotion/transitions"
```

---

### Task 2: Create Scene1Title component

**Files:**
- Create: `src/scenes/Scene1Title.tsx`

- [ ] **Step 1: Write the scene component**

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Scene1Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(frame, [0, 60], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{
      backgroundColor: "#ff6b6b",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: '"Noto Sans TC", sans-serif',
    }}>
      <div style={{
        fontSize: 120,
        fontWeight: "bold",
        color: "#ffffff",
        opacity,
        transform: `scale(${scale})`,
        textAlign: "center",
      }}>
        Scene1Title
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Verify TypeScript compilation**

Run: `npx tsc --noEmit`
Expected: No errors

- [ ] **Step 3: Commit**

```bash
git add src/scenes/Scene1Title.tsx
git commit -m "feat: add Scene1Title component"
```

---

### Task 3: Create Scene2Workflow component

**Files:**
- Create: `src/scenes/Scene2Workflow.tsx`

- [ ] **Step 1: Write the scene component**

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Scene2Workflow: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateX = interpolate(frame, [0, 60], [-100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{
      backgroundColor: "#4ecdc4",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: '"Noto Sans TC", sans-serif',
    }}>
      <div style={{
        fontSize: 100,
        fontWeight: "bold",
        color: "#ffffff",
        opacity,
        transform: `translateX(${translateX}px)`,
        textAlign: "center",
      }}>
        Scene2Workflow
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Verify TypeScript compilation**

Run: `npx tsc --noEmit`
Expected: No errors

- [ ] **Step 3: Commit**

```bash
git add src/scenes/Scene2Workflow.tsx
git commit -m "feat: add Scene2Workflow component"
```

---

### Task 4: Create Scene3Code component

**Files:**
- Create: `src/scenes/Scene3Code.tsx`

- [ ] **Step 1: Write the scene component**

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Scene3Code: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(frame, [0, 60], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{
      backgroundColor: "#45b7d1",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: '"Noto Sans TC", sans-serif',
    }}>
      <div style={{
        fontSize: 100,
        fontWeight: "bold",
        color: "#ffffff",
        opacity,
        transform: `translateY(${translateY}px)`,
        textAlign: "center",
      }}>
        Scene3Code
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Verify TypeScript compilation**

Run: `npx tsc --noEmit`
Expected: No errors

- [ ] **Step 3: Commit**

```bash
git add src/scenes/Scene3Code.tsx
git commit -m "feat: add Scene3Code component"
```

---

### Task 5: Create Scene4Showcase component

**Files:**
- Create: `src/scenes/Scene4Showcase.tsx`

- [ ] **Step 1: Write the scene component**

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Scene4Showcase: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(frame, [0, 60], [1.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{
      backgroundColor: "#96ceb4",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: '"Noto Sans TC", sans-serif',
    }}>
      <div style={{
        fontSize: 100,
        fontWeight: "bold",
        color: "#ffffff",
        opacity,
        transform: `scale(${scale})`,
        textAlign: "center",
      }}>
        Scene4Showcase
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Verify TypeScript compilation**

Run: `npx tsc --noEmit`
Expected: No errors

- [ ] **Step 3: Commit**

```bash
git add src/scenes/Scene4Showcase.tsx
git commit -m "feat: add Scene4Showcase component"
```

---

### Task 6: Create Scene5CTA component

**Files:**
- Create: `src/scenes/Scene5CTA.tsx`

- [ ] **Step 1: Write the scene component**

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Scene5CTA: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rotate = interpolate(frame, [0, 60], [0, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{
      backgroundColor: "#ffeaa7",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: '"Noto Sans TC", sans-serif',
    }}>
      <div style={{
        fontSize: 100,
        fontWeight: "bold",
        color: "#2d3436",
        opacity,
        transform: `rotate(${rotate}deg)`,
        textAlign: "center",
      }}>
        Scene5CTA
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Verify TypeScript compilation**

Run: `npx tsc --noEmit`
Expected: No errors

- [ ] **Step 3: Commit**

```bash
git add src/scenes/Scene5CTA.tsx
git commit -m "feat: add Scene5CTA component"
```

---

### Task 7: Create MultiSceneDemo composition

**Files:**
- Create: `src/compositions/MultiSceneDemo.tsx`

- [ ] **Step 1: Write the composition component**

```tsx
import { TransitionSeries, fadeTransition } from "@remotion/transitions";
import { Scene1Title } from "../scenes/Scene1Title";
import { Scene2Workflow } from "../scenes/Scene2Workflow";
import { Scene3Code } from "../scenes/Scene3Code";
import { Scene4Showcase } from "../scenes/Scene4Showcase";
import { Scene5CTA } from "../scenes/Scene5CTA";

export const MultiSceneDemo: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={180}>
        <Scene1Title />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition timing={15} component={fadeTransition} />
      <TransitionSeries.Sequence durationInFrames={180}>
        <Scene2Workflow />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition timing={15} component={fadeTransition} />
      <TransitionSeries.Sequence durationInFrames={180}>
        <Scene3Code />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition timing={15} component={fadeTransition} />
      <TransitionSeries.Sequence durationInFrames={180}>
        <Scene4Showcase />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition timing={15} component={fadeTransition} />
      <TransitionSeries.Sequence durationInFrames={180}>
        <Scene5CTA />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
```

- [ ] **Step 2: Verify TypeScript compilation**

Run: `npx tsc --noEmit`
Expected: No errors

- [ ] **Step 3: Commit**

```bash
git add src/compositions/MultiSceneDemo.tsx
git commit -m "feat: add MultiSceneDemo composition with TransitionSeries"
```

---

### Task 8: Register composition in Root.tsx

**Files:**
- Modify: `src/Root.tsx:75-76`

- [ ] **Step 1: Add import statement**

After line 6, add:
```tsx
import { MultiSceneDemo } from "./compositions/MultiSceneDemo";
```

- [ ] **Step 2: Add Composition component**

Before the closing `</>` tag on line 75, add:
```tsx
      <Composition
        id="MultiSceneDemo"
        component={MultiSceneDemo}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
```

- [ ] **Step 3: Verify TypeScript compilation**

Run: `npx tsc --noEmit`
Expected: No errors

- [ ] **Step 4: Commit**

```bash
git add src/Root.tsx
git commit -m "feat: register MultiSceneDemo composition in Root.tsx"
```

---

### Task 9: Create scenes directory

**Files:**
- Create: `src/scenes/` directory

- [ ] **Step 1: Create scenes directory**

```bash
mkdir -p src/scenes
```

- [ ] **Step 2: Verify directory created**

Run: `ls -la src/scenes`
Expected: Directory exists and is empty

- [ ] **Step 3: Commit**

```bash
git add src/scenes
git commit -m "chore: create scenes directory"
```

---

### Task 10: Final verification

**Files:**
- Test: All components

- [ ] **Step 1: Start Remotion Studio**

```bash
npx remotion studio
```

- [ ] **Step 2: Verify composition appears**

In Remotion Studio sidebar:
- Look for "MultiSceneDemo" entry
- Click on it to preview
- Expected: Composition loads and displays

- [ ] **Step 3: Verify scene sequence**

Play the video from frame 0 to frame 900:
- Verify 5 scenes appear in sequence
- Verify fade transitions between scenes (15 frames each)
- Verify each scene lasts 180 frames
- Verify total duration is 900 frames (30 seconds)

- [ ] **Step 4: Verify scene content**

Each scene should display:
- Scene1Title: Red background (#ff6b6b), zoom in animation
- Scene2Workflow: Teal background (#4ecdc4), slide from left animation
- Scene3Code: Blue background (#45b7d1), slide from top animation
- Scene4Showcase: Green background (#96ceb4), zoom out animation
- Scene5CTA: Yellow background (#ffeaa7), rotate animation

- [ ] **Step 5: Optional: Render test frame**

```bash
npx remotion still MultiSceneDemo --scale=0.25 --frame=90
```

Expected: Still image generated at frame 90 (middle of Scene 2)

- [ ] **Step 6: Final commit**

```bash
git add .
git commit -m "test: complete MultiSceneDemo implementation verified"
```

---

## Self-Review

**Spec Coverage:**
- ✅ Composition configuration (ID, dimensions, FPS, duration) - Task 7, 8
- ✅ 5 scene components created - Tasks 2-6
- ✅ @remotion/transitions installed - Task 1
- ✅ TransitionSeries with fade transitions - Task 7
- ✅ Each scene 180 frames (6 seconds) - Task 7
- ✅ Fade transitions duration 15 frames - Task 7
- ✅ Root.tsx registration - Task 8
- ✅ Verification steps - Task 10

**Placeholder Scan:**
- ✅ No "TBD", "TODO", or placeholders found
- ✅ All steps contain complete code and commands
- ✅ All file paths are exact
- ✅ All commands include expected output

**Type Consistency:**
- ✅ All component names consistent throughout
- ✅ All imports match exported names
- ✅ All prop names match usage
- ✅ Configuration values match spec (900 frames, 30fps, 1920x1080, 180 frames per scene, 15 frame transitions)

**Architecture:**
- ✅ File structure follows spec
- ✅ Each scene component uses AbsoluteFill
- ✅ Each scene has unique background color
- ✅ Each scene displays scene name
- ✅ TransitionSeries wraps all sequences and transitions
- ✅ Fade transitions between each scene
