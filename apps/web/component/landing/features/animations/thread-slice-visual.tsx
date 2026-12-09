"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

type SlicePhase = "draft" | "slicing" | "sliced";

const SEGMENTS = [
  {
    id: "hook",
    part: "1/3",
    draftText: "Distribution beats creation when every channel",
    slicedText: "Distribution beats creation across channels.",
    chars: 74,
  },
  {
    id: "proof",
    part: "2/3",
    draftText: "speaks its own dialect. One master note splits",
    slicedText: "Auto-slices into 280-char replies + alt text.",
    chars: 86,
  },
  {
    id: "ask",
    part: "3/3",
    draftText: "cleanly into numbered replies under the cap.",
    slicedText: "Which feed takes longest on launch day?",
    chars: 58,
  },
] as const;

const STAGGER_MS = [0, 50, 90] as const;
const MAX_CHARS = 280;

export default function ThreadSliceVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<SlicePhase>("sliced");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered || shouldReduceMotion) return;

    const delay = phase === "draft" ? 1300 : phase === "slicing" ? 650 : 2800;
    const timer = window.setTimeout(() => {
      setPhase((prev) =>
        prev === "draft" ? "slicing" : prev === "slicing" ? "sliced" : "draft",
      );
    }, delay);

    return () => window.clearTimeout(timer);
  }, [phase, hovered, shouldReduceMotion]);

  const effectivePhase = shouldReduceMotion && phase === "slicing" ? "sliced" : phase;
  const isSliced = effectivePhase === "sliced";
  const isSlicing = effectivePhase === "slicing";

  const handleToggle = () => {
    setPhase((prev) => (prev === "sliced" ? "draft" : "sliced"));
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={
        isSliced
          ? "Preview combined master draft before thread slicing"
          : "Slice draft into 3 numbered thread parts"
      }
      className="relative mt-5 block h-[184px] w-full rounded-xl text-left transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/60 cursor-pointer"
    >
      {/* Vertical thread connector spine linking sliced nodes */}
      <span
        aria-hidden="true"
        style={{
          left: 19,
          top: 26,
          height: 132,
          width: 1,
          transformOrigin: "top center",
          transform: isSliced ? "scaleY(1)" : "scaleY(0)",
          opacity: isSliced ? 1 : 0,
          transition: shouldReduceMotion
            ? "opacity 160ms ease"
            : "transform 340ms var(--ease-out) 60ms, opacity 220ms var(--ease-out)",
        }}
        className="pointer-events-none absolute z-0 bg-gradient-to-b from-rose-400/75 via-[#f0ece6]/25 to-[#f0ece6]/15"
      />

      {/* Horizontal seam laser cuts sweeping left-to-right during slicing */}
      {[66, 118].map((seamTop, seamIdx) => (
        <span
          key={seamTop}
          aria-hidden="true"
          style={{
            top: seamTop,
            left: 8,
            right: 8,
            height: 1,
            clipPath: isSlicing ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
            opacity: isSlicing ? 1 : 0,
            transition: shouldReduceMotion
              ? "none"
              : `clip-path 360ms var(--ease-in-out) ${seamIdx * 90}ms, opacity 160ms var(--ease-out)`,
          }}
          className="pointer-events-none absolute z-20 border-t border-dashed border-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.75)]"
        />
      ))}

      {/* Three physical segments moving exclusively via GPU translateY */}
      {SEGMENTS.map((segment, index) => {
        const yOffset = isSliced ? index * 66 : 14 + index * 52;
        const borderRadius = isSliced
          ? "8px"
          : index === 0
            ? "10px 10px 0px 0px"
            : index === 2
              ? "0px 0px 10px 10px"
              : "0px";

        const segmentSurface = isSliced
          ? index === 0
            ? "rgba(44, 41, 38, 0.96)"
            : "rgba(18, 17, 16, 0.88)"
          : "rgba(18, 17, 16, 0.92)";

        const segmentBorder = isSliced
          ? index === 0
            ? "rgba(251, 113, 133, 0.4)"
            : "rgba(240, 236, 230, 0.11)"
          : "rgba(240, 236, 230, 0.13)";

        return (
          <div
            key={segment.id}
            style={{
              height: 52,
              transform: `translateY(${yOffset}px)`,
              borderRadius,
              backgroundColor: segmentSurface,
              borderColor: segmentBorder,
              borderBottomWidth: !isSliced && index < 2 ? 0 : 1,
              transition: shouldReduceMotion
                ? "background-color 180ms ease, border-color 180ms ease"
                : `transform 420ms var(--ease-out) ${STAGGER_MS[index]}ms, border-radius 320ms var(--ease-out), background-color 240ms ease, border-color 240ms ease`,
            }}
            className="absolute inset-x-0 top-0 z-10 flex items-center gap-2.5 overflow-hidden border px-3"
          >
            {/* Subtle internal seam hairline only when fused as draft */}
            {!isSliced && index < 2 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 bottom-0 h-px bg-[#f0ece6]/[0.05]"
              />
            )}

            {/* Node indicator */}
            <span
              style={{
                transition: shouldReduceMotion
                  ? "background-color 180ms ease, border-color 180ms ease, color 180ms ease"
                  : `transform 280ms var(--ease-out) ${STAGGER_MS[index]}ms, background-color 220ms ease, border-color 220ms ease, color 220ms ease`,
                transform: isSliced ? "scale(1)" : "scale(0.86)",
              }}
              className={`relative z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border font-mono text-[9px] tabular-nums ${
                isSliced
                  ? index === 0
                    ? "border-rose-400/50 bg-rose-400/15 text-rose-200"
                    : "border-[#f0ece6]/[0.18] bg-[#242220] text-neutral-300"
                  : "border-[#f0ece6]/[0.08] bg-transparent text-neutral-600"
              }`}
            >
              {isSliced ? index + 1 : "·"}
            </span>

            {/* Copy transitions cleanly with subtle blur mask */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p
                  style={{
                    filter: isSlicing && !shouldReduceMotion ? "blur(1.5px)" : "blur(0px)",
                    transition: "filter 180ms ease, color 200ms ease",
                  }}
                  className={`truncate text-[11px] leading-tight ${
                    isSliced ? "font-medium text-neutral-200" : "text-neutral-300"
                  }`}
                >
                  {isSliced ? segment.slicedText : segment.draftText}
                </p>

                <span
                  style={{
                    opacity: isSliced ? 1 : 0,
                    filter: isSliced ? "blur(0px)" : "blur(2px)",
                    transform: isSliced ? "translateX(0px)" : "translateX(4px)",
                    transition: shouldReduceMotion
                      ? "opacity 160ms ease"
                      : `opacity 220ms var(--ease-out) ${STAGGER_MS[index]}ms, filter 220ms ease, transform 240ms var(--ease-out) ${STAGGER_MS[index]}ms`,
                  }}
                  className="shrink-0 font-mono text-[9px] text-neutral-400 tabular-nums whitespace-nowrap"
                >
                  {segment.part}
                </span>
              </div>

              {/* Per-part char meter when sliced; subtle prose line indicator when fused */}
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[#f0ece6]/[0.06]">
                  <div
                    style={{
                      transformOrigin: "left center",
                      transform: isSliced
                        ? `scaleX(${segment.chars / MAX_CHARS})`
                        : "scaleX(0.92)",
                      transition: shouldReduceMotion
                        ? "none"
                        : `transform 360ms var(--ease-out) ${STAGGER_MS[index] + 60}ms, background-color 220ms ease`,
                    }}
                    className={`h-full rounded-full ${
                      isSliced
                        ? index === 0
                          ? "bg-rose-400/85"
                          : "bg-neutral-400/70"
                        : "bg-neutral-600/45"
                    }`}
                  />
                </div>
                <span
                  style={{
                    opacity: isSliced ? 1 : 0,
                    transition: shouldReduceMotion
                      ? "opacity 160ms ease"
                      : `opacity 200ms var(--ease-out) ${STAGGER_MS[index] + 40}ms`,
                  }}
                  className="shrink-0 font-mono text-[9px] text-neutral-500 tabular-nums whitespace-nowrap"
                >
                  {segment.chars}/{MAX_CHARS}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </button>
  );
}
