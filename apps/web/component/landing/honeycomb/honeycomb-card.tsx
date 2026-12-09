"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PlatformConfig } from "@/component/icons/social-icons";
import { SlotMeta } from "./types";

interface HoneycombCardProps {
  slot: SlotMeta;
  platform: PlatformConfig | null;
  sizeClass: string;
  isDimmed?: boolean;
  tooltipPlacement?: "top" | "bottom";
  onHover?: (platform: PlatformConfig | null) => void;
}

export function HoneycombCard({
  slot,
  platform,
  sizeClass,
  isDimmed = false,
  tooltipPlacement = "top",
  onHover,
}: HoneycombCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const isBottomTooltip = tooltipPlacement === "bottom";

  return (
    <div
      className={`honeycomb-slot relative flex items-center justify-center ${sizeClass}`}
      style={{
        opacity: isDimmed ? 0.15 : slot.opacity,
        transition: "opacity 0.3s ease",
      }}
    >
      <AnimatePresence mode="wait">
        {platform ? (
          <motion.div
            key={platform.id}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, transform: "scale(0.92)" }}
            animate={{ opacity: 1, transform: "scale(1)" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, transform: "scale(0.92)" }}
            transition={{
              duration: 0.28,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="h-full w-full"
          >
            <div
              onMouseEnter={() => onHover?.(platform)}
              onMouseLeave={() => onHover?.(null)}
              className="honeycomb-tile group relative flex h-full w-full cursor-pointer items-center justify-center rounded-xl backdrop-blur-md"
              style={{
                borderColor: `rgba(240, 236, 230, ${Math.min(0.22, slot.borderAlpha * 1.15)})`,
                borderWidth: "1px",
                borderStyle: "solid",
              }}
            >
              {/* Origin-aware floating platform label */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-1/2 z-40 -translate-x-1/2 scale-95 whitespace-nowrap rounded-full border border-[#f0ece6]/[0.2] bg-[#171615]/95 px-2.5 py-0.5 font-mono text-[10px] font-medium text-neutral-100 opacity-0 shadow-lg transition-[opacity,transform] duration-150 ease-[var(--ease-out)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 ${
                  isBottomTooltip
                    ? "top-[calc(100%+7px)] origin-top -translate-y-1"
                    : "bottom-[calc(100%+7px)] origin-bottom translate-y-1"
                }`}
              >
                {platform.name}
              </span>

              {/* Platform Icon */}
              <div
                className="honeycomb-icon relative z-10 flex items-center justify-center"
                style={{ color: platform.color }}
              >
                {platform.icon({ className: "w-5 h-5 sm:w-6 sm:h-6" })}
              </div>
            </div>
          </motion.div>
        ) : (
          <div
            key="empty"
            className="flex h-full w-full items-center justify-center rounded-xl"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.008)",
            }}
          >
            <span
              className="h-1 w-1 rounded-full bg-white"
              style={{ opacity: Math.max(0.05, slot.borderAlpha * 0.55) }}
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
