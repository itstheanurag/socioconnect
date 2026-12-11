import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const ALL_TOOLS = [
  { slug: "thread-splitter", label: "X Thread Splitter", desc: "Split essays into 280-char threads" },
  { slug: "character-counter", label: "Character Counter", desc: "Check limits across 8+ networks" },
  { slug: "best-time-to-post", label: "Best Time to Post", desc: "Peak windows by channel & timezone" },
  { slug: "subreddit-checker", label: "Subreddit Fit Checker", desc: "Score draft fit & find communities" },
  { slug: "image-resizer", label: "Social Image Resizer", desc: "Crop & export presets in-browser" },
  { slug: "utm-builder", label: "UTM Link Builder", desc: "Build clean campaign tracking URLs" },
];

export function ToolsCrossLinks({ currentSlug }: { currentSlug: string }) {
  const others = ALL_TOOLS.filter((t) => t.slug !== currentSlug);

  return (
    <section className="px-5 py-12 sm:px-8 lg:px-12">
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
        More Free Publishing Tools
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {others.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="group flex flex-col justify-between rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-4 transition-colors hover:border-[#f0ece6]/[0.26] hover:bg-[var(--surface-elevated)]"
          >
            <div>
              <div className="text-sm font-semibold text-neutral-100">{tool.label}</div>
              <div className="mt-1 text-xs text-neutral-500">{tool.desc}</div>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400 group-hover:text-rose-300">
              Open <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
