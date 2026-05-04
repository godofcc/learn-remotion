import {
  AbsoluteFill,
  random,
  useCurrentFrame,
} from "remotion";
import { TransitionSeries } from "@remotion/transitions";
import { springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { Scene1Title } from "../scenes/Scene1Title";
import { Scene2Workflow } from "../scenes/Scene2Workflow";
import { Scene3Code } from "../scenes/Scene3Code";
import { Scene4Showcase } from "../scenes/Scene4Showcase";
import { Scene5CTA } from "../scenes/Scene5CTA";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  speed: number;
}

const PARTICLE_COUNT = 30;
const PARTICLE_COLORS = [
  "rgba(0, 0, 0, 0.3)",
  "rgba(59, 130, 246, 0.8)",
  "rgba(139, 92, 246, 0.8)",
  "rgba(245, 158, 11, 0.8)",
  "rgba(16, 185, 129, 0.8)"
];

const generateParticles = (): Particle[] => {
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => {
    const seed = `particles-${i}`;
    return {
      id: i,
      x: random(`${seed}-x`) * 1920,
      y: random(`${seed}-y`) * 1080,
      size: 4 + random(`${seed}-size`) * 8,
      color: PARTICLE_COLORS[Math.floor(random(`${seed}-color`) * PARTICLE_COLORS.length)],
      speed: 0.5 + random(`${seed}-speed`) * 0.5,
    };
  });
};

const PARTICLES = generateParticles();

const Particle: React.FC<{ particle: Particle }> = ({ particle }) => {
  const frame = useCurrentFrame();
  const y = particle.y - frame * particle.speed;
  const opacity = Math.max(0, 1 - (1080 - y) / 400);
  
  return (
    <div
      style={{
        position: "absolute",
        left: particle.x,
        top: y,
        width: particle.size,
        height: particle.size,
        borderRadius: "50%",
        backgroundColor: particle.color,
        opacity,
      }}
    />
  );
};

const ParticleBackground: React.FC = () => {
  return (
    <div style={{
      position: "absolute",
      width: "100%",
      height: "100%",
      zIndex: 1,
      pointerEvents: "none",
    }}>
      {PARTICLES.map((particle) => (
        <Particle key={particle.id} particle={particle} />
      ))}
    </div>
  );
};

export const MultiSceneDemo: React.FC = () => {
  return (
    <AbsoluteFill>
      <ParticleBackground />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={180}>
          <Scene1Title />
        </TransitionSeries.Sequence>
        
        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({
            config: { damping: 20, stiffness: 120 },
            durationInFrames: 15,
          })}
        />
        
        <TransitionSeries.Sequence durationInFrames={180}>
          <Scene2Workflow />
        </TransitionSeries.Sequence>
        
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({
            config: { damping: 20, stiffness: 120 },
            durationInFrames: 20,
          })}
        />
        
        <TransitionSeries.Sequence durationInFrames={180}>
          <Scene3Code />
        </TransitionSeries.Sequence>
        
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-top" })}
          timing={springTiming({
            config: { damping: 20, stiffness: 120 },
            durationInFrames: 25,
          })}
        />
        
        <TransitionSeries.Sequence durationInFrames={180}>
          <Scene4Showcase />
        </TransitionSeries.Sequence>
        
        <TransitionSeries.Transition
          presentation={flip({ direction: "from-right" })}
          timing={springTiming({
            config: { damping: 20, stiffness: 120 },
            durationInFrames: 30,
          })}
        />
        
        <TransitionSeries.Sequence durationInFrames={180}>
          <Scene5CTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
