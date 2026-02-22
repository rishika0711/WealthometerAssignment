import { Header } from "@/components/Header";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { WealthUpScoreCard } from "@/components/WealthUpScoreCard";
import { FinancialIndependenceCard } from "@/components/FinancialIndependenceCard";
import { ScoreBreakdown } from "@/components/ScoreBreakdown";
import { RoadmapSection } from "@/components/RoadmapSection";

const USER_NAME = "Ankit";
const USER_AGE = 28;

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      <Header />

      <main className="mx-auto max-w-[1307px] px-6 pb-16 pt-6">
        <div
          className="flex min-h-[397px] flex-col rounded-[20px] bg-white p-8 shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
          style={{ gap: "28px" }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[#333C4A]">
                Good Morning, {USER_NAME}!
              </h1>
              <p className="mt-2 text-sm font-normal text-[#333C4A]">
                At <span className="font-bold">{USER_AGE}</span>, your income is strong, but your wealth
                efficiency is lagging.
              </p>
            </div>
            <div className="flex shrink-0">
              <VerifiedBadge />
            </div>
          </div>

          {/* Score + Financial Independence + Breakdown — top-aligned so left and right start on same line */}
          <div className="grid flex-1 gap-6 lg:grid-cols-3 lg:items-start">
            <div className="min-h-0 lg:col-span-1">
              <WealthUpScoreCard />
            </div>
            <div className="flex min-h-0 flex-col gap-6 lg:col-span-2">
              <FinancialIndependenceCard />
              <ScoreBreakdown />
            </div>
          </div>
        </div>

        {/* Roadmap — outside first card */}
        <div className="mt-8">
          <RoadmapSection />
        </div>
      </main>
    </div>
  );
}
