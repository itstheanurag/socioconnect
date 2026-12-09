import React from "react";

type BezelRounded = "full" | "xl" | "2xl" | "3xl";
type BezelSize = "sm" | "md";
type BezelSurface = "card" | "glass";
type BezelAccent = "neutral" | "rose";

export interface BezelFrameProps {
  children: React.ReactNode;
  rounded?: BezelRounded;
  size?: BezelSize;
  surface?: BezelSurface;
  accent?: BezelAccent;
  innerAs?: "div" | "nav";
  className?: string;
  innerClassName?: string;
}

const RADIUS_MAP: Record<BezelRounded, Record<BezelSize, { outer: string; inner: string }>> = {
  full: {
    sm: { outer: "rounded-full", inner: "rounded-full" },
    md: { outer: "rounded-full", inner: "rounded-full" },
  },
  xl: {
    sm: { outer: "rounded-[16px]", inner: "rounded-xl" },
    md: { outer: "rounded-[18px]", inner: "rounded-xl" },
  },
  "2xl": {
    sm: { outer: "rounded-[20px]", inner: "rounded-2xl" },
    md: { outer: "rounded-[22px]", inner: "rounded-2xl" },
  },
  "3xl": {
    sm: { outer: "rounded-[28px]", inner: "rounded-3xl" },
    md: { outer: "rounded-[30px]", inner: "rounded-3xl" },
  },
};

const PADDING_MAP: Record<BezelSize, string> = {
  sm: "p-1",
  md: "p-1.5",
};

const SURFACE_MAP: Record<BezelSurface, string> = {
  card: "bezel-shell",
  glass: "bezel-shell-glass",
};

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Concentric double-shell bezel housing that preserves matched inner/outer corner radii.
 */
export function BezelFrame({
  children,
  rounded = "2xl",
  size = "md",
  surface = "card",
  accent = "neutral",
  innerAs = "div",
  className,
  innerClassName,
}: BezelFrameProps) {
  const { outer, inner } = RADIUS_MAP[rounded][size];
  const InnerTag = innerAs;

  return (
    <div
      className={cx(
        "group/bezel",
        SURFACE_MAP[surface],
        accent === "rose" && "bezel-shell-rose",
        PADDING_MAP[size],
        outer,
        className,
      )}
    >
      {accent === "rose" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-rose-400/40 to-transparent opacity-55 transition-opacity duration-300 group-hover/bezel:opacity-100"
        />
      )}
      <InnerTag className={cx("bezel-inner", inner, innerClassName)}>{children}</InnerTag>
    </div>
  );
}
