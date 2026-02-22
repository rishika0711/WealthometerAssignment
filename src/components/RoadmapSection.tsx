import { RoadmapStepCard } from "./RoadmapStepCard";

const STEPS = [
  {
    step: 1,
    label: "Critical",
    title: "Build your safety net (Emergency fund)",
    description:
      "Ankit, avoid a potential 2-year setback. Build your emergency fund to be risk-free within the next 6 months.",
    ctaLabel: "Start Investing Today",
    points: "+20 pts",
    locked: false,
    isActive: true,
  },
  {
    step: 2,
    title: "Optimize investments",
    description:
      "Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile.",
    ctaLabel: "Begin Investing",
    points: "+12 pts",
    locked: true,
    isActive: false,
  },
  {
    step: 3,
    title: "Maximize growth",
    description:
      "Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient Investment vehicles.",
    ctaLabel: "Analyse your Mutual Funds",
    points: "+8 pts",
    locked: true,
    isActive: false,
  },
] as const;

export function RoadmapSection() {
  return (
    <section className="mt-8">
      <h2 className="text-base font-semibold text-[#333C4A]">
        Your personalized roadmap to <span className="font-bold">70+ WealthUp score</span>
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch">
        {STEPS.map((s) => (
          <RoadmapStepCard
            key={s.step}
            step={s.step}
            label={s.label}
            title={s.title}
            description={s.description}
            ctaLabel={s.ctaLabel}
            points={s.points}
            locked={s.locked}
            isActive={s.isActive}
          />
        ))}
      </div>
    </section>
  );
}
