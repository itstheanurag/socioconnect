"use client";

import React, { useState } from "react";
import {
  Calendar,
  Layers,
  Radio,
  ArrowUpRight,
  Plus,
  Clock,
  CheckCircle2,
  TrendingUp,
  Bot,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "@/context/auth-context";
import { useDashboard } from "@/component/dashboard/context/dashboard-context";
import { PlatformIcon } from "@/component/dashboard/ui/platform-icon";
import { PlatformId } from "@/component/dashboard/types";

export function OverviewView() {
  const { user } = useAuth();
  const { posts, connectors, bots, navigateToCompose, openContextualPanel, setCurrentSection } =
    useDashboard();

  const [avatarErr, setAvatarErr] = useState(false);

  const userName = user?.firstName || "Gaurav";
  const userAvatar = user?.avatar;
  const userInitial = user?.firstName ? user.firstName[0]?.toUpperCase() : "G";

  const scheduledPosts = posts.filter((p) => p.status === "scheduled");
  const publishedPosts = posts.filter((p) => p.status === "published");
  const connectedConnectors = connectors.filter((c) => c.status === "connected");

  // Platform activity statistics — restrained monochrome tonal hierarchy
  const platformActivity: {
    platformId: PlatformId;
    name: string;
    publishedCount: number;
    activityPercent: number;
  }[] = [
    {
      platformId: "twitter",
      name: "X (Twitter)",
      publishedCount: 64,
      activityPercent: 94,
    },
    {
      platformId: "instagram",
      name: "Instagram",
      publishedCount: 48,
      activityPercent: 88,
    },
    {
      platformId: "telegram",
      name: "Telegram",
      publishedCount: 52,
      activityPercent: 82,
    },
    {
      platformId: "linkedin",
      name: "LinkedIn",
      publishedCount: 32,
      activityPercent: 72,
    },
    {
      platformId: "reddit",
      name: "Reddit",
      publishedCount: 28,
      activityPercent: 65,
    },
    {
      platformId: "threads",
      name: "Threads",
      publishedCount: 19,
      activityPercent: 44,
    },
  ];

  const todayPosts = scheduledPosts.slice(0, 2);
  const tomorrowPosts = scheduledPosts.slice(2, 4);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Editorial Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#f0ece6]/[0.08]">
        <div className="flex items-center gap-4">
          {userAvatar && !avatarErr ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={userAvatar}
              alt={userName}
              referrerPolicy="no-referrer"
              onError={() => setAvatarErr(true)}
              className="w-13 h-13 sm:w-14 sm:h-14 rounded-xl object-cover border border-[#f0ece6]/[0.14] shrink-0"
            />
          ) : (
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-xl bg-red-600 text-neutral-100 flex items-center justify-center font-display text-xl font-bold border border-red-400/25 shrink-0">
              {userInitial}
            </div>
          )}

          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-neutral-400">
                Live broadcast desk
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-neutral-100 sm:text-4xl">
              Good morning,{" "}
              <span className="font-serif italic font-normal text-neutral-300">{userName}.</span>
            </h1>
            <p className="mt-1 text-xs sm:text-sm font-light text-neutral-400">
              Here&apos;s what&apos;s queued and active across your connected social network.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigateToCompose()}
            className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-xs font-semibold text-neutral-100 transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-red-500 active:scale-[0.97] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Post</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Metric Cards — restrained monochrome instruments */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          onClick={() => setCurrentSection("calendar")}
          className="signal-card rounded-xl overflow-hidden text-left flex flex-col justify-between group cursor-pointer"
        >
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-neutral-400 group-hover:text-neutral-200 transition-colors">
                Scheduled Queue
              </span>
              <span className="w-8 h-8 rounded-lg bg-[var(--surface-elevated)] border border-[#f0ece6]/[0.08] flex items-center justify-center text-neutral-400 group-hover:text-neutral-200 transition-colors">
                <Calendar className="w-4 h-4" />
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <span className="signal-tabular font-display text-[32px] font-bold leading-none tracking-[-0.03em] text-neutral-100">
                {scheduledPosts.length}
              </span>
              <span className="rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[10px] text-neutral-300">
                Next in 2h
              </span>
            </div>
          </div>

          <div className="px-5 py-2.5 border-t border-[#f0ece6]/[0.07] bg-[var(--surface-sunken)]/55 flex items-center justify-between gap-2">
            <span className="text-[11px] text-neutral-500 truncate">Across 6 destinations</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-neutral-500 transition-[color,transform] duration-150 group-hover:text-neutral-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          onClick={() => setCurrentSection("posts")}
          className="signal-card rounded-xl overflow-hidden text-left flex flex-col justify-between group cursor-pointer"
        >
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-neutral-400 group-hover:text-neutral-200 transition-colors">
                Published Content
              </span>
              <span className="w-8 h-8 rounded-lg bg-[var(--surface-elevated)] border border-[#f0ece6]/[0.08] flex items-center justify-center text-neutral-400 group-hover:text-neutral-200 transition-colors">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <span className="signal-tabular font-display text-[32px] font-bold leading-none tracking-[-0.03em] text-neutral-100">
                {publishedPosts.length > 0 ? publishedPosts.length : 138}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[10px] text-neutral-200">
                <TrendingUp className="w-3 h-3 text-emerald-400" />
                +14%
              </span>
            </div>
          </div>

          <div className="px-5 py-2.5 border-t border-[#f0ece6]/[0.07] bg-[var(--surface-sunken)]/55 flex items-center justify-between gap-2">
            <span className="text-[11px] text-neutral-500 truncate">99.8% dispatch success</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-neutral-500 transition-[color,transform] duration-150 group-hover:text-neutral-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          onClick={() => setCurrentSection("connectors")}
          className="signal-card rounded-xl overflow-hidden text-left flex flex-col justify-between group cursor-pointer"
        >
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-neutral-400 group-hover:text-neutral-200 transition-colors">
                Connected Accounts
              </span>
              <span className="w-8 h-8 rounded-lg bg-[var(--surface-elevated)] border border-[#f0ece6]/[0.08] flex items-center justify-center text-neutral-400 group-hover:text-neutral-200 transition-colors">
                <Radio className="w-4 h-4" />
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <span className="signal-tabular font-display text-[32px] font-bold leading-none tracking-[-0.03em] text-neutral-100">
                {connectedConnectors.length}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[10px] text-neutral-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Synced
              </span>
            </div>
          </div>

          <div className="px-5 py-2.5 border-t border-[#f0ece6]/[0.07] bg-[var(--surface-sunken)]/55 flex items-center justify-between gap-2">
            <span className="text-[11px] text-neutral-500 truncate">Tokens valid &amp; active</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-neutral-500 transition-[color,transform] duration-150 group-hover:text-neutral-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
          onClick={() => setCurrentSection("bots")}
          className="signal-card rounded-xl overflow-hidden text-left flex flex-col justify-between group cursor-pointer"
        >
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-neutral-400 group-hover:text-neutral-200 transition-colors">
                Telegram Bots
              </span>
              <span className="w-8 h-8 rounded-lg bg-[var(--surface-elevated)] border border-[#f0ece6]/[0.08] flex items-center justify-center text-neutral-400 group-hover:text-neutral-200 transition-colors">
                <Bot className="w-4 h-4" />
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <span className="signal-tabular font-display text-[32px] font-bold leading-none tracking-[-0.03em] text-neutral-100">
                {bots.length}{" "}
                <span className="font-serif italic font-normal text-xl text-neutral-400">
                  active
                </span>
              </span>
              <span className="rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[10px] text-neutral-300">
                Webhooks OK
              </span>
            </div>
          </div>

          <div className="px-5 py-2.5 border-t border-[#f0ece6]/[0.07] bg-[var(--surface-sunken)]/55 flex items-center justify-between gap-2">
            <span className="text-[11px] text-neutral-500 truncate">18 queued broadcasts</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-neutral-500 transition-[color,transform] duration-150 group-hover:text-neutral-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </motion.button>
      </div>

      {/* Two-Column Core Layout: Upcoming Queue Card + Platform Activity Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column (7 cols): Upcoming Queue Card */}
        <section className="lg:col-span-7 signal-card rounded-xl overflow-hidden flex flex-col">
          {/* Card Header */}
          <div className="px-5 py-4 border-b border-[#f0ece6]/[0.08] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-elevated)] border border-[#f0ece6]/[0.08] text-neutral-300">
                <Clock className="w-3.5 h-3.5" />
              </span>
              <h2 className="font-display text-sm font-semibold tracking-tight text-neutral-100">
                Upcoming Queue
              </h2>
              <span className="rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[10px] text-neutral-400 signal-tabular">
                {scheduledPosts.length} scheduled
              </span>
            </div>

            <button
              type="button"
              onClick={() => setCurrentSection("calendar")}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-neutral-400 transition-colors hover:bg-[var(--surface-elevated)] hover:text-neutral-100 cursor-pointer"
            >
              <span>Full Calendar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Today Group */}
          <div className="flex-1 flex flex-col">
            <div className="px-5 py-2 bg-[var(--surface-sunken)]/70 border-b border-[#f0ece6]/[0.06] flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-300 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-neutral-200" />
                Today
              </span>
              <span className="font-mono text-[10px] text-neutral-500 signal-tabular">
                {todayPosts.length} {todayPosts.length === 1 ? "post" : "posts"}
              </span>
            </div>

            <div className="divide-y divide-[#f0ece6]/[0.07]">
              {todayPosts.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => openContextualPanel("post_preview", post)}
                  className="group w-full text-left px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors duration-150 hover:bg-[var(--surface-elevated)]/55 cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="signal-tabular shrink-0 mt-0.5 rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-1 font-mono text-[11px] font-medium text-neutral-200">
                      {post.scheduledFor
                        ? new Date(post.scheduledFor).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "10:30"}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <h4 className="truncate text-[13px] font-semibold text-neutral-100 group-hover:text-white transition-colors">
                        {post.title}
                      </h4>
                      <p className="text-xs text-neutral-400 line-clamp-1">{post.baseContent}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 pl-14 sm:pl-0">
                    <div className="flex items-center gap-1">
                      {post.targetPlatforms.map((p) => (
                        <div
                          key={p}
                          className="p-1.5 rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] text-neutral-400 group-hover:text-neutral-200 transition-colors"
                          title={p}
                        >
                          <PlatformIcon platformId={p} className="w-3 h-3" />
                        </div>
                      ))}
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500 transition-[color,transform] duration-150 group-hover:text-neutral-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>
              ))}
            </div>

            {/* Tomorrow Group */}
            <div className="px-5 py-2 bg-[var(--surface-sunken)]/70 border-y border-[#f0ece6]/[0.06] flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-neutral-600" />
                Tomorrow
              </span>
              <span className="font-mono text-[10px] text-neutral-500 signal-tabular">
                {tomorrowPosts.length} {tomorrowPosts.length === 1 ? "post" : "posts"}
              </span>
            </div>

            <div className="divide-y divide-[#f0ece6]/[0.07]">
              {tomorrowPosts.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => openContextualPanel("post_preview", post)}
                  className="group w-full text-left px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors duration-150 hover:bg-[var(--surface-elevated)]/55 cursor-pointer"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="signal-tabular shrink-0 mt-0.5 rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-1 font-mono text-[11px] font-medium text-neutral-400">
                      {post.scheduledFor
                        ? new Date(post.scheduledFor).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "09:00"}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <h4 className="truncate text-[13px] font-semibold text-neutral-100 group-hover:text-white transition-colors">
                        {post.title}
                      </h4>
                      <p className="text-xs text-neutral-400 line-clamp-1">{post.baseContent}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 pl-14 sm:pl-0">
                    <div className="flex items-center gap-1">
                      {post.targetPlatforms.map((p) => (
                        <div
                          key={p}
                          className="p-1.5 rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] text-neutral-400 group-hover:text-neutral-200 transition-colors"
                          title={p}
                        >
                          <PlatformIcon platformId={p} className="w-3 h-3" />
                        </div>
                      ))}
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500 transition-[color,transform] duration-150 group-hover:text-neutral-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Right Column (5 cols): Platform Activity Card */}
        <section className="lg:col-span-5 signal-card rounded-xl overflow-hidden flex flex-col justify-between">
          <div>
            {/* Card Header */}
            <div className="px-5 py-4 border-b border-[#f0ece6]/[0.08] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-elevated)] border border-[#f0ece6]/[0.08] text-neutral-300">
                  <Layers className="w-3.5 h-3.5" />
                </span>
                <h2 className="font-display text-sm font-semibold tracking-tight text-neutral-100">
                  Platform Activity
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCurrentSection("connectors")}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-neutral-400 transition-colors hover:bg-[var(--surface-elevated)] hover:text-neutral-100 cursor-pointer"
              >
                <span>Manage ({connectors.length})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Platform Rows — unified monochrome tonal bars */}
            <div className="px-5 py-4 space-y-4">
              {platformActivity.map((plat, index) => (
                <div key={plat.platformId} className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] text-neutral-300">
                        <PlatformIcon platformId={plat.platformId} className="w-3.5 h-3.5" />
                      </span>
                      <span className="truncate font-medium text-neutral-200">{plat.name}</span>
                    </div>
                    <div className="shrink-0 flex items-baseline gap-2 font-mono text-[11px] signal-tabular">
                      <span className="text-neutral-500">{plat.publishedCount} posts</span>
                      <span className="w-8 text-right font-medium text-neutral-200">
                        {plat.activityPercent}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full h-1 rounded-full bg-[#f0ece6]/[0.07] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        index === 0 ? "bg-[#ede9e3]/85" : "bg-[#ede9e3]/40"
                      }`}
                      style={{ width: `${plat.activityPercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Docked Automation Footer Strip */}
          <div className="px-5 py-3.5 border-t border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)]/55 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[var(--surface-card)] border border-[#f0ece6]/[0.09] flex items-center justify-center text-neutral-300 shrink-0">
                <Zap className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-neutral-100">3 Rules Active</div>
                <div className="truncate text-[11px] text-neutral-500">
                  Cross-posting to Reddit &amp; Telegram
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setCurrentSection("automations")}
              className="shrink-0 rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-medium text-neutral-200 transition-[border-color,background-color,color,transform] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.24] hover:bg-[var(--surface-elevated)] hover:text-neutral-100 active:scale-[0.97] cursor-pointer"
            >
              Configure
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
