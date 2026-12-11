"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Link2, RotateCcw } from "lucide-react";

const CHANNEL_PRESETS = [
  { label: "X / Twitter", source: "x", medium: "social" },
  { label: "LinkedIn", source: "linkedin", medium: "social" },
  { label: "Reddit", source: "reddit", medium: "community" },
  { label: "Telegram", source: "telegram", medium: "community" },
  { label: "YouTube", source: "youtube", medium: "video" },
  { label: "Newsletter", source: "substack", medium: "newsletter" },
];

export function UtmBuilderTool() {
  const [baseUrl, setBaseUrl] = useState("https://socioconnect.app/demo");
  const [source, setSource] = useState("x");
  const [medium, setMedium] = useState("social");
  const [campaign, setCampaign] = useState("product_launch");
  const [content, setContent] = useState("thread_cta");
  const [term, setTerm] = useState("");
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const trimmed = baseUrl.trim();
    if (!trimmed) return { url: "", error: "Enter a destination URL." };

    try {
      const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
      const parsed = new URL(normalized);
      const clean = (v: string) => v.trim().toLowerCase().replace(/\s+/g, "_");

      if (source.trim()) parsed.searchParams.set("utm_source", clean(source));
      if (medium.trim()) parsed.searchParams.set("utm_medium", clean(medium));
      if (campaign.trim()) parsed.searchParams.set("utm_campaign", clean(campaign));
      if (content.trim()) parsed.searchParams.set("utm_content", clean(content));
      if (term.trim()) parsed.searchParams.set("utm_term", clean(term));

      return { url: parsed.toString(), error: null };
    } catch {
      return { url: "", error: "Please enter a valid URL (e.g. https://example.com/page)." };
    }
  }, [baseUrl, source, medium, campaign, content, term]);

  const handleCopy = async () => {
    if (!result.url) return;
    await navigator.clipboard.writeText(result.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleReset = () => {
    setBaseUrl("https://socioconnect.app");
    setSource("");
    setMedium("");
    setCampaign("");
    setContent("");
    setTerm("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-4 rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-[#f0ece6]/[0.08] pb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
            Campaign Parameters
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400 hover:text-neutral-200 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>

        <div>
          <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
            Quick Channel Fill
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {CHANNEL_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setSource(preset.source);
                  setMedium(preset.medium);
                }}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  source === preset.source && medium === preset.medium
                    ? "border-rose-400/50 bg-rose-500/15 text-rose-200"
                    : "border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="utm-url"
            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400"
          >
            Destination URL *
          </label>
          <input
            id="utm-url"
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://yoursite.com/launch"
            className="mt-1.5 w-full rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-4 py-2.5 text-sm text-neutral-100 focus:border-rose-400/50 focus:outline-none"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="utm-source"
              className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400"
            >
              utm_source
            </label>
            <input
              id="utm-source"
              type="text"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="x, linkedin, newsletter"
              className="mt-1.5 w-full rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-3.5 py-2.5 text-sm text-neutral-100 focus:border-rose-400/50 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="utm-medium"
              className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400"
            >
              utm_medium
            </label>
            <input
              id="utm-medium"
              type="text"
              value={medium}
              onChange={(e) => setMedium(e.target.value)}
              placeholder="social, community, video"
              className="mt-1.5 w-full rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-3.5 py-2.5 text-sm text-neutral-100 focus:border-rose-400/50 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="utm-campaign"
              className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400"
            >
              utm_campaign
            </label>
            <input
              id="utm-campaign"
              type="text"
              value={campaign}
              onChange={(e) => setCampaign(e.target.value)}
              placeholder="spring_launch"
              className="mt-1.5 w-full rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-3.5 py-2.5 text-sm text-neutral-100 focus:border-rose-400/50 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="utm-content"
              className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400"
            >
              utm_content (optional)
            </label>
            <input
              id="utm-content"
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="hero_link, thread_cta"
              className="mt-1.5 w-full rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-3.5 py-2.5 text-sm text-neutral-100 focus:border-rose-400/50 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="utm-term"
            className="block font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400"
          >
            utm_term (optional)
          </label>
          <input
            id="utm-term"
            type="text"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="keyword or segment"
            className="mt-1.5 w-full rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-3.5 py-2.5 text-sm text-neutral-100 focus:border-rose-400/50 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5 sm:p-6">
        <div>
          <div className="flex items-center gap-2 border-b border-[#f0ece6]/[0.08] pb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-300">
            <Link2 className="h-3.5 w-3.5 text-rose-300" />
            Generated Tracking URL
          </div>

          {result.error ? (
            <div className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/10 p-4 text-sm text-amber-200">
              {result.error}
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] p-4 font-mono text-xs leading-relaxed break-all text-emerald-300">
              {result.url}
            </div>
          )}

          <div className="mt-6 space-y-2 rounded-xl border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] p-4 text-xs text-neutral-400">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-300">
              Naming Hygiene
            </div>
            <p>
              Spaces are automatically normalized to lowercase underscores so your analytics tools
              never split traffic across casing duplicates like <code>LinkedIn</code> vs{" "}
              <code>linkedin</code>.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <button
            type="button"
            disabled={!result.url}
            onClick={handleCopy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-neutral-100 transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied to clipboard
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy UTM Link
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
