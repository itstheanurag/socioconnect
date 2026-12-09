"use client";

import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { ArrowRight, LockKeyhole, Radio } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { LinkedInIcon, RedditIcon, SubstackIcon, XIcon } from "@/component/icons/social-icons";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.44, ease: [0.23, 1, 0.32, 1] },
  },
};

const channels = [
  {
    name: "X",
    handle: "@socioconnect",
    note: "Thread, 6 posts",
    status: "Ready",
    icon: XIcon,
    tone: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
  },
  {
    name: "LinkedIn",
    handle: "/company/socioconnect",
    note: "Long-form",
    status: "Ready",
    icon: LinkedInIcon,
    tone: "border-sky-500/25 bg-sky-500/10 text-sky-300",
  },
  {
    name: "Reddit",
    handle: "r/SideProject",
    note: "Community post",
    status: "Queued",
    icon: RedditIcon,
    tone: "border-amber-500/25 bg-amber-500/10 text-amber-300",
  },
  {
    name: "Substack",
    handle: "The Launch Letter",
    note: "Newsletter",
    status: "Scheduled",
    icon: SubstackIcon,
    tone: "border-rose-500/25 bg-rose-500/10 text-rose-300",
  },
];

export default function Cta() {
  const { openAuthModal } = useAuth();

  return (
    <section className="relative w-full bg-[var(--surface-canvas)] text-neutral-200">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeInUp}
        className="relative overflow-hidden bg-[var(--surface-card)]"
      >
        <div className="relative grid lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-between p-8 sm:p-12 lg:p-14">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-rose-300">
                <span className="relative flex h-2 w-2">
                  <span className="signal-live-dot absolute inline-flex h-full w-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 bg-emerald-400" />
                </span>
                Transmission desk
              </div>

              <h2 className="mt-6 max-w-xl font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-neutral-100 sm:text-5xl lg:text-[3.3rem]">
                You already have something to say.{" "}
                <span className="font-serif font-normal italic text-rose-300">
                  Make sure it gets heard.
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
                One draft becomes every channel, in its own voice. You choose the moment it goes
                live.
              </p>
            </div>

            <div className="mt-8">
              <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={openAuthModal}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-red-600 px-7 py-3.5 text-sm font-semibold text-neutral-100 shadow-[0_0_25px_rgba(220,38,38,0.35)] transition-[transform,background-color,box-shadow] duration-150 ease-[var(--ease-out)] hover:bg-red-500 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)] cursor-pointer"
                >
                  Start publishing
                  <ArrowRight className="h-4 w-4" />
                </button>

                <Link
                  href="/demo"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#f0ece6]/[0.12] bg-[var(--surface-elevated)] px-6 py-3.5 text-sm font-medium text-neutral-300 transition-[transform,background-color,border-color,color] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.22] hover:text-neutral-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-canvas)]"
                >
                  See how it works
                </Link>
              </div>

              <p className="mt-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-500">
                <LockKeyhole className="h-3 w-3" />
                Human approval required before anything publishes
              </p>
            </div>
          </div>

          <div className="relative dash-frame border-t p-6 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                <Radio className="h-3.5 w-3.5 text-rose-300" />
                Routing preview
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-600">
                Run 0042
              </span>
            </div>

            <div className="relative mt-4 rounded-xl border border-[#f0ece6]/[0.16] bg-[var(--surface-sunken)] p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4 border-b border-[#f0ece6]/[0.1] pb-4">
                <div className="min-w-0">
                  <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-600">
                    Master draft
                  </div>
                  <p className="mt-1.5 truncate text-sm font-medium text-neutral-100">
                    Launch day is here.
                  </p>
                  <p className="mt-1 truncate text-[11px] text-neutral-500">
                    One idea. Four different rooms.
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-300">
                  Armed
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {channels.map((channel, index) => {
                  const Icon = channel.icon;
                  return (
                    <motion.div
                      key={channel.name}
                      initial={{ opacity: 0, x: 8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.1 + index * 0.05, ease: [0.23, 1, 0.32, 1] }}
                      className="flex items-center gap-3 rounded-lg border border-[#f0ece6]/[0.11] bg-[var(--surface-card)] px-3 py-2.5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] text-neutral-300">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-medium text-neutral-200">
                            {channel.name}
                          </span>
                          <span
                            className={`shrink-0 rounded-full border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] ${channel.tone}`}
                          >
                            {channel.status}
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-center justify-between gap-2">
                          <span className="truncate font-mono text-[10px] text-neutral-500">
                            {channel.handle}
                          </span>
                          <span className="shrink-0 font-mono text-[9px] text-neutral-600">
                            {channel.note}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#f0ece6]/[0.1] pt-3 font-mono text-[9px] uppercase tracking-[0.12em]">
                <span className="text-neutral-500">4 channels armed</span>
                <span className="flex items-center gap-1.5 text-emerald-300">
                  <span className="h-1.5 w-1.5 bg-emerald-400" />
                  Approval gate on
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
