"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";

type NicheKey = "saas" | "dev" | "ai" | "indie" | "marketing";

const SUBREDDIT_MAP: Record<
  NicheKey,
  Array<{ name: string; vibe: string; rule: string }>
> = {
  saas: [
    { name: "r/SaaS", vibe: "Founders & MRR journeys", rule: "Share concrete metrics, lessons, or teardowns — avoid bare landing page drops." },
    { name: "r/microsaas", vibe: "Lean profitable products", rule: "Explain the problem solved and tech stack transparently." },
    { name: "r/EntrepreneurRideAlong", vibe: "Build-in-public stories", rule: "Lead with a detailed story; keep product mentions natural." },
  ],
  dev: [
    { name: "r/webdev", vibe: "Frontend & full-stack engineers", rule: "Showoff Saturday for launches; share architecture and code details." },
    { name: "r/programming", vibe: "Deep technical writing", rule: "Strict anti-promo rules — submit technical postmortems or benchmarks only." },
    { name: "r/selfhosted", vibe: "Open-source & Docker tools", rule: "Must be genuinely self-hostable with clear repo/compose docs." },
  ],
  ai: [
    { name: "r/LocalLLaMA", vibe: "Open models & agent tooling", rule: "Include reproducible benchmarks, prompts, or open repos." },
    { name: "r/ClaudeAI", vibe: "Claude & MCP workflows", rule: "Highlight practical MCP workflows, demos, or real lessons learned." },
    { name: "r/MachineLearning", vibe: "Research & engineering", rule: "Requires technical rigor; avoid marketing claims." },
  ],
  indie: [
    { name: "r/SideProject", vibe: "Friendly launchpad", rule: "Great for demos and feedback; explain what you built and ask specific questions." },
    { name: "r/indiehackers", vibe: "Bootstrapped makers", rule: "Focus on distribution, validation, and honest numbers." },
    { name: "r/InternetIsBeautiful", vibe: "Free single-purpose web tools", rule: "No paywalls, no sign-up walls, no heavy ads." },
  ],
  marketing: [
    { name: "r/marketing", vibe: "Strategy & channel ops", rule: "Frame around a repeatable insight rather than pitching a tool." },
    { name: "r/content_marketing", vibe: "Editorial & distribution", rule: "Share real workflows, templates, or campaign results." },
    { name: "r/socialmedia", vibe: "Platform tactics", rule: "Helpful discussion posts outperform promotional links." },
  ],
};

const HYPE_WORDS = [
  "revolutionary",
  "game-changer",
  "game changer",
  "10x",
  "guaranteed",
  "buy now",
  "limited offer",
  "sign up now",
  "best ever",
];

export function SubredditCheckerTool() {
  const [niche, setNiche] = useState<NicheKey>("indie");
  const [title, setTitle] = useState(
    "I built an open-source MCP server so Claude can draft social posts with a human approval gate",
  );
  const [body, setBody] = useState(
    "After accidentally letting an automation script double-post a release note, I rebuilt our publishing workflow around explicit publish intents and OAuth 2.1 scopes. Happy to share how we structured the token exchange and answer any architecture questions.",
  );

  const analysis = useMemo(() => {
    const warnings: string[] = [];
    const passes: string[] = [];
    let score = 100;

    if (title.trim().length < 15) {
      warnings.push("Title is very short — add clear context on what you built or learned.");
      score -= 15;
    } else if (title.trim().length > 220) {
      warnings.push("Title is close to Reddit's 300-char limit — tighten it for mobile readability.");
      score -= 10;
    } else {
      passes.push("Title length is crisp and scannable.");
    }

    if (/[A-Z]{5,}/.test(title) || (title.match(/!/g) || []).length >= 2) {
      warnings.push("Excessive ALL-CAPS or exclamation marks can trigger spam heuristics.");
      score -= 15;
    } else {
      passes.push("Tone avoids clickbait punctuation and shouting.");
    }

    const combined = `${title} ${body}`.toLowerCase();
    const matchedHype = HYPE_WORDS.filter((w) => combined.includes(w));
    if (matchedHype.length > 0) {
      warnings.push(`Found promotional phrasing (${matchedHype.join(", ")}) — rewrite in plain, factual language.`);
      score -= 20;
    } else {
      passes.push("No obvious promotional buzzwords detected.");
    }

    const linkCount = (body.match(/https?:\/\/\S+/g) || []).length;
    if (linkCount > 2) {
      warnings.push(`Found ${linkCount} links in body — keep to 0–1 links to avoid AutoModerator removal.`);
      score -= 20;
    } else {
      passes.push("Link density is safe for most AutoModerator filters.");
    }

    if (body.trim().length < 80) {
      warnings.push("Body is thin — add backstory, lessons, or a question to invite real discussion.");
      score -= 15;
    } else {
      passes.push("Body provides enough context to spark comments.");
    }

    return {
      score: Math.max(0, score),
      warnings,
      passes,
    };
  }, [title, body]);

  const subs = SUBREDDIT_MAP[niche];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
          Draft Inspector
        </div>

        <div className="mt-4">
          <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
            Target Category
          </label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {(
              [
                { key: "indie", label: "Indie / SideProject" },
                { key: "saas", label: "SaaS & Founders" },
                { key: "dev", label: "Developer Tools" },
                { key: "ai", label: "AI & MCP" },
                { key: "marketing", label: "Marketing" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setNiche(opt.key)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  niche === opt.key
                    ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                    : "border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor="reddit-title"
            className="flex justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400"
          >
            <span>Post Title</span>
            <span>{title.length} / 300</span>
          </label>
          <input
            id="reddit-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-4 py-2.5 text-sm text-neutral-100 focus:border-rose-400/50 focus:outline-none"
          />
        </div>

        <div className="mt-4">
          <label
            htmlFor="reddit-body"
            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400"
          >
            Post Body (Markdown)
          </label>
          <textarea
            id="reddit-body"
            rows={7}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="mt-2 w-full resize-y rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] p-4 text-sm leading-relaxed text-neutral-100 focus:border-rose-400/50 focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-5">
        <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-[#f0ece6]/[0.08] pb-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-300">
              Reddit Readiness Score
            </span>
            <span
              className={`rounded-full border px-3 py-1 font-mono text-xs font-bold ${
                analysis.score >= 80
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : analysis.score >= 55
                    ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                    : "border-red-500/30 bg-red-500/10 text-red-300"
              }`}
            >
              {analysis.score} / 100
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {analysis.warnings.map((w) => (
              <div
                key={w}
                className="flex items-start gap-2.5 rounded-lg border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-200"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>{w}</span>
              </div>
            ))}
            {analysis.passes.map((p) => (
              <div
                key={p}
                className="flex items-start gap-2.5 rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] p-3 text-xs text-neutral-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{p}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            Recommended Subreddits & Norms
          </div>
          <div className="mt-4 space-y-3">
            {subs.map((sub) => (
              <div
                key={sub.name}
                className="rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-neutral-100">
                    {sub.name}
                  </span>
                  <span className="text-[11px] text-neutral-500">{sub.vibe}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-400">{sub.rule}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
