"use client";

import { SectionHeader } from "@/component/landing/section-header";

export default function FeaturesHeader() {
  return (
    <SectionHeader
      eyebrow="Distribution & Timing"
      title={
        <>
          What you say <span className="font-serif italic font-normal text-rose-300">matters.</span>
          <br />
          <span className="font-serif italic font-normal text-rose-300">
            When you say it matters even more.
          </span>
        </>
      }
      description="Draft once in your voice. SocioConnect adapts format, timing, and community fit automatically."
    />
  );
}
