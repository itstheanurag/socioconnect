import type { Metadata } from "next";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { SubredditCheckerTool } from "@/component/tools/subreddit-checker-tool";
import { ToolsCrossLinks } from "@/component/tools/tools-cross-links";

export const metadata: Metadata = {
  title: "Free Subreddit Fit Checker",
  description:
    "Lint your Reddit post draft for self-promo triggers, link density, and title tone while discovering matching subreddits and their community rules.",
  alternates: { canonical: "/tools/subreddit-checker" },
};

export default function SubredditCheckerPage() {
  return (
    <MarketingPageShell ctaLabel="03 · LAUNCH">
      <MarketingHero
        eyebrow="Free Tools · Subreddit Fit Checker"
        title="Check your Reddit draft"
        accent="before AutoMod does."
        description="Catch promotional phrasing, link density traps, and formatting issues before you submit — and see which communities best match your topic."
        breadcrumbs={[{ label: "Free Tools" }, { label: "Subreddit Fit Checker" }]}
      />

      <HatchedDivider label="01 · DRAFT ANALYZER" />

      <section className="px-5 py-10 sm:px-8 lg:px-12">
        <SubredditCheckerTool />
      </section>

      <HatchedDivider label="02 · MORE TOOLS" />
      <ToolsCrossLinks currentSlug="subreddit-checker" />
    </MarketingPageShell>
  );
}
