# MultiSceneDemo Design Specification

## Overview
Create a multi-scene video composition with 5 distinct scenes, using @remotion/transitions for professional scene transitions with fade effects.

## Requirements

### Composition Configuration
- **ID**: "MultiSceneDemo"
- **Dimensions**: 1920x1080 (Full HD)
- **FPS**: 30
- **Duration**: 900 frames (30 seconds total)

### Scene Structure
5 scenes, each 180 frames (6 seconds) long:
1. **Scene1Title** - Title scene
2. **Scene2Workflow** - Workflow scene
3. **Scene3Code** - Code scene
4. **Scene4Showcase** - Showcase scene
5. **Scene5CTA** - Call-to-action scene

### Transitions
- **Transition type**: fade
- **Transition duration**: 15 frames (0.5 seconds)
- **Transition library**: @remotion/transitions

## Architecture

### File Structure
```
src/
├── Root.tsx (register Composition)
├── compositions/
│   └── MultiSceneDemo.tsx (main composition)
└── scenes/
    ├── Scene1Title.tsx
    ├── Scene2Workflow.tsx
    ├── Scene3Code.tsx
    ├── Scene4Showcase.tsx
    └── Scene5CTA.tsx
```

### Component Design

#### MultiSceneDemo.tsx
- Uses `<TransitionSeries>` from @remotion/transitions
- Sequences 5 scenes with fade transitions between them
- Each scene wrapped in `<TransitionSeries.Sequence>` with `durationInFrames={180}`
- Each transition uses `fadeTransition` with `timing={15}`

#### Scene Components
Each scene component:
- Uses `AbsoluteFill` as root container
- Has unique background color for visual distinction
- Displays scene name as text
- Contains full animation and content (not just placeholders)

## Implementation Details

### Dependencies
```bash
npm install @remotion/transitions
```

### MultiSceneDemo.tsx Structure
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

### Root.tsx Update
Add new Composition registration:
```tsx
import { MultiSceneDemo } from "./compositions/MultiSceneDemo";

<Composition
  id="MultiSceneDemo"
  component={MultiSceneDemo}
  durationInFrames={900}
  fps={30}
  width={1920}
  height={1080}
/>
```

### Scene Component Template
Each scene follows this pattern:
```tsx
import { AbsoluteFill } from "remotion";

export const Scene1Title: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#ff6b6b" }}>
      {/* Scene content with animations */}
    </AbsoluteFill>
  );
};
```

## Timeline
| Frames | Seconds | Scene | Transition |
|--------|---------|-------|------------|
| 0-180 | 0-6 | Scene1Title | - |
| 180-195 | 6-6.5 | Transition (fade) | Scene1→Scene2 |
| 195-375 | 6.5-12.5 | Scene2Workflow | - |
| 375-390 | 12.5-13 | Transition (fade) | Scene2→Scene3 |
| 390-570 | 13-19 | Scene3Code | - |
| 570-585 | 19-19.5 | Transition (fade) | Scene3→Scene4 |
| 585-765 | 19.5-25.5 | Scene4Showcase | - |
| 765-780 | 25.5-26 | Transition (fade) | Scene4→Scene5 |
| 780-900 | 26-30 | Scene5CTA | - |

## Testing
- Preview in Remotion Studio: `npx remotion studio`
- Verify all 5 scenes appear in sequence
- Verify fade transitions work correctly between scenes
- Verify total duration is 900 frames (30 seconds)

## Notes
- All scenes use complete implementations with animations, not placeholders
- Transition timing (15 frames) provides smooth but quick scene changes
- Each scene gets 6 seconds (180 frames) to display content
- Background colors help distinguish scenes during development
