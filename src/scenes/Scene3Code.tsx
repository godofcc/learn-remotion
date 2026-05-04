import { AbsoluteFill, useCurrentFrame } from "remotion";

const CODE_TEXT = "const frame = useCurrentFrame();";

export const Scene3Code: React.FC = () => {
  const frame = useCurrentFrame();

  const charsToShow = Math.floor(frame / 2);
  const visibleText = CODE_TEXT.slice(0, Math.min(charsToShow, CODE_TEXT.length));

  const cursorOpacity = Math.sin(frame * 0.3) > 0 ? 1 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: 48,
          color: "white",
          fontFamily: "'Fira Code', 'Courier New', monospace",
          whiteSpace: "pre",
        }}
      >
        {visibleText}
        <span
          style={{
            opacity: cursorOpacity,
            backgroundColor: "white",
            display: "inline-block",
            width: "2px",
            height: "1.2em",
            marginLeft: "2px",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
