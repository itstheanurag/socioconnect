import type { Metadata } from "next";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { BestTimeTool } from "@/component/tools/best-time-tool";
import { ToolsCrossLinks } from "@/component/tools/tools-cross-links";

export const metadata: Metadata = {
  title: "Best Time to Post Calculator",
  description:
    "Find the highest-engagement posting windows for X, LinkedIn, Reddit, YouTube Shorts, Telegram, and Instagram converted to your local timezone.",
  alternates: { canonical: "/tools/best-time-to-post" },
};

export default function BestTimeToPostPage() {
  return (
    <MarketingPageShell ctaLabel="03 · LAUNCH">
      <MarketingHero
        eyebrow="Free Tools · Best Time to Post"
        title="Find peak posting windows"
        accent="in your timezone."
        description="Pick your channel and local timezone to get high-velocity engagement windows and recommended publishing cadence."
        breadcrumbs={[{ label: "Free Tools" }, { label: "Best Time to Post" }]}
      />

      <HatchedDivider label="01 · TIMEZONE CALCULATOR" />

      <section className="px-5 py-10 sm:px-8 lg:px-12">
        <BestTimeTool />
      </section>

      <HatchedDivider label="02 · MORE TOOLS" />
      <ToolsCrossLinks currentSlug="best-time-to-post" />
    </MarketingPageShell>
  );
}
