"use client";

import {
  FeaturesHeader,
  ScheduleCard,
  TimingCard,
  ThreadsCard,
  RedditCard,
  TelegramCard,
  PlatformAwareCard,
  DistributionCard,
} from "@/component/landing/features/index";

export default function Features() {
  return (
    <section id="features" className="relative w-full bg-[var(--surface-canvas)] text-neutral-200">
      {/* Padded Editorial Header */}
      <div className="px-5 pt-14 pb-10 sm:px-8 sm:pt-18 sm:pb-12 lg:px-10">
        <FeaturesHeader />
      </div>

      {/* Solid Softly-Rounded 7-Card Grid */}
      <div className="px-5 pb-12 sm:px-8 sm:pb-16 lg:px-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          <ScheduleCard />
          <TimingCard />
          <ThreadsCard />
          <RedditCard />
          <TelegramCard />
          <PlatformAwareCard />
          <DistributionCard />
        </div>
      </div>
    </section>
  );
}
