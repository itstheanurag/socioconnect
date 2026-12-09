"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

type PlatformId = "x" | "linkedin" | "instagram" | "youtube";

const PLATFORM_RULES: Record<
  PlatformId,
  {
    label: string;
    shortLabel: string;
    ratio: string;
    format: string;
    sx: number;
    sy: number;
    rules: Array<{ check: string; value: string; fill: number }>;
  }
> = {
  x: {
    label: "X",
    shortLabel: "X",
    ratio: "16:9",
    format: "Card",
    sx: 1.0,
    sy: 0.56,
    rules: [
      { check: "Char limit", value: "248/280", fill: 0.88 },
      { check: "Thread split", value: "6 parts", fill: 0.6 },
      { check: "Link card", value: "16:9 OK", fill: 0.92 },
    ],
  },
  linkedin: {
    label: "LinkedIn",
    shortLabel: "LinkedIn",
    ratio: "4:5",
    format: "PDF",
    sx: 0.78,
    sy: 0.96,
    rules: [
      { check: "Body cap", value: "1.4k/3k", fill: 0.47 },
      { check: "PDF slides", value: "5 pages", fill: 0.72 },
      { check: "Hashtags", value: "3 tags", fill: 0.65 },
    ],
  },
  instagram: {
    label: "Instagram",
    shortLabel: "Insta",
    ratio: "4:5",
    format: "Carousel",
    sx: 0.78,
    sy: 0.96,
    rules: [
      { check: "Aspect ratio", value: "4:5 crop", fill: 0.84 },
      { check: "Slides", value: "5/10", fill: 0.5 },
      { check: "Caption", value: "412/2.2k", fill: 0.34 },
    ],
  },
  youtube: {
    label: "YouTube",
    shortLabel: "YouTube",
    ratio: "9:16",
    format: "Short",
    sx: 0.54,
    sy: 1.0,
    rules: [
      { check: "Shorts ratio", value: "9:16 HD", fill: 0.95 },
      { check: "Title cap", value: "62/100", fill: 0.62 },
      { check: "Captions", value: "EN-US", fill: 1.0 },
    ],
  },
};

const PLATFORM_ORDER: PlatformId[] = ["x", "linkedin", "instagram", "youtube"];
const STAGGER_S = [0, 0.045, 0.085] as const;
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function FormatGuardrailsVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % PLATFORM_ORDER.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [hovered, shouldReduceMotion]);

  const selected = PLATFORM_ORDER[selectedIndex];
  const active = PLATFORM_RULES[selected];

  const leftInset = selectedIndex * 25;
  const rightInset = (3 - selectedIndex) * 25;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="mt-5 flex h-[184px] flex-col justify-between"
    >
      {/* Dual-Layer clip-path Tab Bar */}
      <div className="relative rounded-full border border-[#f0ece6]/[0.09] bg-[#121110]/85 p-1">
        {/* Interactive Base Track */}
        <div className="grid grid-cols-4">
          {PLATFORM_ORDER.map((id, idx) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="min-w-0 truncate rounded-full py-1 text-center font-mono text-[10px] text-neutral-400 transition-[color,transform] duration-150 ease-[var(--ease-out)] hover:text-neutral-200 active:scale-[0.97] cursor-pointer"
            >
              <span className="sm:hidden">{PLATFORM_RULES[id].shortLabel}</span>
              <span className="hidden sm:inline">{PLATFORM_RULES[id].label}</span>
            </button>
          ))}
        </div>

        {/* Clipped Active Pill Overlay */}
        <div
          aria-hidden="true"
          style={{
            clipPath: `inset(0 ${rightInset}% 0 ${leftInset}% round 9999px)`,
            transition: shouldReduceMotion ? "none" : "clip-path 260ms var(--ease-out)",
          }}
          className="pointer-events-none absolute inset-1 grid grid-cols-4 rounded-full bg-[#2c2926] text-neutral-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          {PLATFORM_ORDER.map((id) => (
            <div
              key={id}
              className="min-w-0 truncate py-1 text-center font-mono text-[10px] font-medium text-neutral-100"
            >
              <span className="sm:hidden">{PLATFORM_RULES[id].shortLabel}</span>
              <span className="hidden sm:inline">{PLATFORM_RULES[id].label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Split View: Morphing Aspect Frame + Airy Guardrail Meters */}
      <div className="mt-3 flex flex-1 items-center gap-3.5 sm:gap-4">
        {/* Left: Live Morphing Aspect-Ratio Blueprint */}
        <div className="relative flex h-[126px] w-[96px] shrink-0 items-center justify-center rounded-lg border border-dashed border-[#f0ece6]/[0.12] bg-[#121110]/45 sm:w-[108px]">
          {/* Subtle corner registration marks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1.5 top-1.5 h-1.5 w-1.5 border-l border-t border-[#f0ece6]/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 top-1.5 h-1.5 w-1.5 border-r border-t border-[#f0ece6]/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 left-1.5 h-1.5 w-1.5 border-b border-l border-[#f0ece6]/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 right-1.5 h-1.5 w-1.5 border-b border-r border-[#f0ece6]/25"
          />

          {/* Scaled Frame Shape (pure GPU scaleX/scaleY) */}
          <div
            aria-hidden="true"
            style={{
              width: 78,
              height: 78,
              transform: `scaleX(${active.sx}) scaleY(${active.sy})`,
              transition: shouldReduceMotion ? "none" : "transform 320ms var(--ease-out)",
            }}
            className="rounded-md border border-rose-400/45 bg-[#2c2926]/90 shadow-[0_8px_20px_-10px_rgba(0,0,0,0.8)]"
          />

          {/* Unscaled Razor-Sharp Ratio Overlay */}
          <motion.div
            key={`ratio-${selected}`}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0.25, transform: "scale(0.95)", filter: "blur(1.5px)" }
            }
            animate={{ opacity: 1, transform: "scale(1)", filter: "blur(0px)" }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
          >
            <span className="font-mono text-xs font-semibold text-neutral-100 tabular-nums">
              {active.ratio}
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-rose-300/90">
              {active.format}
            </span>
          </motion.div>
        </div>

        {/* Right: Airy Guardrail Meter Rows (instantaneous transition, zero blank flash) */}
        <div className="min-w-0 flex-1">
          <div key={selected} className="flex flex-col divide-y divide-[#f0ece6]/[0.07]">
            {active.rules.map((rule, index) => (
              <motion.div
                key={rule.check}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0.2, transform: "translateY(4px)", filter: "blur(1.5px)" }
                }
                animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
                transition={{
                  delay: shouldReduceMotion ? 0 : STAGGER_S[index],
                  duration: 0.2,
                  ease: EASE_OUT,
                }}
                className="py-2 first:pt-0.5 last:pb-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-400" />
                    <span className="truncate text-[11px] font-medium text-neutral-200">
                      {rule.check}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-neutral-400 tabular-nums whitespace-nowrap">
                    {rule.value}
                  </span>
                </div>

                <div className="mt-1.5 h-[2px] w-full overflow-hidden rounded-full bg-[#f0ece6]/[0.08]">
                  <motion.div
                    initial={shouldReduceMotion ? false : { transform: "scaleX(0)" }}
                    animate={{ transform: `scaleX(${rule.fill})` }}
                    transition={{
                      delay: shouldReduceMotion ? 0 : STAGGER_S[index],
                      duration: 0.32,
                      ease: EASE_OUT,
                    }}
                    style={{ transformOrigin: "left center" }}
                    className="h-full rounded-full bg-emerald-400/75"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
