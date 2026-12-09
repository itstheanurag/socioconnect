"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Sparkles } from "lucide-react";
import { XIcon, LinkedInIcon, RedditIcon, YouTubeIcon } from "@/component/icons/social-icons";

const platforms = [
  {
    name: "LinkedIn",
    type: "Editorial · PDF",
    icon: LinkedInIcon,
    color: "#0A66C2",
    coords: { left: 0, top: 6 } as React.CSSProperties,
  },
  {
    name: "X",
    type: "6-part thread",
    icon: XIcon,
    color: "#e5e5e5",
    coords: { right: 0, top: 6 } as React.CSSProperties,
  },
  {
    name: "Reddit",
    type: "Markdown post",
    icon: RedditIcon,
    color: "#FF4500",
    coords: { left: 0, bottom: 6 } as React.CSSProperties,
  },
  {
    name: "YouTube",
    type: "Community poll",
    icon: YouTubeIcon,
    color: "#FF0000",
    coords: { right: 0, bottom: 6 } as React.CSSProperties,
  },
] as const;

const paths = [
  {
    id: "linkedin",
    d: "M 244 88 L 214 88 C 204 88 200 82 200 74 L 200 42 C 200 34 194 30 184 30 L 166 30",
  },
  {
    id: "x",
    d: "M 356 88 L 386 88 C 396 88 400 82 400 74 L 400 42 C 400 34 406 30 416 30 L 434 30",
  },
  {
    id: "reddit",
    d: "M 244 96 L 214 96 C 204 96 200 102 200 110 L 200 142 C 200 150 194 154 184 154 L 166 154",
  },
  {
    id: "youtube",
    d: "M 356 96 L 386 96 C 396 96 400 102 400 110 L 400 142 C 400 150 406 154 416 154 L 434 154",
  },
];

export default function DistributionFlow() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % platforms.length);
    }, 1400);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion]);

  return (
    <div className="mt-5">
      {/* Desktop / Tablet Circuit */}
      <div className="relative hidden h-[184px] w-full sm:block">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 600 184"
          fill="none"
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="packet-glow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {paths.map((path, index) => {
            const isActive = index === activeIndex;
            return (
              <g key={path.id}>
                <motion.path
                  d={path.d}
                  stroke={isActive ? "rgba(251,113,133,0.6)" : "rgba(240,236,230,0.22)"}
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                />

                {!shouldReduceMotion && (
                  <circle r="2.2" fill="#fda4af" filter="url(#packet-glow)">
                    <animateMotion
                      path={path.d}
                      dur="1.4s"
                      begin={`${index * 0.14 + 0.3}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0;1;1;0"
                      dur="1.4s"
                      begin={`${index * 0.14 + 0.3}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {platforms.map((platform, index) => {
          const Icon = platform.icon;
          const isActive = index === activeIndex;

          return (
            <div
              key={platform.name}
              style={platform.coords}
              className={`absolute z-10 w-[158px] rounded-lg border p-2.5 transition-[border-color,background-color] duration-200 ${
                isActive
                  ? "border-rose-400/40 bg-[var(--surface-highlight)]"
                  : "border-[#f0ece6]/[0.11] bg-[var(--surface-sunken)]/85"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border"
                  style={{
                    color: platform.color,
                    backgroundColor: `${platform.color}14`,
                    borderColor: `${platform.color}28`,
                  }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[11px] font-semibold text-neutral-100">
                    {platform.name}
                  </div>
                  <div className="truncate text-[9px] text-neutral-400">{platform.type}</div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Central Master Draft Hub */}
        <div className="absolute left-1/2 top-1/2 z-20 flex h-[58px] w-[112px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-lg border border-[#f0ece6]/[0.18] bg-[var(--surface-highlight)] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.75)]">
          <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-full bg-rose-500/12 text-rose-300">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="font-mono text-[10px] font-medium text-neutral-200">Master Draft</span>
        </div>
      </div>

      {/* Mobile Stacked Flow (<640px, animated sequential highlight) */}
      <div className="flex flex-col gap-2.5 sm:hidden">
        <div className="mx-auto inline-flex items-center gap-2 rounded-lg border border-[#f0ece6]/[0.18] bg-[var(--surface-highlight)] px-3.5 py-2">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-rose-300" />
          <span className="font-mono text-[10px] font-medium text-neutral-200">Master Draft</span>
        </div>

        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2">
          {platforms.map((platform, index) => {
            const Icon = platform.icon;
            const isActive = index === activeIndex;

            return (
              <div
                key={platform.name}
                className={`flex min-w-0 items-center gap-2 rounded-lg border p-2.5 transition-colors duration-200 ${
                  isActive
                    ? "border-rose-400/40 bg-[var(--surface-highlight)]"
                    : "border-[#f0ece6]/[0.11] bg-[var(--surface-sunken)]/85"
                }`}
              >
                <div
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border"
                  style={{
                    color: platform.color,
                    backgroundColor: `${platform.color}14`,
                    borderColor: `${platform.color}28`,
                  }}
                >
                  <Icon className="h-3 w-3" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[11px] font-semibold text-neutral-100">
                    {platform.name}
                  </div>
                  <div className="truncate text-[9px] text-neutral-400">{platform.type}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
