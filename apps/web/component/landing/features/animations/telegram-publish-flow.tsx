"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, CheckCheck, Clock } from "lucide-react";

type ChatStage = 0 | 1 | 2 | 3;

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const STAGE_DELAY_MS: Record<ChatStage, number> = {
  0: 850,
  1: 850,
  2: 1500,
  3: 2400,
};

const CHANNELS = ["X", "LI", "RD", "IG"] as const;

export default function TelegramPublishFlow() {
  const shouldReduceMotion = useReducedMotion();
  // Stage 0: user sends command, 1: bot typing, 2: bot inline keyboard ready, 3: confirmed
  const [stage, setStage] = useState<ChatStage>(2);
  const [manualOverride, setManualOverride] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered || manualOverride || shouldReduceMotion) return;

    const timer = window.setTimeout(() => {
      setStage((prev) => ((prev + 1) % 4) as ChatStage);
    }, STAGE_DELAY_MS[stage]);

    return () => window.clearTimeout(timer);
  }, [stage, hovered, manualOverride, shouldReduceMotion]);

  const effectiveStage: ChatStage = shouldReduceMotion && stage < 2 ? 2 : stage;
  const confirmed = effectiveStage === 3;

  const handleConfirm = () => {
    setManualOverride(true);
    setStage((prev) => (prev === 3 ? 2 : 3));
  };

  const handleEdit = () => {
    setManualOverride(true);
    setStage(2);
  };

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="mt-5 flex h-[184px] flex-col justify-between gap-2.5"
    >
      {/* Outgoing Command Bubble (Origin: bottom-right) */}
      <div className="flex justify-end">
        <motion.div
          key="cmd-bubble"
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0.75, transform: "scale(0.95) translateY(3px)" }
          }
          animate={{ opacity: 1, transform: "scale(1) translateY(0px)" }}
          transition={{ duration: 0.22, ease: EASE_OUT }}
          style={{ transformOrigin: "bottom right", borderBottomRightRadius: 4 }}
          className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-[#24A1DE]/35 bg-[#24A1DE]/12 px-3 py-1.5"
        >
          <span className="truncate font-mono text-[10px] text-neutral-100 tabular-nums">
            /schedule launch --peak
          </span>
          <CheckCheck className="h-3 w-3 shrink-0 text-sky-400" />
        </motion.div>
      </div>

      {/* Bot Response Slot */}
      <div className="relative flex flex-1 flex-col justify-end">
        <AnimatePresence mode="wait" initial={false}>
          {effectiveStage <= 1 ? (
            <motion.div
              key="bot-typing"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transform: "scale(0.94) translateY(4px)", filter: "blur(2px)" }
              }
              animate={{ opacity: 1, transform: "scale(1) translateY(0px)", filter: "blur(0px)" }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transform: "scale(0.96) translateY(-2px)", filter: "blur(2px)" }
              }
              transition={{ duration: 0.16, ease: EASE_OUT }}
              style={{ transformOrigin: "bottom left", borderBottomLeftRadius: 4 }}
              className="inline-flex w-fit items-center gap-1.5 rounded-2xl border border-[#f0ece6]/[0.12] bg-[#121110]/90 px-3.5 py-2.5"
            >
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  animate={
                    shouldReduceMotion
                      ? { opacity: 0.7 }
                      : {
                          transform: ["translateY(0px)", "translateY(-3px)", "translateY(0px)"],
                          opacity: [0.4, 1, 0.4],
                        }
                  }
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: dot * 0.11,
                    ease: "easeInOut",
                  }}
                  className="h-1.5 w-1.5 rounded-full bg-sky-300/80"
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="bot-card"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transform: "scale(0.95) translateY(5px)", filter: "blur(2px)" }
              }
              animate={{ opacity: 1, transform: "scale(1) translateY(0px)", filter: "blur(0px)" }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, transform: "scale(0.96) translateY(2px)", filter: "blur(2px)" }
              }
              transition={{ duration: 0.22, ease: EASE_OUT }}
              style={{ transformOrigin: "bottom left", borderBottomLeftRadius: 4 }}
              className="rounded-xl border border-[#f0ece6]/[0.13] bg-[#121110]/90 p-3"
            >
              {/* Summary + Status Row */}
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-semibold text-neutral-100">
                    Launch thread ready
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 font-mono text-[10px] text-neutral-400 tabular-nums">
                    <Clock className="h-3 w-3 shrink-0 text-neutral-500" />
                    <span className="truncate">Tomorrow · 10:00 AM</span>
                  </div>
                </div>

                <motion.span
                  key={confirmed ? "queued" : "ready"}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0.3, filter: "blur(1.5px)" }
                  }
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[9px] ${
                    confirmed
                      ? "border-emerald-500/30 bg-emerald-500/12 text-emerald-300"
                      : "border-amber-400/25 bg-amber-400/10 text-amber-200"
                  }`}
                >
                  {confirmed ? "Scheduled" : "Ready"}
                </motion.span>
              </div>

              {/* Channel Chips */}
              <div className="mt-2 flex items-center gap-1">
                {CHANNELS.map((ch) => (
                  <span
                    key={ch}
                    className="rounded border border-[#f0ece6]/[0.09] bg-[#1d1c1a] px-1.5 py-0.5 font-mono text-[9px] text-neutral-400"
                  >
                    {ch}
                  </span>
                ))}
                <span className="ml-auto font-mono text-[9px] text-neutral-500 tabular-nums">
                  4 slots
                </span>
              </div>

              {/* Inline Telegram Keyboard: Edit + Confirm (clip-path wipe) */}
              <div className="mt-2.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleEdit}
                  className="flex-[0.38] rounded-md border border-[#f0ece6]/[0.11] bg-[#1d1c1a] py-1.5 text-[10px] font-medium text-neutral-300 transition-[transform,border-color,color] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.2] hover:text-neutral-100 active:scale-[0.97] cursor-pointer"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={handleConfirm}
                  className="relative flex-1 overflow-hidden rounded-md border border-[#f0ece6]/[0.15] bg-[#2c2926] py-1.5 text-[11px] font-medium text-neutral-100 transition-[transform,border-color] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.25] active:scale-[0.97] cursor-pointer"
                >
                  {/* Emerald clip-path confirm fill */}
                  <span
                    aria-hidden="true"
                    style={{
                      clipPath: confirmed ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
                      transition: shouldReduceMotion
                        ? "none"
                        : confirmed
                          ? "clip-path 260ms var(--ease-out)"
                          : "clip-path 180ms var(--ease-out)",
                    }}
                    className="pointer-events-none absolute inset-0 rounded-md border border-emerald-500/40 bg-emerald-500/20"
                  />

                  <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
                    {confirmed ? (
                      <motion.span
                        key="confirmed"
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0.3, transform: "translateY(2px)", filter: "blur(1.5px)" }
                        }
                        animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
                        transition={{ duration: 0.16, ease: EASE_OUT }}
                        className="inline-flex items-center gap-1 text-emerald-200"
                      >
                        <Check className="h-3 w-3 text-emerald-300" />
                        <span>Queued</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="confirm"
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0.3, transform: "translateY(2px)", filter: "blur(1.5px)" }
                        }
                        animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
                        transition={{ duration: 0.16, ease: EASE_OUT }}
                      >
                        Confirm
                      </motion.span>
                    )}
                  </span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
