import type { Metadata } from "next";
import Link from "next/link";
import { GitCommitHorizontal, Sparkles, ShieldCheck, Webhook, Bot, Layers } from "lucide-react";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { StartPublishingButton } from "@/component/marketing/start-publishing-button";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Product updates, new platform integrations, MCP server releases, and infrastructure improvements across SocioConnect.",
  alternates: { canonical: "/changelog" },
};

interface ReleaseEntry {
  version: string;
  date: string;
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
  icon: "sparkles" | "shield" | "webhook" | "bot" | "layers";
}

const RELEASES: ReleaseEntry[] = [
  {
    version: "v2.4",
    date: "October 2026",
    tag: "Workspaces & Billing",
    title: "Workspace-scoped billing, invitations, and community routing",
    summary:
      "Multi-member teams can now isolate billing, notifications, and community connectors cleanly per workspace.",
    highlights: [
      "Added workspace-level billing entitlements and seat management with Dodo Payments.",
      "Introduced email-based workspace invitations with role-scoped acceptance links.",
      "Scoped community feeds and notification streams to the active workspace.",
    ],
    icon: "layers",
  },
  {
    version: "v2.3",
    date: "September 2026",
    tag: "Developer Platform",
    title: "Webhooks, API key rate limits, and idempotent publish intents",
    summary:
      "Built production reliability primitives for teams integrating SocioConnect into CI/CD pipelines and custom agents.",
    highlights: [
      "Launched signed outbound webhooks for dispatch success, retries, and account token expiry.",
      "Added per-API-key sliding-window rate limits and granular scope enforcement.",
      "Shipped idempotency keys on publish endpoints to prevent duplicate broadcasts on network retries.",
    ],
    icon: "webhook",
  },
  {
    version: "v2.2",
    date: "August 2026",
    tag: "MCP & AI Agents",
    title: "Remote MCP server with OAuth 2.1 + PKCE and approval gates",
    summary:
      "Connect ChatGPT, Claude, Cursor, or Codex directly to SocioConnect while keeping a strict human confirmation step before any post publishes.",
    highlights: [
      "Published remote MCP endpoint with dynamic client registration and protected-resource metadata.",
      "Separated drafting scopes (posts:write) from publishing scopes (posts:publish).",
      "Added interactive publish preview widgets and explicit confirmation intents.",
    ],
    icon: "shield",
  },
  {
    version: "v2.1",
    date: "July 2026",
    tag: "Automation",
    title: "Telegram & Discord bot orchestration and direct R2 uploads",
    summary:
      "Streamlined media-heavy workflows and community broadcasts with zero proxy bottlenecks.",
    highlights: [
      "Added multi-channel Telegram bot routing and Discord webhook/bot scheduling.",
      "Moved image and short-form video uploads to direct-to-Cloudflare R2 presigned URLs.",
      "Added per-destination retry controls for transient platform API errors.",
    ],
    icon: "bot",
  },
  {
    version: "v2.0",
    date: "June 2026",
    tag: "Composer Engine",
    title: "Per-platform dialect composer and 40+ channel architecture",
    summary:
      "Rebuilt the composer around one master draft that forks cleanly into native formats for X threads, LinkedIn posts, Reddit submissions, YouTube Shorts, and newsletters.",
    highlights: [
      "Introduced side-by-side platform previews with live character and media validation.",
      "Added unified calendar scheduling and cross-channel dispatch telemetry.",
      "Launched the interactive no-signup demo workspace at /demo.",
    ],
    icon: "sparkles",
  },
];

function ReleaseIcon({ icon }: { icon: ReleaseEntry["icon"] }) {
  const cls = "h-4 w-4 text-rose-300";
  switch (icon) {
    case "shield":
      return <ShieldCheck className={cls} />;
    case "webhook":
      return <Webhook className={cls} />;
    case "bot":
      return <Bot className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

export default function ChangelogPage() {
  return (
    <MarketingPageShell ctaLabel="02 · LAUNCH">
      <MarketingHero
        eyebrow="Company · Changelog"
        title="Shipping updates from the"
        accent="broadcast desk."
        description="Every major release across the SocioConnect composer, channel adapters, remote MCP server, and workspace security layer."
        breadcrumbs={[{ label: "Company" }, { label: "Changelog" }]}
        actions={
          <>
            <StartPublishingButton label="Try the latest release" />
            <Link
              href="/docs/mcp"
              className="inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] px-6 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.26] hover:text-neutral-100"
            >
              Read MCP Docs
            </Link>
          </>
        }
      />

      <HatchedDivider label="01 · RELEASE TIMELINE" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl space-y-6">
          {RELEASES.map((release) => (
            <article
              key={release.version}
              className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f0ece6]/[0.08] pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)]">
                    <ReleaseIcon icon={release.icon} />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-neutral-100">
                        {release.version}
                      </span>
                      <span className="rounded-full border border-rose-500/25 bg-rose-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-rose-300">
                        {release.tag}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                      {release.date}
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                  <GitCommitHorizontal className="h-3.5 w-3.5" />
                  Shipped
                </span>
              </div>

              <h2 className="mt-5 font-display text-xl font-bold tracking-tight text-neutral-100 sm:text-2xl">
                {release.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{release.summary}</p>

              <ul className="mt-5 space-y-2.5 border-t border-[#f0ece6]/[0.08] pt-4">
                {release.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-300">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </MarketingPageShell>
  );
}
