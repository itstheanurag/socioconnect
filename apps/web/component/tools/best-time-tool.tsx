"use client";

import { useMemo, useState } from "react";
import { Clock, Globe, Sparkles } from "lucide-react";

type PlatformKey = "x" | "linkedin" | "reddit" | "youtube" | "telegram" | "instagram";

interface WindowSlot {
  day: string;
  startUtc: number;
  endUtc: number;
  score: "Peak" | "Strong";
  note: string;
}

const PLATFORM_WINDOWS: Record<
  PlatformKey,
  { name: string; cadence: string; tip: string; slots: WindowSlot[] }
> = {
  x: {
    name: "X (Twitter)",
    cadence: "1–3 posts/day + 2 threads/week",
    tip: "Threads perform best when the hook lands right before US East morning coffee or early afternoon desk breaks.",
    slots: [
      { day: "Tuesday", startUtc: 13, endUtc: 15, score: "Peak", note: "Morning feed velocity" },
      { day: "Wednesday", startUtc: 14, endUtc: 16, score: "Peak", note: "Highest reply rate" },
      { day: "Thursday", startUtc: 13, endUtc: 15, score: "Peak", note: "Launch & thread window" },
      { day: "Friday", startUtc: 14, endUtc: 15, score: "Strong", note: "Demo & build-in-public" },
      { day: "Sunday", startUtc: 16, endUtc: 18, score: "Strong", note: "Long-form weekend reads" },
    ],
  },
  linkedin: {
    name: "LinkedIn",
    cadence: "3–5 posts/week (Tue–Thu core)",
    tip: "Avoid late Friday and Saturday for B2B posts. Reply to comments in the first 45 minutes to extend reach.",
    slots: [
      { day: "Tuesday", startUtc: 12, endUtc: 14, score: "Peak", note: "Executive morning check-in" },
      { day: "Wednesday", startUtc: 13, endUtc: 15, score: "Peak", note: "Mid-week B2B peak" },
      { day: "Thursday", startUtc: 12, endUtc: 14, score: "Peak", note: "Case studies & launches" },
      { day: "Monday", startUtc: 14, endUtc: 15, score: "Strong", note: "Weekly kickoff insights" },
    ],
  },
  reddit: {
    name: "Reddit",
    cadence: "1–2 high-value posts/week",
    tip: "Early upvote velocity in the first 30 minutes determines front-page ranking. Post right before US East wakes up.",
    slots: [
      { day: "Tuesday", startUtc: 12, endUtc: 14, score: "Peak", note: "r/webdev & SaaS peak" },
      { day: "Wednesday", startUtc: 12, endUtc: 15, score: "Peak", note: "High comment engagement" },
      { day: "Thursday", startUtc: 13, endUtc: 15, score: "Peak", note: "Show-off & deep dives" },
      { day: "Saturday", startUtc: 14, endUtc: 17, score: "Strong", note: "r/SideProject weekend crowd" },
    ],
  },
  youtube: {
    name: "YouTube Shorts",
    cadence: "3–5 Shorts/week",
    tip: "Publish 1–2 hours before evening mobile browsing so YouTube has time to index and test your Short in initial cohorts.",
    slots: [
      { day: "Tuesday", startUtc: 18, endUtc: 21, score: "Peak", note: "After-work mobile surge" },
      { day: "Thursday", startUtc: 18, endUtc: 21, score: "Peak", note: "High completion window" },
      { day: "Friday", startUtc: 17, endUtc: 20, score: "Strong", note: "Weekend discovery ramp" },
      { day: "Saturday", startUtc: 15, endUtc: 18, score: "Strong", note: "All-day casual browsing" },
    ],
  },
  telegram: {
    name: "Telegram Channels",
    cadence: "2–4 high-signal updates/week",
    tip: "Telegram delivers push notifications directly. Keep broadcasts crisp and timed during waking daytime hours in your primary region.",
    slots: [
      { day: "Tuesday", startUtc: 13, endUtc: 15, score: "Peak", note: "High immediate open rate" },
      { day: "Thursday", startUtc: 14, endUtc: 16, score: "Peak", note: "Release & digest drops" },
      { day: "Sunday", startUtc: 15, endUtc: 17, score: "Strong", note: "Weekly roundup reads" },
    ],
  },
  instagram: {
    name: "Instagram",
    cadence: "3–5 Reels or Carousels/week",
    tip: "Carousels get saved during weekday lunch breaks; Reels surge in the early evening.",
    slots: [
      { day: "Tuesday", startUtc: 15, endUtc: 17, score: "Peak", note: "Lunchtime carousel saves" },
      { day: "Wednesday", startUtc: 16, endUtc: 18, score: "Peak", note: "Mid-week Reels reach" },
      { day: "Friday", startUtc: 15, endUtc: 17, score: "Strong", note: "Pre-weekend discovery" },
    ],
  },
};

const TIMEZONES = [
  { label: "UTC (GMT+0)", offset: 0 },
  { label: "US East — EST (UTC-5)", offset: -5 },
  { label: "US West — PST (UTC-8)", offset: -8 },
  { label: "Central Europe — CET (UTC+1)", offset: 1 },
  { label: "India — IST (UTC+5:30)", offset: 5.5 },
  { label: "Singapore — SGT (UTC+8)", offset: 8 },
];

function formatHour(utcHour: number, offset: number): string {
  const raw = (utcHour + offset + 24) % 24;
  const hrs = Math.floor(raw);
  const mins = Math.round((raw - hrs) * 60);
  const period = hrs >= 12 ? "PM" : "AM";
  const displayH = hrs % 12 === 0 ? 12 : hrs % 12;
  const displayM = mins === 0 ? "00" : String(mins).padStart(2, "0");
  return `${displayH}:${displayM} ${period}`;
}

export function BestTimeTool() {
  const [platform, setPlatform] = useState<PlatformKey>("x");
  const [tzOffset, setTzOffset] = useState(-5);

  const selected = PLATFORM_WINDOWS[platform];

  const convertedSlots = useMemo(
    () =>
      selected.slots.map((slot) => ({
        ...slot,
        localRange: `${formatHour(slot.startUtc, tzOffset)} – ${formatHour(slot.endUtc, tzOffset)}`,
      })),
    [selected, tzOffset],
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
            1. Choose Platform
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {(Object.keys(PLATFORM_WINDOWS) as PlatformKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setPlatform(key)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  platform === key
                    ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                    : "border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] text-neutral-300 hover:border-[#f0ece6]/[0.24]"
                }`}
              >
                {PLATFORM_WINDOWS[key].name}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="tz-select"
            className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400"
          >
            <Globe className="h-3.5 w-3.5 text-rose-300" />
            2. Your Local Timezone
          </label>
          <select
            id="tz-select"
            value={tzOffset}
            onChange={(e) => setTzOffset(Number(e.target.value))}
            className="mt-3 w-full rounded-lg border border-[#f0ece6]/[0.14] bg-[var(--surface-sunken)] px-3.5 py-2.5 text-sm text-neutral-100 focus:border-rose-400/50 focus:outline-none"
          >
            {TIMEZONES.map((tz) => (
              <option key={tz.label} value={tz.offset}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-[#f0ece6]/[0.08] pb-4">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-300">
              <Clock className="h-3.5 w-3.5 text-rose-300" />
              Recommended Windows · {selected.name}
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {convertedSlots.map((slot) => (
              <div
                key={`${slot.day}-${slot.startUtc}`}
                className="flex flex-col justify-between gap-2 rounded-xl border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-base font-bold text-neutral-100">
                      {slot.day}
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                        slot.score === "Peak"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                          : "border-sky-500/30 bg-sky-500/10 text-sky-300"
                      }`}
                    >
                      {slot.score}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-neutral-500">{slot.note}</p>
                </div>
                <div className="font-mono text-sm font-semibold text-rose-200">
                  {slot.localRange}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
              Suggested Cadence
            </div>
            <div className="mt-2 font-display text-xl font-bold text-neutral-100">
              {selected.cadence}
            </div>
          </div>

          <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-6">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Channel Playbook Tip
            </div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">{selected.tip}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
