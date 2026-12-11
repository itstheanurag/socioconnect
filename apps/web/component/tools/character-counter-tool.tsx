"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Trash2 } from "lucide-react";

interface PlatformLimit {
  name: string;
  limit: number;
  sweetSpot?: string;
}

const PLATFORM_LIMITS: PlatformLimit[] = [
  { name: "X (Standard)", limit: 280, sweetSpot: "180–260 chars" },
  { name: "Bluesky", limit: 300, sweetSpot: "200–280 chars" },
  { name: "Reddit Title", limit: 300, sweetSpot: "60–140 chars" },
  { name: "Threads", limit: 500, sweetSpot: "250–450 chars" },
  { name: "YouTube Title", limit: 100, sweetSpot: "50–70 chars" },
  { name: "Telegram Media Caption", limit: 1024, sweetSpot: "300–800 chars" },
  { name: "Instagram Caption", limit: 2200, sweetSpot: "125–300 chars" },
  { name: "LinkedIn Post", limit: 3000, sweetSpot: "First 210 chars before fold" },
];

export function CharacterCounterTool() {
  const [text, setText] = useState(
    "One post, adapted for every room. Draft once and tune length, tone, and formatting for X, LinkedIn, Reddit, Telegram, and YouTube Shorts.",
  );
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const lines = text ? text.split(/\n/).length : 0;
    const hashtags = (text.match(/#[\w-]+/g) || []).length;
    const mentions = (text.match(/@[\w.-]+/g) || []).length;
    const links = (text.match(/https?:\/\/\S+/g) || []).length;
    const readSec = Math.max(1, Math.ceil((words / 220) * 60));

    return { chars, charsNoSpaces, words, lines, hashtags, mentions, links, readSec };
  }, [text]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 border-b border-[#f0ece6]/[0.08] pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
            Live Draft
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-300 hover:border-[#f0ece6]/[0.24] cursor-pointer"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              onClick={() => setText("")}
              className="inline-flex items-center gap-1 rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400 hover:text-neutral-200 cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
              Clear
            </button>
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={11}
          placeholder="Type or paste your social post here..."
          className="mt-4 w-full resize-y rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] p-4 text-sm leading-relaxed text-neutral-100 placeholder:text-neutral-600 focus:border-rose-400/50 focus:outline-none"
        />

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Characters", value: stats.chars },
            { label: "Words", value: stats.words },
            { label: "No Spaces", value: stats.charsNoSpaces },
            { label: "Read Time", value: `${stats.readSec}s` },
            { label: "Lines", value: stats.lines },
            { label: "Hashtags", value: stats.hashtags },
            { label: "Mentions", value: stats.mentions },
            { label: "Links", value: stats.links },
          ].map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] p-3"
            >
              <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-500">
                {metric.label}
              </div>
              <div className="mt-1 font-display text-lg font-bold text-neutral-100">
                {metric.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
        <div className="border-b border-[#f0ece6]/[0.08] pb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-300">
          Platform Limit Check
        </div>
        <div className="mt-4 space-y-3.5">
          {PLATFORM_LIMITS.map((p) => {
            const pct = Math.min(100, Math.round((stats.chars / p.limit) * 100));
            const remaining = p.limit - stats.chars;
            const isOver = remaining < 0;

            return (
              <div
                key={p.name}
                className="rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-neutral-100">{p.name}</span>
                    {p.sweetSpot && (
                      <span className="ml-2 text-[11px] text-neutral-500">{p.sweetSpot}</span>
                    )}
                  </div>
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      isOver ? "text-red-400" : "text-emerald-300"
                    }`}
                  >
                    {isOver ? `${Math.abs(remaining)} over` : `${remaining} left`}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-800">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      isOver ? "bg-red-500" : pct > 85 ? "bg-amber-400" : "bg-emerald-400"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
