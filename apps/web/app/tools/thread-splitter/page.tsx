import type { Metadata } from "next";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { ThreadSplitterTool } from "@/component/tools/thread-splitter-tool";
import { ToolsCrossLinks } from "@/component/tools/tools-cross-links";

export const metadata: Metadata = {
  title: "Free X Thread Splitter",
  description:
    "Split long-form text into clean 280-character X threads, Bluesky posts, or Threads chains automatically with sentence-aware boundaries.",
  alternates: { canonical: "/tools/thread-splitter" },
};

export default function ThreadSplitterPage() {
  return (
    <MarketingPageShell ctaLabel="03 · LAUNCH">
      <MarketingHero
        eyebrow="Free Tools · X Thread Splitter"
        title="Split long drafts into"
        accent="clean X threads."
        description="Paste an essay, changelog, or launch post and split it cleanly at paragraph and sentence boundaries — ready for X, Bluesky, or Threads."
        breadcrumbs={[{ label: "Free Tools" }, { label: "X Thread Splitter" }]}
      />

      <HatchedDivider label="01 · INTERACTIVE SPLITTER" />

      <section className="px-5 py-10 sm:px-8 lg:px-12">
        <ThreadSplitterTool />
      </section>

      <HatchedDivider label="02 · MORE TOOLS" />
      <ToolsCrossLinks currentSlug="thread-splitter" />
    </MarketingPageShell>
  );
}
