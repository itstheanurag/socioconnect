import type { Metadata } from "next";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { CharacterCounterTool } from "@/component/tools/character-counter-tool";
import { ToolsCrossLinks } from "@/component/tools/tools-cross-links";

export const metadata: Metadata = {
  title: "Social Media Character Counter",
  description:
    "Count characters, words, hashtags, and links in real time against X, LinkedIn, Threads, Bluesky, Reddit, Telegram, YouTube, and Instagram limits.",
  alternates: { canonical: "/tools/character-counter" },
};

export default function CharacterCounterPage() {
  return (
    <MarketingPageShell ctaLabel="03 · LAUNCH">
      <MarketingHero
        eyebrow="Free Tools · Character Counter"
        title="Check post lengths across"
        accent="every major platform."
        description="Write once and verify character limits, LinkedIn fold cutoffs, word counts, and reading time across 8 social and community channels instantly."
        breadcrumbs={[{ label: "Free Tools" }, { label: "Character Counter" }]}
      />

      <HatchedDivider label="01 · LIVE COUNTER" />

      <section className="px-5 py-10 sm:px-8 lg:px-12">
        <CharacterCounterTool />
      </section>

      <HatchedDivider label="02 · MORE TOOLS" />
      <ToolsCrossLinks currentSlug="character-counter" />
    </MarketingPageShell>
  );
}
