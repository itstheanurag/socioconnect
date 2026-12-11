import type { Metadata } from "next";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { UtmBuilderTool } from "@/component/tools/utm-builder-tool";
import { ToolsCrossLinks } from "@/component/tools/tools-cross-links";

export const metadata: Metadata = {
  title: "Free UTM Link Builder",
  description:
    "Generate clean, lowercase-normalized UTM campaign URLs for X, LinkedIn, Reddit, Telegram, YouTube, and newsletters in seconds.",
  alternates: { canonical: "/tools/utm-builder" },
};

export default function UtmBuilderPage() {
  return (
    <MarketingPageShell ctaLabel="03 · LAUNCH">
      <MarketingHero
        eyebrow="Free Tools · UTM Link Builder"
        title="Build clean campaign URLs"
        accent="without messy typos."
        description="Tag links for X, LinkedIn, Reddit, Telegram, YouTube, and newsletters with automatic lowercase underscore normalization."
        breadcrumbs={[{ label: "Free Tools" }, { label: "UTM Link Builder" }]}
      />

      <HatchedDivider label="01 · URL GENERATOR" />

      <section className="px-5 py-10 sm:px-8 lg:px-12">
        <UtmBuilderTool />
      </section>

      <HatchedDivider label="02 · MORE TOOLS" />
      <ToolsCrossLinks currentSlug="utm-builder" />
    </MarketingPageShell>
  );
}
