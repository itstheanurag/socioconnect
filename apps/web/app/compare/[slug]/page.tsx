import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Scale } from "lucide-react";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { StartPublishingButton } from "@/component/marketing/start-publishing-button";
import { COMPARE_SLUGS, COMPETITORS } from "@/lib/marketing/competitors-data";

export function generateStaticParams() {
  return COMPARE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = COMPETITORS[slug];
  if (!data || !data.hasComparePage) return {};

  return {
    title: `SocioConnect vs ${data.name}`,
    description: `Compare SocioConnect vs ${data.name} across channel coverage, AI MCP workflows, community publishing, and team ergonomics.`,
    alternates: { canonical: `/compare/${data.slug}` },
  };
}

export default async function CompareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = COMPETITORS[slug];
  if (!data || !data.hasComparePage) notFound();

  const otherComparisons = COMPARE_SLUGS.filter((s) => s !== data.slug).map(
    (s) => COMPETITORS[s],
  );

  return (
    <MarketingPageShell ctaLabel="04 · LAUNCH">
      <MarketingHero
        eyebrow={`Compare · SocioConnect vs ${data.name}`}
        title={`SocioConnect vs ${data.name}:`}
        accent="honest breakdown."
        description={data.summary}
        breadcrumbs={[{ label: "Compare" }, { label: `vs ${data.name}` }]}
        actions={
          <>
            <StartPublishingButton label="Try SocioConnect free" />
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] px-5 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.26] hover:text-neutral-100"
            >
              Explore Interactive Demo
            </Link>
          </>
        }
        aside={
          <div className="rounded-xl border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] p-6">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
              <Scale className="h-3.5 w-3.5" />
              At a glance
            </div>
            <p className="mt-3 text-sm font-medium text-neutral-100">{data.tagline}</p>
            <div className="mt-4 border-t border-[#f0ece6]/[0.08] pt-4 text-xs text-neutral-400">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500">
                {data.name} is best known for:
              </span>
              <p className="mt-1.5 leading-relaxed">{data.bestKnownFor}</p>
            </div>
          </div>
        }
      />

      <HatchedDivider label="01 · FEATURE COMPARISON" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="overflow-x-auto rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)]">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] font-mono text-[10px] uppercase tracking-[0.16em]">
                <th className="px-5 py-4 text-neutral-400">Capability</th>
                <th className="px-5 py-4 text-rose-300">SocioConnect</th>
                <th className="px-5 py-4 text-neutral-400">{data.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0ece6]/[0.08]">
              {data.comparisonRows.map((row) => (
                <tr key={row.feature} className="transition-colors hover:bg-[var(--surface-elevated)]/40">
                  <td className="px-5 py-4 font-medium text-neutral-200">{row.feature}</td>
                  <td className="px-5 py-4 text-neutral-100">{row.socioconnect}</td>
                  <td className="px-5 py-4 text-neutral-400">{row.competitor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <HatchedDivider label="02 · WHICH ONE FITS YOUR TEAM" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-rose-500/25 bg-[var(--surface-card)] p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
              Choose SocioConnect if
            </div>
            <ul className="mt-4 space-y-3">
              {data.chooseSocioConnectWhen.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
              Choose {data.name} if
            </div>
            <ul className="mt-4 space-y-3">
              {data.chooseCompetitorWhen.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-400">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HatchedDivider label="03 · MORE COMPARISONS" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {otherComparisons.map((item) => (
            <Link
              key={item.slug}
              href={`/compare/${item.slug}`}
              className="group flex items-center justify-between rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] px-4 py-3.5 text-sm font-medium text-neutral-200 transition-colors hover:border-[#f0ece6]/[0.26] hover:text-neutral-100"
            >
              <span>vs {item.name}</span>
              <ArrowRight className="h-3.5 w-3.5 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:text-rose-300" />
            </Link>
          ))}
        </div>
      </section>
    </MarketingPageShell>
  );
}
