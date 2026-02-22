"use client";

import { useState } from "react";

const AMOUNTS = [500, 1000, 5000, 6000] as const;

const FUNDS = [
  { 
    name: "HDFC Mid-Cap Fund", 
    stat: "20.0% (3Y)", 
    highlighted: false,
    bgColor: "#FEE2E2",
    iconColor: "#DC2626"
  },
  { 
    name: "Bandhan Small Ca...", 
    stat: "32% (3Y)", 
    highlighted: true,
    bgColor: "#FEF3C7", 
    iconColor: "#D97706"
  },
] as const;

interface RoadmapStepCardProps {
  step: number;
  label?: string;
  title: string;
  description: string;
  ctaLabel: string;
  points: string;
  locked?: boolean;
  isActive?: boolean;
}

export function RoadmapStepCard({
  step,
  label,
  title,
  description,
  ctaLabel,
  points,
  locked = false,
  isActive = false,
}: RoadmapStepCardProps) {
  const [selectedAmount, setSelectedAmount] = useState<number>(500);
  const [customAmount, setCustomAmount] = useState("");

  return (
    <div
      className={`flex h-full min-h-0 flex-col rounded-3xl border-2 bg-white p-6 shadow-sm transition-all ${
        isActive
          ? "border-blue-200 shadow-md"
          : "border-slate-200"
      } ${locked ? "pointer-events-none opacity-75" : ""}`}
    >
      {/* Step header */}
      <div className="flex items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            label === "Critical"
              ? "bg-red-100 text-red-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          Step {step}{label ? `: ${label}` : ""}
        </span>
      </div>
      
      {/* Title and description */}
      <h3 className="mt-4 text-lg font-bold text-slate-800">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>

      {/* Active step content */}
      {isActive && (
        <>
          {/* Commitment amount */}
          <div className="mt-6">
            <p className="text-sm text-slate-700">
              I can commit to saving{" "}
              <span className="font-bold text-slate-800">
                ₹{selectedAmount > 0 ? selectedAmount.toLocaleString("en-IN") : customAmount || "500"}
              </span>{" "}
              monthly
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => {
                    setSelectedAmount(amt);
                    setCustomAmount("");
                  }}
                  className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition-all ${
                    selectedAmount === amt && !customAmount
                      ? "border-blue-500 bg-blue-500 text-white shadow-md"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  ₹{amt === 6000 ? "6,000" : amt.toLocaleString("en-IN")}
                </button>
              ))}
              <input
                type="text"
                placeholder="Enter amount"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value);
                  if (e.target.value) setSelectedAmount(0);
                }}
                className="w-32 rounded-full border-2 border-slate-200 px-4 py-2 text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Recommended Funds */}
          <div className="mt-6">
            <p className="text-sm font-bold text-slate-700">
              Recommended Funds (Top performers)
            </p>
            <div className="mt-3 flex flex-col gap-3">
              {FUNDS.map((fund) => (
                <div
                  key={fund.name}
                  className={`flex items-center gap-3 rounded-xl border-2 p-3 ${
                    fund.highlighted
                      ? "border-red-300 bg-red-50"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <div
                    className="h-10 w-10 shrink-0 rounded-lg"
                    style={{ backgroundColor: fund.bgColor }}
                  >
                    <div
                      className="flex h-full w-full items-center justify-center rounded-lg text-xs font-bold"
                      style={{ color: fund.iconColor }}
                    >
                      {fund.name.charAt(0)}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {fund.name}
                    </p>
                    <p className="text-xs text-slate-500">{fund.stat}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* CTA Button */}
      <div className="mt-auto flex flex-shrink-0 flex-col gap-2 pt-6">
        <button
          type="button"
          disabled={locked}
          className={`flex w-full items-center justify-center gap-3 rounded-xl py-4 text-sm font-bold transition-all ${
            isActive
              ? "bg-blue-500 text-white shadow-lg hover:bg-blue-600"
              : locked
              ? "bg-slate-200 text-slate-400"
              : "bg-slate-300 text-slate-600"
          }`}
        >
          {ctaLabel}
          <span
            className={`rounded-full px-2 py-1 text-xs font-bold ${
              isActive 
                ? "bg-blue-400 text-white" 
                : locked
                ? "bg-slate-300 text-slate-500"
                : "bg-slate-400 text-white"
            }`}
          >
            {points}
          </span>
        </button>
        
        {/* Footer text */}
        {isActive && step === 1 && (
          <p className="flex items-center gap-2 text-xs text-slate-500">
            <span className="text-yellow-500">⚡</span> 
            Express setup: Complete in under 3 minutes
          </p>
        )}
        {locked && (
          <p className="flex items-center gap-2 text-xs text-slate-500">
            <span>🔒</span> 
            Complete step 1 (critical) to unlock
          </p>
        )}
      </div>
    </div>
  );
}