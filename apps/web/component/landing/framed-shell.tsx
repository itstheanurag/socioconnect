import React from "react";

/**
 * Renders 4 crisp 5px square intersection ticks on a framed container's corners.
 */
export function CornerNodes({ className = "" }: { className?: string }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-[3px] -top-[3px] z-20 h-[5px] w-[5px] border border-[var(--border-anchor)] bg-[var(--surface-canvas)] ${className}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-[3px] -top-[3px] z-20 h-[5px] w-[5px] border border-[var(--border-anchor)] bg-[var(--surface-canvas)] ${className}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[3px] -left-[3px] z-20 h-[5px] w-[5px] border border-[var(--border-anchor)] bg-[var(--surface-canvas)] ${className}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[3px] -right-[3px] z-20 h-[5px] w-[5px] border border-[var(--border-anchor)] bg-[var(--surface-canvas)] ${className}`}
      />
    </>
  );
}

/**
 * Diagonal-hatched horizontal band separating sections inside the vertical dashed frame.
 */
export function HatchedDivider({
  label,
  hideTopBorder = false,
}: {
  label?: string;
  hideTopBorder?: boolean;
}) {
  return (
    <div
      aria-hidden={!label}
      className={`framed-hatch relative flex h-9 w-full items-center justify-center dash-frame sm:h-11 ${
        hideTopBorder ? "border-b" : "border-y"
      }`}
    >
      <CornerNodes />
      {label && (
        <span className="rounded-full border border-[var(--border-container)] bg-[var(--surface-canvas)] px-3 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-300">
          {label}
        </span>
      )}
    </div>
  );
}

/**
 * Continuous max-w-7xl vertical dashed rail frame containing all sections below Hero.
 */
export function FramedPageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full border-t dash-frame bg-[var(--surface-canvas)]">
      <div className="relative mx-auto max-w-7xl border-x dash-frame bg-[var(--surface-canvas)]">
        {/* Subtle outer hatched gutter rails on wide viewports */}
        <div
          aria-hidden="true"
          className="framed-gutter pointer-events-none absolute inset-y-0 right-full hidden w-10 border-l dash-frame-muted xl:block 2xl:w-14"
        />
        <div
          aria-hidden="true"
          className="framed-gutter pointer-events-none absolute inset-y-0 left-full hidden w-10 border-r dash-frame-muted xl:block 2xl:w-14"
        />
        {children}
      </div>
    </div>
  );
}
