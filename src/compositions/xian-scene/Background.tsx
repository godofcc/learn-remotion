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
