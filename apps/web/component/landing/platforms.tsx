"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { PlatformConfig } from "@/component/icons/social-icons";
import { HoneycombGrid, GridRowConfig } from "@/component/landing/honeycomb";
import { CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/component/landing/section-header";

const PLATFORM_GRID_ROWS: GridRowConfig[] = [
  { row: 0, count: 7, offset: false },
  { row: 1, count: 8, offset: true },
  { row: 2, count: 9, offset: false },
  { row: 3, count: 8, offset: true },
  { row: 4, count: 7, offset: false },
];

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "social", label: "Social" },
  { id: "newsletter", label: "Newsletters" },
  { id: "developer", label: "Developer" },
  { id: "community", label: "Communities" },
  { id: "video", label: "Video" },
] as const;

export default function Platforms() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [hoveredPlatform, setHoveredPlatform] = useState<PlatformConfig | null>(null);

  return (
    <section id="platforms" className="relative w-full overflow-hidden bg-[var(--surface-canvas)] text-neutral-200">
      {/* Padded Editorial Header + Sharp Dashed Category Bar */}
      <div className="px-5 pt-14 pb-8 sm:px-8 sm:pt-18 lg:px-10">
        <SectionHeader
          eyebrow="Native distribution matrix"
          title={
            <>
              Wherever they gather.
              <span className="block font-serif font-normal italic text-rose-300">
                Already there.
              </span>
            </>
          }
          description="43 native integrations. One draft, formatted for each room."
        />

        <div className="mt-8 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-lg border border-[#f0ece6]/[0.16] bg-[var(--surface-card)] p-1">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`rounded-md px-3.5 py-1.5 text-[11px] font-medium transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70 cursor-pointer ${
                    isSelected
                      ? "bg-[var(--surface-highlight)] text-neutral-100 border border-[#f0ece6]/[0.16]"
                      : "border border-transparent text-neutral-500 hover:text-neutral-200"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Flush Edge-to-Edge Matrix Stage */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.44, ease: [0.23, 1, 0.32, 1] }}
        className="relative overflow-hidden dash-frame border-t bg-[var(--surface-sunken)] px-4 py-8 sm:px-8 sm:py-10"
      >
        {/* Top telemetry strip */}
        <div className="relative z-10 mb-4 flex items-center justify-between border-b border-[#f0ece6]/[0.12] pb-3.5 font-mono text-[10px] uppercase tracking-[0.16em]">
          {hoveredPlatform ? (
            <span className="flex min-w-0 items-center gap-2 text-neutral-200">
              <span className="truncate font-semibold">{hoveredPlatform.name}</span>
              <span className="text-neutral-600">·</span>
              <span className="text-neutral-400">{hoveredPlatform.category}</span>
              <span className="hidden items-center gap-1 text-emerald-400 sm:inline-flex">
                <CheckCircle2 className="h-3 w-3" /> Native
              </span>
            </span>
          ) : (
            <span className="text-neutral-500">43 native integrations</span>
          )}
          <span className="flex shrink-0 items-center gap-1.5 text-emerald-400">
            <span className="signal-live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Live matrix
          </span>
        </div>

        <div className="relative z-10">
          <HoneycombGrid
            rows={PLATFORM_GRID_ROWS}
            intervalMs={1500}
            cardSize="lg"
            selectedCategory={selectedCategory}
            onHoverPlatform={setHoveredPlatform}
          />
        </div>
      </motion.div>
    </section>
  );
}
