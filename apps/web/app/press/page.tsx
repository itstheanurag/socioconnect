import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Share2, Palette, Type, FileText, CheckCircle2 } from "lucide-react";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";

export const metadata: Metadata = {
  title: "Press & Brand Kit",
  description:
    "Official SocioConnect brand assets, color tokens, typography specifications, boilerplate copy, and press contact details.",
  alternates: { canonical: "/press" },
};

const BRAND_COLORS = [
  { name: "Obsidian Canvas", hex: "#171615", token: "--surface-canvas", text: "text-neutral-100" },
  { name: "Charcoal Card", hex: "#1D1C1A", token: "--surface-card", text: "text-neutral-100" },
  { name: "Signal Red", hex: "#DC2626", token: "bg-red-600", text: "text-neutral-100" },
  { name: "Editorial Rose", hex: "#FDA4AF", token: "text-rose-300", text: "text-neutral-950" },
  { name: "Warm Alabaster", hex: "#EDE9E3", token: "--foreground", text: "text-neutral-950" },
];

const QUICK_FACTS = [
  { label: "Product", value: "SocioConnect" },
  { label: "Category", value: "Omnichannel Social & Community Publishing" },
  { label: "Supported Channels", value: "40+ social, community, video & newsletter destinations" },
  { label: "Agent Protocol", value: "Remote MCP Server with OAuth 2.1 + PKCE" },
  { label: "Safety Model", value: "Human-in-the-loop Publish Intent Confirmation" },
  { label: "Press Inquiries", value: "press@socioconnect.app" },
];

export default function PressPage() {
  return (
    <MarketingPageShell ctaLabel="04 · LAUNCH">
      <MarketingHero
        eyebrow="Company · Press & Brand Kit"
        title="Brand assets and"
        accent="press resources."
        description="Everything journalists, partners, and creators need to write about or feature SocioConnect accurately — including logo lockups, color tokens, typography, and approved boilerplate."
        breadcrumbs={[{ label: "Company" }, { label: "Press & Brand Kit" }]}
        actions={
          <>
            <a
              href="mailto:press@socioconnect.app?subject=SocioConnect%20Press%20Inquiry"
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-neutral-100 shadow-[0_0_24px_rgba(220,38,38,0.3)] transition-[transform,background-color] duration-150 hover:bg-red-500 active:scale-[0.97]"
            >
              <Mail className="h-4 w-4" />
              Contact Press Desk
            </a>
            <Link
              href="/security"
              className="inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] px-6 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.26] hover:text-neutral-100"
            >
              Security & Trust
            </Link>
          </>
        }
        aside={
          <div className="rounded-xl border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] p-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
              Fact sheet
            </div>
            <dl className="mt-4 divide-y divide-[#f0ece6]/[0.08]">
              {QUICK_FACTS.map((item) => (
                <div key={item.label} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                    {item.label}
                  </dt>
                  <dd className="text-xs text-neutral-200 sm:text-right">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      <HatchedDivider label="01 · WORDMARK & LOCKUPS" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#f0ece6]/[0.14] bg-[var(--surface-sunken)] p-8">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
              Primary · Dark Surface
            </div>
            <div className="mt-8 flex items-center justify-center rounded-lg border border-[#f0ece6]/[0.08] bg-[#171615] py-12">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600 shadow-lg shadow-red-600/30">
                  <Share2 className="h-5 w-5 text-neutral-100" />
                </span>
                <span className="font-display text-2xl font-bold tracking-tight text-neutral-100">
                  Socio
                  <span className="ml-0.5 font-serif text-3xl font-normal italic text-rose-400">
                    Connect
                  </span>
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-neutral-400">
              Preferred lockup for editorial features, partner directories, and dark-mode interfaces.
            </p>
          </div>

          <div className="rounded-xl border border-[#f0ece6]/[0.14] bg-[var(--surface-sunken)] p-8">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
              Inverted · Light Surface
            </div>
            <div className="mt-8 flex items-center justify-center rounded-lg border border-neutral-300 bg-[#f6f4f0] py-12">
              <div className="inline-flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600">
                  <Share2 className="h-5 w-5 text-white" />
                </span>
                <span className="font-display text-2xl font-bold tracking-tight text-neutral-900">
                  Socio
                  <span className="ml-0.5 font-serif text-3xl font-normal italic text-red-600">
                    Connect
                  </span>
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-neutral-400">
              Use on light backgrounds with at least 1x icon width of clear space around the lockup.
            </p>
          </div>
        </div>
      </section>

      <HatchedDivider label="02 · COLOR & TYPOGRAPHY" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
              <Palette className="h-3.5 w-3.5" />
              Color Palette
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {BRAND_COLORS.map((color) => (
                <div
                  key={color.name}
                  className="overflow-hidden rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)]"
                >
                  <div
                    className={`flex h-20 items-end p-3 font-mono text-xs font-semibold ${color.text}`}
                    style={{ backgroundColor: color.hex }}
                  >
                    {color.hex}
                  </div>
                  <div className="p-3">
                    <div className="text-xs font-semibold text-neutral-100">{color.name}</div>
                    <div className="mt-0.5 font-mono text-[10px] text-neutral-500">
                      {color.token}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
              <Type className="h-3.5 w-3.5" />
              Typography System
            </div>
            <div className="mt-5 space-y-4">
              <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  Display · Space Grotesk
                </div>
                <div className="mt-2 font-display text-2xl font-bold tracking-tight text-neutral-100">
                  One Post. Every Room.
                </div>
              </div>
              <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  Editorial Accent · Instrument Serif Italic
                </div>
                <div className="mt-2 font-serif text-3xl italic text-rose-300">
                  Adapted in its own voice.
                </div>
              </div>
              <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
                  Body · Plus Jakarta Sans
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  Clean, legible geometric sans-serif used for product UI, documentation, and
                  long-form editorial paragraphs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HatchedDivider label="03 · BOILERPLATE & USAGE" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-6">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
              <FileText className="h-3.5 w-3.5" />
              Short Boilerplate
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-300">
              SocioConnect is an omnichannel publishing and content orchestration platform that lets
              creators, developer relations teams, and AI agents draft once and publish native
              variants across 40+ social, community, video, and newsletter channels — with
              human-in-the-loop approval before anything goes live.
            </p>
          </div>

          <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-6">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Editorial Guidelines
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-400">
              <li>Write “SocioConnect” as one word with capital S and capital C.</li>
              <li>Do not stretch, rotate, or recolor the red share-node mark.</li>
              <li>
                High-resolution PNG and SVG assets are available on request from{" "}
                <a href="mailto:press@socioconnect.app" className="text-rose-300 hover:text-rose-200">
                  press@socioconnect.app
                </a>
                .
              </li>
            </ul>
          </div>
        </div>
      </section>
    </MarketingPageShell>
  );
}
