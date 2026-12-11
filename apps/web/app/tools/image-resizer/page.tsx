import type { Metadata } from "next";
import { HatchedDivider } from "@/component/landing/framed-shell";
import { MarketingHero, MarketingPageShell } from "@/component/marketing/marketing-shell";
import { ImageResizerTool } from "@/component/tools/image-resizer-tool";
import { ToolsCrossLinks } from "@/component/tools/tools-cross-links";

export const metadata: Metadata = {
  title: "Free Social Image Resizer",
  description:
    "Resize and crop images for X, LinkedIn, YouTube Shorts, Instagram, and OpenGraph cards directly in your browser with zero server uploads.",
  alternates: { canonical: "/tools/image-resizer" },
};

export default function ImageResizerPage() {
  return (
    <MarketingPageShell ctaLabel="03 · LAUNCH">
      <MarketingHero
        eyebrow="Free Tools · Social Image Resizer"
        title="Resize visuals for every"
        accent="social aspect ratio."
        description="Crop or pad images to exact X, LinkedIn, Instagram, YouTube Shorts, and OpenGraph dimensions — rendered 100% locally in your browser."
        breadcrumbs={[{ label: "Free Tools" }, { label: "Social Image Resizer" }]}
      />

      <HatchedDivider label="01 · IN-BROWSER RESIZER" />

      <section className="px-5 py-10 sm:px-8 lg:px-12">
        <ImageResizerTool />
      </section>

      <HatchedDivider label="02 · MORE TOOLS" />
      <ToolsCrossLinks currentSlug="image-resizer" />
    </MarketingPageShell>
  );
}
