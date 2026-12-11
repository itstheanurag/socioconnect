import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { StartPublishingButton } from "@/component/marketing/start-publishing-button";
import { ALTERNATIVE_SLUGS, COMPETITORS } from "@/lib/marketing/competitors-data";

export function generateStaticParams() {
  return ALTERNATIVE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = COMPETITORS[slug];
  if (!data || !data.hasAlternativePage) return {};

  return {
    title: `Best ${data.name} Alternative`,
    description: `Looking for a ${data.name} alternative? Switch to SocioConnect for 40+ social, community, and newsletter channels plus OAuth 2.1 MCP support.`,
    alternates: { canonical: `/alternatives/${data.slug}` },
  };
}

export default async function AlternativeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = COMPETITORS[slug];
  if (!data || !data.hasAlternativePage) notFound();

  const otherAlternatives = ALTERNATIVE_SLUGS.filter((s) => s !== data.slug).map(
    (s) => COMPETITORS[s],
  );

  return (
    <MarketingPageShell ctaLabel="04 · LAUNCH">
      <MarketingHero
        eyebrow={`Alternatives · ${data.name} Alternative`}
        title={`The modern ${data.name}`}
        accent="alternative."
        description={data.tagline}
        breadcrumbs={[
          { label: "Alternatives", href: "/alternatives" },
          { label: `${data.name} Alternative` },
        ]}
        actions={
          <>
            <StartPublishingButton label={`Switch from ${data.name} free`} />
            {data.hasComparePage && (
              <Link
                href={`/compare/${data.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] px-5 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.26] hover:text-neutral-100"
              >
                See full vs {data.name} table
              </Link>
            )}
          </>
        }
        aside={
          <div className="rounded-xl border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] p-6">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
              <Sparkles className="h-3.5 w-3.5" />
              5-Minute Migration
            </div>
            <ol className="mt-4 space-y-3 text-sm text-neutral-300">
              <li className="flex gap-3">
                <span className="font-mono text-xs text-rose-300">01</span>
                <span>Connect your X, LinkedIn, Reddit, Telegram, and YouTube accounts via OAuth.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs text-rose-300">02</span>
                <span>Import or draft your next week of posts using per-channel dialects.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-xs text-rose-300">03</span>
                <span>Optionally connect Claude, ChatGPT, or Cursor via our remote MCP server.</span>
              </li>
            </ol>
          </div>
        }
      />

      <HatchedDivider label={`01 · WHY TEAMS SWITCH FROM ${data.name.toUpperCase()}`} />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-5 md:grid-cols-3">
          {data.whySwitch.map((reason) => (
            <div
              key={reason.title}
              className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-6"
            >
              <CheckCircle2 className="h-5 w-5 text-rose-300" />
              <h2 className="mt-4 font-display text-lg font-bold text-neutral-100">
                {reason.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{reason.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <HatchedDivider label="02 · SIDE-BY-SIDE SNAPSHOT" />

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
                <tr key={row.feature}>
                  <td className="px-5 py-4 font-medium text-neutral-200">{row.feature}</td>
                  <td className="px-5 py-4 text-neutral-100">{row.socioconnect}</td>
                  <td className="px-5 py-4 text-neutral-400">{row.competitor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <HatchedDivider label="03 · OTHER ALTERNATIVES" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {otherAlternatives.map((item) => (
            <Link
              key={item.slug}
              href={`/alternatives/${item.slug}`}
              className="group flex items-center justify-between rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] px-4 py-3.5 text-sm font-medium text-neutral-200 transition-colors hover:border-[#f0ece6]/[0.26]"
            >
              <span>{item.name}</span>
              <ArrowRight className="h-3.5 w-3.5 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:text-rose-300" />
            </Link>
          ))}
          <Link
            href="/alternatives"
            className="group flex items-center justify-between rounded-xl border border-rose-500/25 bg-rose-500/10 px-4 py-3.5 text-sm font-medium text-rose-200 transition-colors hover:bg-rose-500/15"
          >
            <span>All Alternatives</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </MarketingPageShell>
  );
}
