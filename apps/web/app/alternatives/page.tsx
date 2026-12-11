import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { StartPublishingButton } from "@/component/marketing/start-publishing-button";
import { ALTERNATIVE_SLUGS, COMPARE_SLUGS, COMPETITORS } from "@/lib/marketing/competitors-data";

export const metadata: Metadata = {
  title: "Social Media Scheduler Alternatives",
  description:
    "Explore why creators, founders, and DevRel teams switch from Buffer, Hootsuite, Typefully, Hypefury, and Publer to SocioConnect.",
  alternates: { canonical: "/alternatives" },
};

export default function AlternativesIndexPage() {
  const alternatives = ALTERNATIVE_SLUGS.map((slug) => COMPETITORS[slug]);
  const comparisons = COMPARE_SLUGS.map((slug) => COMPETITORS[slug]);

  return (
    <MarketingPageShell ctaLabel="03 · LAUNCH">
      <MarketingHero
        eyebrow="Alternatives · Directory"
        title="One modern alternative to"
        accent="fragmented schedulers."
        description="Stop stitching together a thread app, a LinkedIn scheduler, a Reddit tool, and brittle Zapier bots. See how SocioConnect replaces legacy schedulers with one omnichannel, AI-ready command center."
        breadcrumbs={[{ label: "Alternatives" }]}
        actions={
          <>
            <StartPublishingButton label="Start publishing free" />
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] px-5 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.26] hover:text-neutral-100"
            >
              Try Interactive Demo
            </Link>
          </>
        }
      />

      <HatchedDivider label="01 · POPULAR ALTERNATIVES" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {alternatives.map((item) => (
            <Link
              key={item.slug}
              href={`/alternatives/${item.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-6 transition-colors hover:border-[#f0ece6]/[0.26] hover:bg-[var(--surface-elevated)]"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-rose-300">
                  {item.name} Alternative
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-neutral-100">
                  Switching from {item.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{item.tagline}</p>
              </div>

              <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-200 group-hover:text-rose-300">
                <span>Read switching guide</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <HatchedDivider label="02 · HEAD-TO-HEAD COMPARISONS" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {comparisons.map((item) => (
            <Link
              key={item.slug}
              href={`/compare/${item.slug}`}
              className="group flex items-center justify-between rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-5 py-4 transition-colors hover:border-[#f0ece6]/[0.26]"
            >
              <div>
                <div className="text-sm font-semibold text-neutral-100">
                  SocioConnect vs {item.name}
                </div>
                <div className="mt-0.5 text-xs text-neutral-500">Feature-by-feature table</div>
              </div>
              <ArrowRight className="h-4 w-4 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:text-rose-300" />
            </Link>
          ))}
        </div>
      </section>
    </MarketingPageShell>
  );
}
