"use client";

import React from "react";
import { motion } from "motion/react";

export function SectionDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none mx-auto h-px w-full dash-frame-muted border-t ${className}`}
    />
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

/**
 * Unified architectural section header with clean pill eyebrow badge.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.44, ease: [0.23, 1, 0.32, 1] }}
      className={`${isCentered ? "mx-auto max-w-3xl text-center" : "max-w-3xl text-left"} ${className}`}
    >
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] px-3.5 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-300">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-neutral-100 sm:text-5xl lg:text-[3.25rem]">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-xl text-sm font-light leading-relaxed text-neutral-400 sm:text-base ${
            isCentered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
