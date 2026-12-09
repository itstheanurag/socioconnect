"use client";

import Link from "next/link";
import Auralis from "@/component/background/auralis";
import HoneycombGrid from "@/component/landing/honeycomb-grid";
import { ArrowRight, Play, Check } from "lucide-react";
import { useAuth } from "@/context/auth-context";

export default function Hero() {
  const { openAuthModal } = useAuth();

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-center items-center pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[var(--surface-canvas)]"
    >
      {/* Background Auralis 3D/WebGL Shader Layer - preserved strictly */}
      <div
        className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
        aria-hidden="true"
      >
        <Auralis
          speed={0.25}
          grain={0.5}
          colors={["#ef4444", "#dc2626", "#991b1b"]}
          className="w-full h-full"
        />
        {/* Subtle Vignette overlays for soft depth into warm charcoal */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#171615]/55 via-transparent to-[#171615]" />
      </div>

      {/* Main Hero Foreground Content */}
      <div className="relative z-10 w-full min-w-0 max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Rounded Pill Announcement Badge */}
        <button
          type="button"
          onClick={openAuthModal}
          className="group relative mb-6 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full border border-[#f0ece6]/[0.15] bg-[#1d1c1a]/88 px-4 py-1.5 backdrop-blur-md transition-[transform,background-color,border-color] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.25] hover:bg-[#242220]/95 active:scale-[0.97] cursor-pointer"
        >
          <span className="flex h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
          <span className="text-xs font-medium text-neutral-300">
            Next-Gen Multi-Platform Scheduler •
          </span>
          <span className="font-serif italic text-xs font-normal text-rose-400 group-hover:translate-x-0.5 transition-transform duration-150 ease-[var(--ease-out)] flex items-center">
            effortless cross-posting
          </span>
        </button>

        {/* Headline with editorial Serif Italic + Space Grotesk blend */}
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-neutral-100 leading-[1.12] max-w-4xl">
          One Post.{" "}
          <span className="font-serif italic font-normal text-rose-300">Every Platform.</span>{" "}
          Scheduled in{" "}
          <span className="font-serif italic font-normal text-neutral-100 underline decoration-rose-500/40 decoration-wavy decoration-1 underline-offset-8">
            Seconds.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-xl text-neutral-300 max-w-2xl font-light leading-relaxed">
          Draft once, customize for your audience, and{" "}
          <span className="font-serif italic font-normal text-neutral-100">
            automatically broadcast
          </span>{" "}
          across all major social networks simultaneously.
        </p>

        {/* Call to Actions with crisp press feedback */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={openAuthModal}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full font-semibold text-neutral-100 bg-red-600 hover:bg-red-500 shadow-[0_0_25px_rgba(220,38,38,0.4)] hover:shadow-[0_0_35px_rgba(220,38,38,0.55)] transition-[transform,background-color,box-shadow] duration-150 ease-[var(--ease-out)] active:scale-[0.97] cursor-pointer"
          >
            <span>Start Free Trial</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <Link
            href="/demo"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium text-neutral-200 bg-[#1d1c1a]/85 hover:bg-[#262421] border border-[#f0ece6]/[0.12] hover:border-[#f0ece6]/[0.2] backdrop-blur-md transition-[transform,background-color,border-color,color] duration-150 ease-[var(--ease-out)] hover:text-neutral-100 active:scale-[0.97]"
          >
            <Play className="w-4 h-4 fill-neutral-200 text-neutral-200" />
            <span>Watch 2-min Demo</span>
          </Link>
        </div>

        {/* Micro Social Proof */}
        <div className="mt-5 flex items-center gap-6 text-xs text-neutral-400">
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            14-day free trial
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            No credit card required
          </span>
          <span className="flex items-center gap-1.5 hidden sm:flex">
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            Instant multi-channel sync
          </span>
        </div>

        {/* Honeycomb Structured Platform Grid with vanishing/reappearing animations */}
        <div className="mt-14 w-full max-w-full overflow-hidden relative">
          <HoneycombGrid />
        </div>
      </div>
    </section>
  );
}
