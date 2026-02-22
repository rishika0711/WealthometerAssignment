const CURRENT_AGE = 65;
const POTENTIAL_AGE = 38;
const YEARS_SOONER = CURRENT_AGE - POTENTIAL_AGE;
const TEXT_DARK = "#333C4A";
const TEXT_MEDIUM = "#55606E";
const TEXT_LIGHT = "#94A3B8";
const BLUE_MEDIUM = "#2563EB";
const BLUE_DARK = "#1D4ED8"; // Figma: "38" darker blue than header
// Left card Figma: "Current Trajectory" = light grey; "65" = dark grey; description = #7C7C7C, Urbanist 12px, 400, center
const LEFT_CARD_TITLE = "#717171";
const LEFT_CARD_NUMBER = "#4E4E4E";
const LEFT_CARD_DESC = "#7C7C7C";

// Figma: Frame 132 — 484 x 131 (Hug), horizontal layout, very light grey background
const CARD_WIDTH = 484;
const CARD_HEIGHT = 131;
const GREEN_BADGE = "#55D36D";
const GREEN_ARROW = "#00BA00"; // Figma: arrow triangle #00BA00, 24×14px
const CARD_RADIUS = 12;

export function FinancialIndependenceCard() {
  return (
    <div className="flex flex-col">
      <h3 className="text-sm font-semibold" style={{ color: TEXT_DARK }}>
        Financial independence age
      </h3>

      <div
        className="relative mt-3 flex w-full flex-row overflow-visible"
        style={{
          width: "100%",
          maxWidth: CARD_WIDTH,
          minHeight: CARD_HEIGHT,
          borderRadius: CARD_RADIUS,
        }}
      >
        {/* Left: Current Trajectory — joined with right card, white, rounded left corners only */}
        <div
          className="flex shrink-0 flex-col items-center justify-center px-5 py-4 text-center"
          style={{
            width: 210,
            minHeight: 125,
            backgroundColor: "#FFFFFF",
            borderTopLeftRadius: CARD_RADIUS,
            borderBottomLeftRadius: CARD_RADIUS,
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          }}
        >
          <p className="text-sm font-normal" style={{ color: LEFT_CARD_TITLE }}>
            Current Trajectory
          </p>
          <p className="mt-2 text-3xl font-bold" style={{ color: LEFT_CARD_NUMBER }}>
            {CURRENT_AGE}
          </p>
          <p
            className="mt-1 font-normal"
            style={{
              color: LEFT_CARD_DESC,
              fontFamily: "var(--font-urbanist), sans-serif",
              fontSize: "12px",
              fontWeight: 400,
              lineHeight: "100%",
              letterSpacing: "0.05em",
            }}
          >
            Based on current savings you have
          </p>
        </div>

        {/* Green arrow badge — pill + triangle; shifted left so arrow does not overlap "38" */}
        <div
          className="absolute left-1/2 top-1/2 z-10 flex -translate-y-1/2 items-center justify-center"
          style={{ transform: "translate(calc(-50% - 20px), -50%)" }}
        >
          <div
            className="inline-flex h-6 items-center overflow-visible rounded-l-lg text-xs font-bold text-white"
            style={{
              backgroundColor: GREEN_BADGE,
              boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
            }}
          >
            <span className="flex items-center gap-1 px-2.5 py-1.5">
              <span className="text-sm leading-none" aria-hidden>✨</span>
              <span>{YEARS_SOONER} years sooner !</span>
            </span>
            {/* Right-pointing triangle — same height as pill (24px), #00BA00, no overlap with numbers */}
            <svg width="12" height="24" viewBox="0 0 12 24" fill="none" className="shrink-0" aria-hidden style={{ filter: "drop-shadow(-1px 1px 1px rgba(0,0,0,0.16))" }}>
              <path d="M0 0 L12 12 L0 24 Z" fill={GREEN_ARROW} />
            </svg>
          </div>
        </div>

        {/* Right: Your Potential — joined with left card, light blue, rounded right corners only */}
        <div
          className="flex shrink-0 flex-col items-center justify-center text-center"
          style={{
            width: 210,
            minHeight: 125,
            padding: "12px 16px",
            gap: 10,
            backgroundColor: "#EFF6FF",
            borderTopRightRadius: CARD_RADIUS,
            borderBottomRightRadius: CARD_RADIUS,
            borderTopLeftRadius: 0,
            borderBottomLeftRadius: 0,
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          }}
        >
          <p className="text-sm font-normal" style={{ color: BLUE_MEDIUM }}>
            Your Potential
          </p>
          <p className="text-3xl font-bold" style={{ color: BLUE_DARK }}>
            {POTENTIAL_AGE}
          </p>
          <p
            className="font-normal"
            style={{
              color: "#294F7C",
              fontFamily: "var(--font-urbanist), sans-serif",
              fontSize: "12px",
              fontWeight: 400,
              lineHeight: "100%",
              letterSpacing: "0.05em",
              maxWidth: 163,
            }}
          >
            By following our personalized roadmap
          </p>
        </div>
      </div>
    </div>
  );
}
