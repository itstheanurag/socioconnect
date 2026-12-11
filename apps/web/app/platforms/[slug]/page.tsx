import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Wrench } from "lucide-react";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { StartPublishingButton } from "@/component/marketing/start-publishing-button";
import { PLATFORM_PAGES, PLATFORM_SLUGS } from "@/lib/marketing/platforms-data";

export function generateStaticParams() {
  return PLATFORM_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = PLATFORM_PAGES[slug];
  if (!data) return {};

  return {
    title: data.seoTitle,
    description: data.seoDescription,
    alternates: { canonical: `/platforms/${data.slug}` },
  };
}

export default async function PlatformDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = PLATFORM_PAGES[slug];
  if (!data) notFound();

  const otherPlatforms = Object.values(PLATFORM_PAGES).filter((p) => p.slug !== data.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <MarketingPageShell ctaLabel="04 · LAUNCH" jsonLd={jsonLd}>
      <MarketingHero
        eyebrow={data.eyebrow}
        title={data.headline}
        accent={data.accent}
        description={data.description}
        breadcrumbs={[{ label: "Channels" }, { label: data.shortLabel }]}
        actions={
          <>
            <StartPublishingButton label={`Start scheduling on ${data.name}`} />
            <Link
              href={data.relatedTool.href}
              className="inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] px-5 py-3 text-sm font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.26] hover:text-neutral-100"
            >
              <Wrench className="h-3.5 w-3.5 text-rose-300" />
              {data.relatedTool.label}
            </Link>
          </>
        }
        aside={
          <div className="rounded-xl border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] p-6">
            <div className="flex items-center justify-between border-b border-[#f0ece6]/[0.08] pb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
                Channel Specs
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Supported
              </span>
            </div>
            <dl className="mt-4 divide-y divide-[#f0ece6]/[0.08]">
              {data.specs.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                    {spec.label}
                  </dt>
                  <dd className="text-right text-xs font-medium text-neutral-200">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      <HatchedDivider label="01 · CAPABILITIES" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-5 md:grid-cols-2">
          {data.capabilities.map((cap) => (
            <div
              key={cap.title}
              className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-6"
            >
              <div className="flex items-center gap-2 text-rose-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <h2 className="font-display text-lg font-bold text-neutral-100">{cap.title}</h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">{cap.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <HatchedDivider label="02 · WORKFLOW" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-5 md:grid-cols-3">
          {data.workflow.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] p-6"
            >
              <div className="font-mono text-xs font-semibold text-rose-300">{item.step}</div>
              <h3 className="mt-3 font-display text-lg font-bold text-neutral-100">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <HatchedDivider label="03 · FAQ & OTHER CHANNELS" />

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-rose-300">
              Frequently Asked Questions
            </div>
            {data.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] p-5"
              >
                <h3 className="font-display text-base font-semibold text-neutral-100">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{faq.a}</p>
              </div>
            ))}
          </div>

          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400">
              Explore other channels
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {otherPlatforms.map((platform) => (
                <Link
                  key={platform.slug}
                  href={`/platforms/${platform.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] px-4 py-3.5 transition-colors hover:border-[#f0ece6]/[0.26] hover:bg-[var(--surface-elevated)]"
                >
                  <div>
                    <div className="text-sm font-semibold text-neutral-100">
                      {platform.shortLabel}
                    </div>
                    <div className="mt-0.5 text-xs text-neutral-500">{platform.name}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-neutral-500 transition-transform group-hover:translate-x-0.5 group-hover:text-rose-300" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MarketingPageShell>
  );
}
