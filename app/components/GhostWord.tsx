interface GhostWordProps {
  text: string;
  color: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  fontSize: number;
  y: number;
  className?: string;
}

/**
 * Renders a decorative Anton display word/phrase as an inline SVG that fills
 * 100% of its container width without overflowing or wrapping.
 */
export function GhostWord({
  text,
  color,
  viewBoxWidth,
  viewBoxHeight,
  fontSize,
  y,
  className = "",
}: GhostWordProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full select-none pointer-events-none overflow-hidden ${className}`}
    >
      <svg
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        className="w-full h-auto block"
        preserveAspectRatio="none"
      >
        <text
          x="0"
          y={y}
          fill={color}
          fontFamily="var(--font-anton), Impact, sans-serif"
          fontSize={fontSize}
          textLength={viewBoxWidth}
          lengthAdjust="spacingAndGlyphs"
          style={{ textTransform: "uppercase" }}
        >
          {text}
        </text>
      </svg>
    </div>
  );
}
