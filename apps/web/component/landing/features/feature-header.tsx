import React from "react";

type FeatureCardHeaderProps = {
  number: number;
  category: string;
  label: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
};

export default function FeatureCardHeader({
  number,
  category,
  label,
  title,
  description,
  className = "",
}: FeatureCardHeaderProps) {
  return (
    <header className={`relative z-10 ${className}`}>
      {/* Header Meta */}
      <div className="mb-3 flex min-h-6 items-center justify-between gap-3">
        <div className="min-w-0">{label}</div>

        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 tabular-nums">
          {String(number).padStart(2, "0")} / {category}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-display text-lg font-bold leading-[1.2] tracking-[-0.02em] text-neutral-100 sm:text-[1.25rem]">
        {title}
      </h3>

      {/* Description */}
      {description && (
        <p className="mt-1.5 text-xs leading-relaxed text-neutral-400 sm:text-[13px]">
          {description}
        </p>
      )}
    </header>
  );
}
