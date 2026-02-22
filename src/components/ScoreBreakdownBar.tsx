interface ScoreBreakdownBarProps {
  label: string;
  score: number;
  max?: number;
}

const TEXT_DARK = "#333C4A";
const TEXT_MEDIUM = "#64748B";

function progressGradient(score: number, max: number): string {
  const pct = score / max;
  if (pct <= 0) return "linear-gradient(to right, #EF4444, #EF4444)";
  if (pct >= 1) return "linear-gradient(to right, #EF4444, #F97316, #22C55E)";
  if (pct < 0.5) return "linear-gradient(to right, #EF4444, #F97316)";
  return "linear-gradient(to right, #EF4444, #F97316, #22C55E)";
}

export function ScoreBreakdownBar({
  label,
  score,
  max = 20,
}: ScoreBreakdownBarProps) {
  const pct = Math.min(score / max, 1);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-normal" style={{ color: TEXT_DARK }}>{label}</span>
        <span className="shrink-0 text-sm font-normal" style={{ color: TEXT_MEDIUM }}>{score}/{max}</span>
      </div>
      <div className="h-2 w-full min-w-0 overflow-hidden rounded-full bg-[#F1F5F9]">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct * 100}%`,
            background: progressGradient(score, max),
          }}
        />
      </div>
    </div>
  );
}