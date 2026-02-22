import { ScoreBreakdownBar } from "./ScoreBreakdownBar";

const TEXT_DARK = "#333C4A";

// 3-column grid: Row 1 = Emergency Funds, Health Insurance, Life Insurance; Row 2 = Liquidity, Investments, Savings
const BREAKDOWN_ITEMS = [
  { label: "Emergency Funds", score: 0, max: 20 },
  { label: "Health Insurance", score: 20, max: 20 },
  { label: "Life Insurance", score: 7, max: 20 },
  { label: "Liquidity", score: 11, max: 20 },
  { label: "Investments", score: 20, max: 20 },
  { label: "Savings", score: 16, max: 20 },
];

export function ScoreBreakdown() {
  return (
    <div className="flex flex-1 flex-col pt-2">
      <h3 className="text-left text-sm font-semibold" style={{ color: TEXT_DARK }}>
        Your score breakdown
      </h3>
      <div className="mt-4 grid grid-cols-3 gap-x-6 gap-y-6">
        {BREAKDOWN_ITEMS.map((item) => (
          <ScoreBreakdownBar
            key={item.label}
            label={item.label}
            score={item.score}
            max={item.max}
          />
        ))}
      </div>
    </div>
  );
}