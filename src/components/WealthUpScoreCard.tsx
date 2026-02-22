"use client";

import { useState, useRef, useEffect } from "react";

const SCORE = 43;
const TARGET = 70;
const GAP = TARGET - SCORE;
const PEER_PERCENT = 46;
const CARD_WIDTH = 398;
const CARD_HEIGHT = 294.5;
const SIZE = 180;
const STROKE = 18;
const RADIUS = (SIZE - STROKE) / 2;
const CENTER = SIZE / 2;
const HALF_CIRCUMFERENCE = Math.PI * RADIUS;
const progressLength = (SCORE / 100) * HALF_CIRCUMFERENCE;

const TARGET_ANGLE = Math.PI - 0.7 * Math.PI;
const TARGET_X = CENTER + RADIUS * Math.cos(TARGET_ANGLE);
const TARGET_Y = CENTER + RADIUS * Math.sin(TARGET_ANGLE);
const TANGENT_LEN = 8;
const TARGET_X1 = TARGET_X - TANGENT_LEN * Math.sin(TARGET_ANGLE);
const TARGET_Y1 = TARGET_Y + TANGENT_LEN * Math.cos(TARGET_ANGLE);
const TARGET_X2 = TARGET_X + TANGENT_LEN * Math.sin(TARGET_ANGLE);
const TARGET_Y2 = TARGET_Y - TANGENT_LEN * Math.cos(TARGET_ANGLE);
const TOOLTIP_CENTER_X = CENTER + 12;
const POINTER_TIP_Y = 24;

const TEXT_DARK = "#333C4A";

export function WealthUpScoreCard() {
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        tooltipOpen &&
        triggerRef.current &&
        tooltipRef.current &&
        !triggerRef.current.contains(e.target as Node) &&
        !tooltipRef.current.contains(e.target as Node)
      ) {
        setTooltipOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [tooltipOpen]);

  const arcPath = `M ${CENTER - RADIUS},${CENTER} A ${RADIUS},${RADIUS} 0 0 1 ${CENTER + RADIUS},${CENTER}`;
  const dashedPath = `M ${TOOLTIP_CENTER_X} ${POINTER_TIP_Y} Q ${(TOOLTIP_CENTER_X + TARGET_X) / 2} ${(POINTER_TIP_Y + TARGET_Y) / 2} ${TARGET_X} ${TARGET_Y}`;

  return (
    <div
      className="flex min-w-0 flex-col items-center rounded-[16px] bg-white px-6 pb-6 pt-0"
      style={{
        width: "100%",
        maxWidth: CARD_WIDTH,
        minHeight: CARD_HEIGHT,
        boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      <div className="relative flex flex-1 flex-col items-center justify-start w-full">
        <div
          className="relative"
          style={{ width: SIZE, height: SIZE }}
          aria-label={`WealthUp Score ${SCORE} out of 100`}
        >
          <svg
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="overflow-visible"
          >
            <defs>
              <linearGradient id="scoreGradientWealth" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#FF8C42" />
              </linearGradient>
            </defs>
            <path
              d={arcPath}
              fill="none"
              stroke="#F0F0F0"
              strokeWidth={STROKE}
              strokeLinecap="round"
            />
            <path
              d={arcPath}
              fill="none"
              stroke="url(#scoreGradientWealth)"
              strokeWidth={STROKE}
              strokeLinecap="round"
              strokeDasharray={`${progressLength} ${HALF_CIRCUMFERENCE}`}
              strokeDashoffset={0}
              className="transition-all duration-1000 ease-out"
            />
            <line
              x1={TARGET_X1}
              y1={TARGET_Y1}
              x2={TARGET_X2}
              y2={TARGET_Y2}
              stroke="#B0B0B0"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
            {tooltipOpen && (
              <path
                d={dashedPath}
                fill="none"
                stroke="#6B7280"
                strokeWidth="1.5"
                strokeDasharray="5 4"
                strokeLinecap="round"
              />
            )}
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
            <span className="text-5xl font-bold" style={{ color: TEXT_DARK }}>{SCORE}</span>
          </div>

          {/* Trigger on the arc: solid white circle; dashed line connects it to tooltip */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setTooltipOpen((o) => !o)}
            onMouseEnter={() => setTooltipOpen(true)}
            onMouseLeave={() => setTooltipOpen(false)}
            className="absolute cursor-pointer rounded-full bg-white outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2"
            style={{
              left: TARGET_X - 10,
              top: TARGET_Y - 10,
              width: 20,
              height: 20,
            }}
            aria-expanded={tooltipOpen}
            aria-haspopup="true"
            aria-label="Show score target message"
          />

          {tooltipOpen && (
            <div
              ref={tooltipRef}
              role="tooltip"
              className="absolute z-20"
              style={{
                left: "50%",
                top: 0,
                transform: `translate(calc(-50% + ${TOOLTIP_CENTER_X - CENTER}px), -100%)`,
              }}
              onMouseEnter={() => setTooltipOpen(true)}
              onMouseLeave={() => setTooltipOpen(false)}
            >
              <div className="rounded-lg bg-slate-50 px-4 py-2.5 text-center text-sm shadow-[0_2px_10px_rgba(0,0,0,0.08)] border border-slate-200/80">
                You need <span className="font-bold" style={{ color: TEXT_DARK }}>+{GAP}</span> points to reach a <span className="font-bold text-emerald-600">good</span> score of <span className="font-bold" style={{ color: TEXT_DARK }}>{TARGET}</span>
              </div>
              {/* Solid blue upward-pointing triangle (tooltip pointer) */}
              <div
                className="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-x-[6px] border-b-[8px] border-solid border-x-transparent"
                style={{ borderBottomColor: "#4A90E2" }}
                aria-hidden
              />
            </div>
          )}
        </div>

        <p className="mt-3 text-center text-sm font-normal" style={{ color: TEXT_DARK }}>
          Current WealthUp Score
        </p>
        <p className="mt-1.5 text-center text-sm font-normal" style={{ color: TEXT_DARK }}>
          Better than <span className="font-bold">{PEER_PERCENT}%</span> of peers
        </p>
      </div>
    </div>
  );
}