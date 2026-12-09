"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, X } from "lucide-react";
import { RedditIcon } from "@/component/icons/social-icons";

const COMMUNITIES = [
  {
    name: "r/startups",
    audience: "Founders & builders",
    score: 98,
    fit: true,
    rules: ["Flair: Show", "Links OK"],
  },
  {
    name: "r/entrepreneur",
    audience: "Business & growth",
    score: 94,
    fit: true,
    rules: ["Story format", "No spam"],
  },
  {
    name: "r/SaaS",
    audience: "Product strategy",
    score: 91,
    fit: true,
    rules: ["Builder tag", "Launch OK"],
  },
  {
    name: "r/technology",
    audience: "Broad tech news",
    score: 34,
    fit: false,
    rules: ["No self-promo", "Filtered"],
  },
] as const;

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function RedditCommunityFlow() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % COMMUNITIES.length);
    }, 2300);
    return () => window.clearInterval(timer);
  }, [hovered, shouldReduceMotion]);

  const active = COMMUNITIES[activeIndex];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="mt-5 flex h-[184px] flex-col justify-between gap-2.5"
    >
      {/* Top Rule-Lock Inspector Card */}
      <div
        className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-xl border px-3.5 py-2.5 transition-[border-color,background-color] duration-250 ease-[var(--ease-out)] ${
          active.fit
            ? "border-[#FF4500]/35 bg-[#121110]/90"
            : "border-[#f0ece6]/[0.11] bg-[#121110]/70"
        }`}
      >
        {/* Subtle GPU scan sweep on community lock */}
        {!shouldReduceMotion && (
          <motion.span
            key={`sweep-${active.name}`}
            aria-hidden="true"
            initial={{ transform: "translateX(-110%)", opacity: 0 }}
            animate={{ transform: "translateX(220%)", opacity: [0, 0.3, 0] }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent to-transparent ${
              active.fit ? "via-[#FF4500]/18" : "via-[#f0ece6]/10"
            }`}
          />
        )}

        {/* Row 1: Locked Community + Fit Score (keyed together so title & score never desync) */}
        <motion.div
          key={`head-${active.name}`}
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0.3, filter: "blur(1.5px)" }
          }
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          className="relative z-10 flex items-center justify-between gap-2"
        >
          <div className="flex min-w-0 items-center gap-2">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 ${
                active.fit
                  ? "border-[#FF4500]/30 bg-[#FF4500]/12 text-[#FF4500]"
                  : "border-[#f0ece6]/[0.1] bg-[#1d1c1a] text-neutral-500"
              }`}
            >
              <RedditIcon className="h-3.5 w-3.5" />
            </span>

            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-neutral-100">{active.name}</div>
              <div className="truncate text-[10px] text-neutral-500">{active.audience}</div>
            </div>
          </div>

          <span
            className={`shrink-0 font-mono text-sm font-semibold tabular-nums whitespace-nowrap ${
              active.fit ? "text-orange-300" : "text-neutral-500"
            }`}
          >
            {active.score}%
          </span>
        </motion.div>

        {/* Row 2: GPU Fit Meter */}
        <div className="relative z-10 h-1.5 w-full overflow-hidden rounded-full bg-[#f0ece6]/[0.07]">
          <div
            style={{
              transformOrigin: "left center",
              transform: `scaleX(${active.score / 100})`,
              transition: shouldReduceMotion
                ? "none"
                : "transform 340ms var(--ease-out), background-color 220ms ease",
            }}
            className={`h-full rounded-full ${
              active.fit ? "bg-gradient-to-r from-[#FF4500]/80 to-orange-300" : "bg-neutral-600"
            }`}
          />
        </div>

        {/* Row 3: Rule Checks (no blank wait gap) */}
        <motion.div
          key={`rules-${active.name}`}
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0.25, transform: "translateY(3px)", filter: "blur(1.5px)" }
          }
          animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          className="relative z-10 flex items-center gap-1.5"
        >
          {active.rules.map((rule) => (
            <span
              key={rule}
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] whitespace-nowrap ${
                active.fit
                  ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                  : "border-[#f0ece6]/[0.1] bg-[#1d1c1a] text-neutral-400"
              }`}
            >
              {active.fit ? (
                <Check className="h-2.5 w-2.5 shrink-0" />
              ) : (
                <X className="h-2.5 w-2.5 shrink-0 text-neutral-500" />
              )}
              <span>{rule}</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bottom 2x2 Subreddit Candidate Chip Matrix */}
      <div className="grid grid-cols-2 gap-1.5">
        {COMMUNITIES.map((community, index) => {
          const isSelected = index === activeIndex;

          return (
            <button
              key={community.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`flex min-w-0 items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left transition-[transform,background-color,border-color,opacity] duration-150 ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer ${
                isSelected
                  ? community.fit
                    ? "border-[#FF4500]/45 bg-[#2c2926] opacity-100"
                    : "border-[#f0ece6]/[0.2] bg-[#2c2926] opacity-100"
                  : community.fit
                    ? "border-[#f0ece6]/[0.1] bg-[#121110]/75 opacity-80 hover:border-[#f0ece6]/[0.18] hover:opacity-100"
                    : "border-[#f0ece6]/[0.07] bg-[#121110]/55 opacity-60 hover:opacity-90"
              }`}
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    community.fit ? "bg-[#FF4500]" : "bg-neutral-600"
                  }`}
                />
                <span
                  className={`truncate text-[10px] font-medium ${
                    community.fit
                      ? "text-neutral-200"
                      : "text-neutral-500 line-through decoration-neutral-600"
                  }`}
                >
                  {community.name}
                </span>
              </span>

              <span
                className={`shrink-0 font-mono text-[9px] tabular-nums whitespace-nowrap ${
                  isSelected
                    ? community.fit
                      ? "text-orange-300"
                      : "text-neutral-300"
                    : "text-neutral-500"
                }`}
              >
                {community.score}%
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
