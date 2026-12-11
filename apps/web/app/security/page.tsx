import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, KeyRound, Lock, Eye, Activity, Mail } from "lucide-react";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";

export const metadata: Metadata = {
  title: "Security & Trust",
  description:
    "How SocioConnect secures OAuth tokens, AI agent MCP connections, scoped API keys, workspace boundaries, and human-in-the-loop publishing.",
  alternates: { canonical: "/security" },
};

const SECURITY_PILLARS = [
  {
    icon: Lock,
    eyebrow: "01 · APPROVAL GATE",
    title: "Human-in-the-loop publishing",
    description:
      "AI agents and external MCP clients never fire unreviewed public posts. Every broadcast moves through draft → publish intent → preview → explicit confirmation.",
  },
  {
    icon: KeyRound,
    eyebrow: "02 · OAUTH 2.1 + PKCE",
    title: "Audience-bound agent tokens",
    description:
      "Remote MCP clients authenticate with OAuth 2.1 + PKCE and rotating refresh tokens. Raw OAuth tokens are never forwarded to the REST API; the gateway exchanges them for short-lived, workspace-scoped service tokens.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "03 · LEAST PRIVILEGE",
    title: "Scoped API keys & RBAC",
    description:
      "Separate drafting scopes (posts:write) from publishing scopes (posts:publish). Workspace roles enforce strict boundaries across accounts, billing, webhooks, and team invitations.",
  },
  {
    icon: Activity,
    eyebrow: "04 · RELIABILITY",
    title: "Idempotent dispatches & rate limits",
    description:
      "Idempotency keys protect against accidental duplicate posts during retries, while per-key rate limits and audit usage events keep automated traffic observable and bounded.",
  },
  {
    icon: Eye,
    eyebrow: "05 · TRANSPARENCY",
    title: "Full auditability & revocation",
    description:
      "Every connected social account, MCP client, and API key can be inspected and revoked instantly from your dashboard without affecting other destinations.",
  },
  {
    icon: Mail,
    eyebrow: "06 · DISCLOSURE",
    title: "Responsible vulnerability reporting",
    description:
      "Found a potential issue? Report it directly to security@socioconnect.app with reproduction steps and workspace IDs — never include live access tokens or secrets.",
  },
];

export default function SecurityPage() {
  return (
    <MarketingPageShell ctaLabel="03 · LAUNCH">
      <MarketingHero
        eyebrow="Company · Security & Trust"
        title="Built for high-trust"
        accent="publishing at scale."
        description="Your brand accounts are critical infrastructure. SocioConnect isolates credentials, enforces least-privilege scopes for both humans and AI agents, and requires explicit confirmation before anything reaches a public audience."
        breadcrumbs={[{ label: "Company" }, { label: "Security & Trust" }]}
        actions={
          <>
            <a
              href="mailto:security@socioconnect.app"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-neutral-100 shadow-[0_0_24px_rgba(220,38,38,0.3)] transition-[transform,background-color] duration-150 hover:bg-red-500 active:scale-[0.97]"
            >
              Report a Security Issue
            </a>
            <Link
              href="/docs/mcp"
              className="inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] px-6 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.26] hover:text-neutral-100"
            >
              Inspect MCP Security Model
            </Link>
          </>
        }
        aside={
          <div className="rounded-xl border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] p-6">
            <div className="flex items-center justify-between border-b border-[#f0ece6]/[0.08] pb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
                Trust Controls
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Enforced
              </span>
            </div>
            <ul className="mt-4 space-y-3 font-mono text-xs text-neutral-300">
              <li className="flex items-center justify-between gap-2">
                <span className="text-neutral-500">Transport</span>
                <span>TLS 1.3 / HTTPS Only</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="text-neutral-500">Agent Auth</span>
                <span>OAuth 2.1 + PKCE</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="text-neutral-500">Publish Safety</span>
                <span>Intent + Confirmation Gate</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="text-neutral-500">Media Storage</span>
                <span>Direct-to-R2 Signed URLs</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="text-neutral-500">Security Contact</span>
                <span className="text-rose-300">security@socioconnect.app</span>
              </li>
            </ul>
          </div>
        }
      />

      <HatchedDivider label="01 · ARCHITECTURE CONTROLS" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SECURITY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-rose-300">
                    {pillar.eyebrow}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] text-neutral-300">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <h2 className="mt-4 font-display text-lg font-bold text-neutral-100">
                  {pillar.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <HatchedDivider label="02 · RELATED POLICIES" />

      <section className="px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-6">
          <div>
            <h2 className="font-display text-lg font-bold text-neutral-100">
              Looking for legal or privacy documentation?
            </h2>
            <p className="mt-1 text-sm text-neutral-400">
              Review how we handle personal data, platform tokens, and workspace agreements.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/privacy"
              className="rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-elevated)] px-5 py-2.5 text-xs font-medium text-neutral-200 transition-colors hover:border-[#f0ece6]/[0.28]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-elevated)] px-5 py-2.5 text-xs font-medium text-neutral-200 transition-colors hover:border-[#f0ece6]/[0.28]"
            >
              Terms of Service
            </Link>
            <Link
              href="/support"
              className="rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-elevated)] px-5 py-2.5 text-xs font-medium text-neutral-200 transition-colors hover:border-[#f0ece6]/[0.28]"
            >
              Support Desk
            </Link>
          </div>
        </div>
      </section>
    </MarketingPageShell>
  );
}
