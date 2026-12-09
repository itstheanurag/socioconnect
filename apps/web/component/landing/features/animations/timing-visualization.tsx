"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  LinkedInIcon,
  RedditIcon,
  InstagramIcon,
  YouTubeIcon,
} from "@/component/icons/social-icons";

const platforms = [
  {
    name: "LinkedIn",
    icon: LinkedInIcon,
    color: "#0A66C2",
    time: "09:30",
    reach: "+42% reach",
    start: 14,
    width: 26,
    peakPercent: 27,
  },
  {
    name: "Reddit",
    icon: RedditIcon,
    color: "#FF4500",
    time: "14:00",
    reach: "+38% upvotes",
    start: 40,
    width: 24,
    peakPercent: 52,
  },
  {
    name: "Instagram",
    icon: InstagramIcon,
    color: "#E1306C",
    time: "18:30",
    reach: "+51% saves",
    start: 62,
    width: 24,
    peakPercent: 74,
  },
  {
    name: "YouTube",
    icon: YouTubeIcon,
    color: "#FF0000",
    time: "20:00",
    reach: "+29% CTR",
    start: 74,
    width: 22,
    peakPercent: 85,
  },
] as const;

const hours = ["06", "09", "12", "15", "18", "21"];
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function TimingVisualization() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % platforms.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [hovered, shouldReduceMotion]);

  const selected = platforms[activeIndex];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="mt-5 flex h-[184px] flex-col justify-between py-1"
    >
      {/* Aligned Hour Ruler */}
      <div className="grid grid-cols-[74px_1fr_38px] items-center gap-2 px-1.5">
        <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-600">
          Channel
        </span>
        <div className="grid grid-cols-6">
          {hours.map((hour) => (
            <span
              key={hour}
              className="text-center font-mono text-[9px] text-neutral-600 tabular-nums"
            >
              {hour}
            </span>
          ))}
        </div>
        <span className="text-right font-mono text-[9px] uppercase tracking-wider text-neutral-600">
          Peak
        </span>
      </div>

      {/* Lanes + Synchronized GPU Playhead */}
      <div className="relative flex flex-1 flex-col justify-center gap-1.5 py-1">
        <div className="pointer-events-none absolute inset-0 grid grid-cols-[74px_1fr_38px] gap-2 px-1.5">
          <div />
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 grid grid-cols-6">
              {hours.map((hour) => (
                <div key={hour} className="border-l border-white/[0.04] last:border-r" />
              ))}
            </div>

            {/* GPU Playhead snapping onto active channel peak */}
            <motion.div
              animate={{ x: `${selected.peakPercent}%` }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                ease: EASE_OUT,
              }}
              className="pointer-events-none absolute inset-0"
            >
              <div className="relative h-full w-px bg-rose-400/70">
                <span className="absolute -left-[2.5px] top-0 h-1.5 w-1.5 bg-rose-400" />
              </div>
            </motion.div>
          </div>
          <div />
        </div>

        {platforms.map((platform, index) => {
          const Icon = platform.icon;
          const isSelected = index === activeIndex;

          return (
            <button
              key={platform.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`relative z-10 grid w-full grid-cols-[74px_1fr_38px] items-center gap-2 rounded-md border px-1.5 py-1.5 text-left transition-[background-color,border-color,opacity] duration-150 cursor-pointer ${
                isSelected
                  ? "border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)]/85 opacity-100"
                  : "border-transparent opacity-65 hover:opacity-100"
              }`}
            >
              <div className="flex min-w-0 items-center gap-1.5">
                <span className="shrink-0" style={{ color: platform.color }}>
                  <Icon className="h-3 w-3" />
                </span>
                <span className="truncate text-[11px] font-medium text-neutral-300">
                  {platform.name}
                </span>
              </div>

              {/* Heat Window Track */}
              <div className="relative h-3.5">
                <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/[0.06]" />
                <div
                  className="absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full transition-opacity duration-200"
                  style={{
                    left: `${platform.start}%`,
                    width: `${platform.width}%`,
                    background: `linear-gradient(90deg, ${platform.color}26, ${platform.color}CC 55%, ${platform.color}26)`,
                    boxShadow: isSelected ? `0 0 14px ${platform.color}66` : undefined,
                    opacity: isSelected ? 1 : 0.72,
                  }}
                >
                  <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-white/95" />
                </div>
              </div>

              <span
                className={`shrink-0 text-right font-mono text-[10px] tabular-nums whitespace-nowrap transition-colors duration-150 ${
                  isSelected ? "font-semibold text-rose-300" : "text-neutral-500"
                }`}
              >
                {platform.time}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
