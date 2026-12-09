"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  Clock3,
  GitCommitHorizontal,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  InstagramIcon,
  LinkedInIcon,
  RedditIcon,
  XIcon,
  YouTubeIcon,
} from "@/component/icons/social-icons";
import { SectionHeader } from "@/component/landing/section-header";

type VisualType = "distribution" | "founder" | "campaign" | "communities";

interface AudienceItem {
  id: VisualType;
  label: string;
  shortLabel: string;
  railSummary: string;
  title: React.ReactNode;
  description: string;
  metrics: [string, string];
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
}

const AUDIENCES: AudienceItem[] = [
  {
    id: "distribution",
    label: "Creators",
    shortLabel: "Creators",
    railSummary: "1 idea → 4 formats",
    title: (
      <>
        Turn one idea into{" "}
        <span className="font-serif italic font-normal text-rose-300">everywhere.</span>
      </>
    ),
    description:
      "Capture one core idea in your own voice. SocioConnect adapts the framing, aspect ratio, and thread pacing for each platform automatically.",
    metrics: ["1 idea → 4 formats", "4.5h saved/wk"],
    icon: Sparkles,
    accent: "text-rose-400",
  },
  {
    id: "founder",
    label: "Founders",
    shortLabel: "Founders",
    railSummary: "Changelog → peak slots",
    title: (
      <>
        Stay visible{" "}
        <span className="font-serif italic font-normal text-rose-300">while you build.</span>
      </>
    ),
    description:
      "Turn product releases and engineering milestones into multi-channel updates scheduled at active founder hours with zero context switching.",
    metrics: ["0 context-switch", "Peak-hour queue"],
    icon: Rocket,
    accent: "text-orange-400",
  },
  {
    id: "campaign",
    label: "Marketers & Teams",
    shortLabel: "Teams",
    railSummary: "1 brief → approved queue",
    title: (
      <>
        Every platform.{" "}
        <span className="font-serif italic font-normal text-rose-300">
          One synchronized workflow.
        </span>
      </>
    ),
    description:
      "Coordinate launch briefs, native creative variants, and final human approval gates across every client or brand channel from one pipeline.",
    metrics: ["1 brief → 12 assets", "Human approval gate"],
    icon: Send,
    accent: "text-sky-400",
  },
  {
    id: "communities",
    label: "Communities",
    shortLabel: "Community",
    railSummary: "Subreddits → zero spam",
    title: (
      <>
        Show up{" "}
        <span className="font-serif italic font-normal text-rose-300">when it matters.</span>
      </>
    ),
    description:
      "Match subreddit rules, flair requirements, and natural discussion windows without triggering spam filters or burning community trust.",
    metrics: ["94% avg fit", "0 spam flags"],
    icon: Users,
    accent: "text-purple-400",
  },
];

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];
const CYCLE_DURATION_S = 5.5;

function CreatorsWorkflowVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [activeSlot, setActiveSlot] = useState(0);
  const [hovered, setHovered] = useState(false);

  const outputs = [
    {
      platform: "X",
      format: "6-part thread",
      detail: "Auto-sliced + hook",
      icon: XIcon,
      color: "#e5e5e5",
    },
    {
      platform: "LinkedIn",
      format: "5-slide PDF",
      detail: "Editorial summary",
      icon: LinkedInIcon,
      color: "#0A66C2",
    },
    {
      platform: "Instagram",
      format: "4:5 carousel",
      detail: "Reframed visuals",
      icon: InstagramIcon,
      color: "#E1306C",
    },
    {
      platform: "YouTube",
      format: "9:16 Short",
      detail: "Captioned cut",
      icon: YouTubeIcon,
      color: "#FF0000",
    },
  ] as const;

  useEffect(() => {
    if (hovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlot((prev) => (prev + 1) % outputs.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [hovered, shouldReduceMotion, outputs.length]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="grid grid-cols-1 gap-3.5 md:grid-cols-[204px_minmax(0,1fr)] md:items-stretch"
    >
      {/* Left/Top: Master Idea Source */}
      <div className="flex flex-col justify-between rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)]/90 p-3.5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-400">
              <span className="signal-live-dot h-1.5 w-1.5 rounded-full bg-rose-400" />
              Master draft
            </span>
            <span className="font-mono text-[9px] text-neutral-500 tabular-nums">1m 40s</span>
          </div>

          <p className="mt-2.5 text-xs font-semibold leading-snug text-neutral-100">
            &ldquo;Why async notes beat status meetings&rdquo;
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-neutral-400">
            Voice memo + 3 product screenshots
          </p>
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-[#f0ece6]/[0.08] pt-2.5 font-mono text-[9px]">
          <span className="text-rose-300">Tone matched</span>
          <span className="text-neutral-500 tabular-nums">4 targets</span>
        </div>
      </div>

      {/* Right/Bottom: 2x2 Adapted Format Cards */}
      <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
        {outputs.map((item, index) => {
          const Icon = item.icon;
          const isActive = index === activeSlot;

          return (
            <button
              key={item.platform}
              type="button"
              onClick={() => setActiveSlot(index)}
              onMouseEnter={() => setActiveSlot(index)}
              className={`flex min-w-0 flex-col justify-between rounded-lg border p-2.5 sm:p-3 text-left transition-[transform,border-color,background-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer ${
                isActive
                  ? "border-rose-400/40 bg-[var(--surface-highlight)]"
                  : "border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)]/80 hover:border-[#f0ece6]/[0.18]"
              }`}
            >
              <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                  <span
                    className="flex h-5 w-5 shrink-0 items-center justify-center rounded border sm:h-6 sm:w-6"
                    style={{
                      color: item.color,
                      backgroundColor: `${item.color}14`,
                      borderColor: `${item.color}28`,
                    }}
                  >
                    <Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  </span>
                  <span className="truncate text-[11px] font-semibold text-neutral-100 sm:text-xs">
                    {item.platform}
                  </span>
                </div>

                <span
                  className={`shrink-0 font-mono text-[9px] whitespace-nowrap ${
                    isActive ? "text-rose-300" : "text-neutral-500"
                  }`}
                >
                  {isActive ? "Adapted" : "Ready"}
                </span>
              </div>

              <div className="mt-2.5 flex items-baseline justify-between gap-2">
                <span className="truncate font-mono text-[10px] text-neutral-300">
                  {item.format}
                </span>
                <span className="hidden truncate text-[10px] text-neutral-500 sm:inline">
                  {item.detail}
                </span>
              </div>

              <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-[#f0ece6]/[0.07]">
                <div
                  style={{
                    transformOrigin: "left center",
                    transform: isActive ? "scaleX(1)" : "scaleX(0.45)",
                    transition: shouldReduceMotion
                      ? "none"
                      : "transform 280ms var(--ease-out), background-color 200ms ease",
                  }}
                  className={`h-full rounded-full ${
                    isActive ? "bg-rose-400/85" : "bg-neutral-600/50"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function FoundersWorkflowVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [activeSlot, setActiveSlot] = useState(0);
  const [hovered, setHovered] = useState(false);

  const releases = [
    {
      channel: "X Thread",
      audience: "Builders",
      time: "09:00",
      copy: "3 fixes behind zero-downtime queues",
      icon: XIcon,
      color: "#e5e5e5",
    },
    {
      channel: "LinkedIn",
      audience: "Customers",
      time: "11:30",
      copy: "Why queue reliability ships faster",
      icon: LinkedInIcon,
      color: "#0A66C2",
    },
    {
      channel: "r/SaaS",
      audience: "Founders",
      time: "14:00",
      copy: "Architecture notes: webhook retries",
      icon: RedditIcon,
      color: "#FF4500",
    },
  ] as const;

  useEffect(() => {
    if (hovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveSlot((prev) => (prev + 1) % releases.length);
    }, 1900);
    return () => window.clearInterval(timer);
  }, [hovered, shouldReduceMotion, releases.length]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col gap-3"
    >
      {/* Top Release Trigger Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)]/90 px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded border border-orange-400/25 bg-orange-400/12 text-orange-300">
            <GitCommitHorizontal className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-xs font-semibold text-neutral-100">
              v2.4 — Zero-downtime webhook queues
            </div>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-orange-400/25 bg-orange-400/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-orange-200 whitespace-nowrap">
          Auto-adapted
        </span>
      </div>

      {/* 3 Timed Audience Cards */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {releases.map((item, index) => {
          const Icon = item.icon;
          const isActive = index === activeSlot;

          return (
            <button
              key={item.channel}
              type="button"
              onClick={() => setActiveSlot(index)}
              onMouseEnter={() => setActiveSlot(index)}
              className={`flex min-w-0 flex-col justify-between rounded-lg border p-3 text-left transition-[transform,border-color,background-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer ${
                isActive
                  ? "border-orange-400/40 bg-[var(--surface-highlight)]"
                  : "border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)]/80 hover:border-[#f0ece6]/[0.18]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span style={{ color: item.color }} className="shrink-0">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="truncate text-xs font-semibold text-neutral-100">
                    {item.channel}
                  </span>
                </div>
                <span
                  className={`shrink-0 font-mono text-[10px] tabular-nums whitespace-nowrap ${
                    isActive ? "font-semibold text-orange-300" : "text-neutral-500"
                  }`}
                >
                  {item.time}
                </span>
              </div>

              <p className="mt-2 truncate text-[11px] text-neutral-300">{item.copy}</p>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] text-neutral-500">{item.audience}</span>
                <span
                  className={`inline-flex items-center gap-1 font-mono text-[9px] ${
                    isActive ? "text-emerald-300" : "text-neutral-500"
                  }`}
                >
                  <Clock3 className="h-2.5 w-2.5" />
                  {isActive ? "Queued" : "Peak"}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TeamsWorkflowVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [hovered, setHovered] = useState(false);

  const stages = [
    {
      num: "01",
      title: "Launch Brief",
      metric: "1 master doc",
      note: "Brief locked · Maya",
    },
    {
      num: "02",
      title: "Native Variants",
      metric: "12 formats",
      note: "4 aspect ratios verified · Dev",
    },
    {
      num: "03",
      title: "Human Sign-off",
      metric: "4 peak slots",
      note: "Queue approved · Alex",
    },
  ] as const;

  useEffect(() => {
    if (hovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % stages.length);
    }, 1850);
    return () => window.clearInterval(timer);
  }, [hovered, shouldReduceMotion, stages.length]);

  const progressScale = (activeStep + 1) / stages.length;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col gap-3"
    >
      {/* Pure GPU Pipeline Progress Hairline */}
      <div className="flex items-center gap-3">
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">
          Release pipeline
        </span>
        <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-[#f0ece6]/[0.08]">
          <div
            style={{
              transformOrigin: "left center",
              transform: `scaleX(${progressScale})`,
              transition: shouldReduceMotion ? "none" : "transform 340ms var(--ease-out)",
            }}
            className="h-full rounded-full bg-gradient-to-r from-sky-400/80 to-rose-400"
          />
        </div>
        <span className="shrink-0 font-mono text-[9px] text-neutral-400 tabular-nums">
          Step {activeStep + 1}/{stages.length}
        </span>
      </div>

      {/* 3 Responsive Stage Cards */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {stages.map((stage, index) => {
          const isActive = index === activeStep;

          return (
            <button
              key={stage.num}
              type="button"
              onClick={() => setActiveStep(index)}
              onMouseEnter={() => setActiveStep(index)}
              className={`flex min-w-0 flex-col justify-between rounded-lg border p-3 text-left transition-[transform,border-color,background-color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer ${
                isActive
                  ? "border-sky-400/40 bg-[var(--surface-highlight)]"
                  : "border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)]/80 hover:border-[#f0ece6]/[0.18]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex h-5 items-center rounded px-1.5 font-mono text-[10px] font-semibold tabular-nums ${
                    isActive
                      ? "bg-sky-400/15 text-sky-300"
                      : "bg-[#1d1c1a] text-neutral-400"
                  }`}
                >
                  {stage.num}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isActive ? "bg-emerald-400" : "bg-neutral-600"
                  }`}
                />
              </div>

              <div className="mt-2.5">
                <div className="truncate text-xs font-semibold text-neutral-100">
                  {stage.title}
                </div>
                <div className="mt-0.5 truncate font-mono text-[10px] text-neutral-400 tabular-nums">
                  {stage.metric}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Approval Activity Strip */}
      <div className="flex items-center justify-between gap-2 rounded-lg border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)]/85 px-3 py-2 font-mono text-[10px]">
        <motion.span
          key={`note-${activeStep}`}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.3, filter: "blur(1.5px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.18, ease: EASE_OUT }}
          className="flex min-w-0 items-center gap-2 text-neutral-200"
        >
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span className="truncate">{stages[activeStep].note}</span>
        </motion.span>
        <span className="shrink-0 whitespace-nowrap text-[9px] uppercase tracking-wider text-emerald-300">
          Gate on
        </span>
      </div>
    </div>
  );
}

function CommunitiesWorkflowVisual() {
  const shouldReduceMotion = useReducedMotion();
  const [activeCommunity, setActiveCommunity] = useState(0);
  const [hovered, setHovered] = useState(false);

  const communities = [
    { name: "r/startups", fit: "98%" },
    { name: "r/SaaS", fit: "95%" },
    { name: "r/entrepreneur", fit: "92%" },
    { name: "r/webdev", fit: "89%" },
    { name: "r/indiehackers", fit: "96%" },
  ] as const;

  const windows = [
    { day: "Mon · 09:00", slot: "Show & Tell", rule: "Flair verified" },
    { day: "Wed · 18:00", slot: "Case Study", rule: "48h cooldown" },
    { day: "Fri · 12:00", slot: "Live AMA", rule: "Peak traffic" },
  ] as const;

  useEffect(() => {
    if (hovered || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveCommunity((prev) => (prev + 1) % communities.length);
    }, 1850);
    return () => window.clearInterval(timer);
  }, [hovered, shouldReduceMotion, communities.length]);

  const activeWindowIndex = activeCommunity % windows.length;
  const selected = communities[activeCommunity];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col gap-3"
    >
      {/* Interactive Subreddit Selector Strip */}
      <div className="flex flex-wrap items-center gap-1.5">
        {communities.map((community, index) => {
          const isSelected = index === activeCommunity;
          return (
            <button
              key={community.name}
              type="button"
              onClick={() => setActiveCommunity(index)}
              onMouseEnter={() => setActiveCommunity(index)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] transition-[transform,border-color,background-color,color] duration-150 ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer ${
                isSelected
                  ? "border-purple-400/45 bg-[var(--surface-highlight)] text-purple-200"
                  : "border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)]/80 text-neutral-400 hover:border-[#f0ece6]/[0.2] hover:text-neutral-200"
              }`}
            >
              <span>{community.name}</span>
              <span
                className={`tabular-nums ${isSelected ? "text-purple-300" : "text-neutral-500"}`}
              >
                {community.fit}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3 Non-Spam Cadence Slots */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {windows.map((windowItem, index) => {
          const isActive = index === activeWindowIndex;

          return (
            <div
              key={windowItem.day}
              className={`rounded-lg border p-3 transition-[border-color,background-color] duration-200 ease-[var(--ease-out)] ${
                isActive
                  ? "border-purple-400/40 bg-[var(--surface-highlight)]"
                  : "border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)]/80"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-neutral-400 tabular-nums">
                  {windowItem.day}
                </span>
                <span
                  className={`inline-flex h-4 w-4 items-center justify-center rounded-full ${
                    isActive
                      ? "bg-purple-400/20 text-purple-300"
                      : "bg-[#1d1c1a] text-neutral-600"
                  }`}
                >
                  <Check className="h-2.5 w-2.5" />
                </span>
              </div>

              <div className="mt-2 truncate text-xs font-semibold text-neutral-100">
                {windowItem.slot}
              </div>
              <div className="mt-0.5 truncate font-mono text-[9px] text-neutral-500">
                {windowItem.rule}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Rule Compliance Bar */}
      <div className="flex items-center justify-between gap-2 rounded-lg border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)]/85 px-3 py-2 font-mono text-[10px]">
        <span className="truncate text-neutral-300">
          {selected.name} · <span className="text-purple-300">{selected.fit} fit</span>
        </span>
        <span className="shrink-0 whitespace-nowrap text-[9px] uppercase tracking-wider text-neutral-500">
          48h cooldown · 0 spam
        </span>
      </div>
    </div>
  );
}

function AudienceVisual({ visual }: { visual: VisualType }) {
  switch (visual) {
    case "distribution":
      return <CreatorsWorkflowVisual />;
    case "founder":
      return <FoundersWorkflowVisual />;
    case "campaign":
      return <TeamsWorkflowVisual />;
    case "communities":
      return <CommunitiesWorkflowVisual />;
  }
}

export default function UseCases() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isAutoRotating || isHovered || shouldReduceMotion) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % AUDIENCES.length);
    }, CYCLE_DURATION_S * 1000);

    return () => window.clearInterval(interval);
  }, [isAutoRotating, isHovered, shouldReduceMotion]);

  const selectAudience = (index: number) => {
    setActiveIndex(index);
    setIsAutoRotating(false);
  };

  const activeAudience = AUDIENCES[activeIndex];
  const ActiveIcon = activeAudience.icon;
  const leftInset = activeIndex * 25;
  const rightInset = (3 - activeIndex) * 25;

  return (
    <section
      id="use-cases"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full overflow-hidden bg-[var(--surface-canvas)] text-neutral-100"
    >
      {/* Padded Editorial Header */}
      <div className="px-5 pt-14 pb-10 sm:px-8 sm:pt-18 lg:px-10">
        <SectionHeader
          align="left"
          eyebrow="Built for Leverage"
          title={
            <>
              Built for{" "}
              <span className="font-serif italic font-normal text-rose-300">
                Someone just like you.
              </span>
            </>
          }
          description="Create once. Let SocioConnect handle the dialect, timing, and cross-platform reach for every stage of growth."
        />
      </div>

      {/* Main Responsive Split Container */}
      <div className="grid grid-cols-1 dash-frame border-t lg:grid-cols-[316px_minmax(0,1fr)]">
        {/* Mobile & Tablet (<1024px): Single-Row clip-path Segmented Bar */}
        <div className="dash-frame border-b px-4 py-3 sm:px-8 lg:hidden">
          <div className="relative rounded-full border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)]/90 p-1">
            <div className="grid grid-cols-4">
              {AUDIENCES.map((audience, index) => (
                <button
                  key={audience.id}
                  type="button"
                  onClick={() => selectAudience(index)}
                  className="min-w-0 truncate rounded-full px-1 py-1.5 text-center font-mono text-[10px] text-neutral-400 transition-[color,transform] duration-150 ease-[var(--ease-out)] hover:text-neutral-200 active:scale-[0.97] cursor-pointer sm:text-[11px]"
                >
                  <span className="sm:hidden">{audience.shortLabel}</span>
                  <span className="hidden sm:inline">{audience.label}</span>
                </button>
              ))}
            </div>

            <div
              aria-hidden="true"
              style={{
                clipPath: `inset(0 ${rightInset}% 0 ${leftInset}% round 9999px)`,
                transition: shouldReduceMotion ? "none" : "clip-path 260ms var(--ease-out)",
              }}
              className="pointer-events-none absolute inset-1 grid grid-cols-4 rounded-full bg-[var(--surface-highlight)] text-neutral-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            >
              {AUDIENCES.map((audience) => (
                <div
                  key={audience.id}
                  className="min-w-0 truncate px-1 py-1.5 text-center font-mono text-[10px] font-medium text-neutral-100 sm:text-[11px]"
                >
                  <span className="sm:hidden">{audience.shortLabel}</span>
                  <span className="hidden sm:inline">{audience.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop (>=1024px): Editorial Left Workflow Rail */}
        <div className="hidden dash-frame lg:flex lg:flex-col lg:justify-between lg:border-r lg:p-8">
          <div>
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-neutral-500">
              <span>01–04 · Workflows</span>
              <span>
                {isAutoRotating && !isHovered && !shouldReduceMotion ? "Auto" : "Pinned"}
              </span>
            </div>

            <div className="space-y-2">
              {AUDIENCES.map((audience, index) => {
                const Icon = audience.icon;
                const isActive = index === activeIndex;

                return (
                  <button
                    key={audience.id}
                    type="button"
                    onClick={() => selectAudience(index)}
                    className={`group relative w-full overflow-hidden rounded-xl border p-3.5 text-left transition-[transform,background-color,border-color,color] duration-150 ease-[var(--ease-out)] active:scale-[0.985] cursor-pointer ${
                      isActive
                        ? "border-[#f0ece6]/[0.16] bg-[var(--surface-card)] text-neutral-100"
                        : "border-transparent bg-transparent text-neutral-400 hover:bg-[var(--surface-card)]/60 hover:text-neutral-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
                          isActive
                            ? "border-[#f0ece6]/[0.14] bg-[var(--surface-elevated)]"
                            : "border-transparent bg-transparent group-hover:bg-[var(--surface-elevated)]/60"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 transition-colors duration-150 ${
                            isActive
                              ? audience.accent
                              : "text-neutral-500 group-hover:text-neutral-300"
                          }`}
                        />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium tracking-tight">
                          {audience.label}
                        </div>
                        <div className="mt-0.5 truncate font-mono text-[10px] text-neutral-500">
                          {audience.railSummary}
                        </div>
                      </div>

                      <span className="shrink-0 font-mono text-[10px] text-neutral-500 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {isActive && isAutoRotating && !isHovered && !shouldReduceMotion && (
                      <motion.span
                        key={`progress-${activeAudience.id}`}
                        aria-hidden="true"
                        initial={{ transform: "scaleX(0)" }}
                        animate={{ transform: "scaleX(1)" }}
                        transition={{ duration: CYCLE_DURATION_S, ease: "linear" }}
                        style={{ transformOrigin: "left center" }}
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-rose-400/75"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#f0ece6]/[0.08] pt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">
            <span>43 channels</span>
            <span>Approval gate on</span>
          </div>
        </div>

        {/* Unified Right Showcase Stage */}
        <div className="relative p-5 sm:p-8 lg:p-10">
          <motion.div
            key={activeAudience.id}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0.25, transform: "translateY(4px)", filter: "blur(1.5px)" }
            }
            animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="flex h-full flex-col justify-between"
          >
            {/* Editorial Copy + Outcome Metrics */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-300">
                  <ActiveIcon className={`h-3 w-3 ${activeAudience.accent}`} />
                  <span>{activeAudience.label}</span>
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  {activeAudience.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-full border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)]/80 px-2.5 py-1 font-mono text-[10px] text-neutral-400 tabular-nums whitespace-nowrap"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold leading-tight tracking-tight text-neutral-100 sm:text-2xl lg:text-[1.75rem]">
                {activeAudience.title}
              </h3>

              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-neutral-400 sm:text-sm">
                {activeAudience.description}
              </p>
            </div>

            {/* Single Unified Interactive Workflow Card */}
            <div className="mt-6 rounded-xl border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] p-4 sm:p-6">
              <AudienceVisual visual={activeAudience.id} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
