const WAVE_D =
  "M0,45 C180,85 360,15 720,40 C1080,65 1260,20 1440,55 L1440,90 L0,90 Z";

/**
 * Animated ocean-wave divider. Two wave layers drift in opposite directions.
 * tone: "deep" fills with the deep teal (blends into dark sections),
 * "sand" fills with the page background (blends into light sections).
 */
export default function WaveDivider({ tone = "deep", className = "" }) {
  const wave = (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="wave-path">
      <path d={WAVE_D} className="wave-path" fillOpacity="0.4" />
    </svg>
  );

  return (
    <div aria-hidden className={`wave-divider ${tone === "sand" ? "wave-sand" : "wave-deep"} ${className}`}>
      <div className="wave-track wave-track--back">
        {wave}
        {wave}
      </div>
      <div className="wave-track wave-track--front">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="wave-path">
          <path d={WAVE_D} className="wave-path" />
        </svg>
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="wave-path">
          <path d={WAVE_D} className="wave-path" />
        </svg>
      </div>
    </div>
  );
}