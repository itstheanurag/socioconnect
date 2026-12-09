"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  InstagramIcon,
  LinkedInIcon,
  XIcon,
  RedditIcon,
  ThreadsIcon,
  YouTubeIcon,
} from "@/component/icons/social-icons";

type Dispatch = {
  id: string;
  platform: string;
  content: string;
  time: string;
  icon: React.ElementType;
  color: string;
};

type DeckEntry = Dispatch & { uid: number };

const DISPATCHES: Dispatch[] = [
  {
    id: "instagram",
    platform: "Instagram",
    content: "4:5 carousel · 5 slides",
    time: "10:30 AM",
    icon: InstagramIcon,
    color: "#E1306C",
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    content: "Editorial update · PDF",
    time: "12:00 PM",
    icon: LinkedInIcon,
    color: "#0A66C2",
  },
  {
    id: "x",
    platform: "X",
    content: "6-part launch thread",
    time: "02:30 PM",
    icon: XIcon,
    color: "#e5e5e5",
  },
  {
    id: "reddit",
    platform: "Reddit",
    content: "r/SaaS · Markdown",
    time: "09:00 AM",
    icon: RedditIcon,
    color: "#FF4500",
  },
  {
    id: "threads",
    platform: "Threads",
    content: "3-part conversation",
    time: "11:30 AM",
    icon: ThreadsIcon,
    color: "#e5e5e5",
  },
  {
    id: "youtube",
    platform: "YouTube",
    content: "Community poll + Short",
    time: "06:00 PM",
    icon: YouTubeIcon,
    color: "#FF0000",
  },
];

const INITIAL_DECK: DeckEntry[] = [
  { ...DISPATCHES[2], uid: 3 },
  { ...DISPATCHES[1], uid: 2 },
  { ...DISPATCHES[0], uid: 1 },
];

const CYCLE_MS = 2200;
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function ScheduleDeck() {
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [deck, setDeck] = useState<DeckEntry[]>(INITIAL_DECK);
  const nextCounter = useRef(4);

  const isRunning = !hovered && !shouldReduceMotion;

  const pushNext = useCallback(() => {
    const seq = nextCounter.current;
    nextCounter.current += 1;
    const item = DISPATCHES[(seq - 1) % DISPATCHES.length];
    setDeck((prev) => [{ ...item, uid: seq }, ...prev].slice(0, 3));
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(pushNext, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isRunning, pushNext]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative mt-5 flex h-[184px] items-center justify-center"
    >
      {/* Stacked Opaque Deck */}
      <div className="relative h-[120px] w-full">
        <AnimatePresence initial={false}>
          {deck.map((dispatch, index) => {
            const Icon = dispatch.icon;
            const depthStyles =
              index === 0
                ? "border-[#f0ece6]/[0.18] bg-[var(--surface-highlight)] shadow-[0_16px_32px_-16px_rgba(0,0,0,0.7)]"
                : index === 1
                  ? "border-[#f0ece6]/[0.12] bg-[#211f1d]"
                  : "border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)]";

            return (
              <motion.div
                key={dispatch.uid}
                initial={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.96 }
                }
                animate={{
                  opacity: 1 - index * 0.24,
                  y: shouldReduceMotion ? index * 12 : index * 14,
                  scale: shouldReduceMotion ? 1 : 1 - index * 0.045,
                }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.94 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0.16 : 0.34,
                  ease: EASE_OUT,
                }}
                style={{ zIndex: 3 - index }}
                className="absolute inset-x-0 top-0"
              >
                <button
                  type="button"
                  onClick={pushNext}
                  aria-label={`Advance queue from ${dispatch.platform} at ${dispatch.time}`}
                  className={`relative flex w-full items-center gap-3 overflow-hidden rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 ease-[var(--ease-out)] cursor-pointer ${depthStyles}`}
                >
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border"
                    style={{
                      color: dispatch.color,
                      backgroundColor: `${dispatch.color}14`,
                      borderColor: `${dispatch.color}28`,
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold text-neutral-100">
                      {dispatch.platform}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-neutral-400">
                      {dispatch.content}
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <div className="font-mono text-[11px] font-medium text-neutral-200 tabular-nums whitespace-nowrap">
                      {dispatch.time}
                    </div>
                    <span className="mt-1 inline-block whitespace-nowrap rounded-full border border-emerald-500/25 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
                      Queued
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
