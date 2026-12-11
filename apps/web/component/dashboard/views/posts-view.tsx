"use client";

import { useState } from "react";
import { FileText, Film, Image as ImageIcon, Plus, Search, ChevronRight, Eye, X } from "lucide-react";
import { useDashboard } from "@/component/dashboard/context/dashboard-context";
import { PlatformIcon, getPlatformDisplayName } from "@/component/dashboard/ui/platform-icon";
import { CustomSelect, CustomSelectOption } from "@/component/dashboard/ui/custom-select";
import { PlatformId, PostItem } from "@/component/dashboard/types";

type ViewTabId = "all" | "draft" | "scheduled" | "published" | "failed";

function PostThumbnail({ post }: { post: PostItem }) {
  const [imgError, setImgError] = useState(false);
  const firstMedia = post.media[0];
  const extraCount = post.media.length - 1;

  if (!firstMedia) {
    return (
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#f0ece6]/[0.07] bg-[var(--surface-sunken)]/70 text-neutral-600">
        <FileText className="h-4 w-4" />
      </div>
    );
  }

  return (
    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)]">
      {firstMedia.type === "video" ? (
        <>
          <video
            src={firstMedia.url}
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/35 text-neutral-100">
            <Film className="h-3.5 w-3.5" />
          </span>
        </>
      ) : !imgError ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={firstMedia.url}
          alt={post.title}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-neutral-500">
          <ImageIcon className="h-4 w-4" />
        </div>
      )}

      {extraCount > 0 && (
        <span className="absolute bottom-0.5 right-0.5 rounded bg-[#121110]/85 px-1 font-mono text-[8px] font-medium leading-tight text-neutral-200 signal-tabular">
          +{extraCount}
        </span>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: PostItem["status"] }) {
  const dotClass =
    status === "published"
      ? "bg-emerald-400"
      : status === "scheduled"
        ? "bg-[#ede9e3]"
        : status === "failed"
          ? "bg-red-400"
          : "bg-neutral-500";

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-neutral-300">
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
      {status}
    </span>
  );
}

function formatSchedule(iso?: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function PostsView() {
  const { posts, openContextualPanel, navigateToCompose } = useDashboard();
  const [activeTab, setActiveTab] = useState<ViewTabId>("all");
  const [platformFilter, setPlatformFilter] = useState<PlatformId | "all">("all");
  const [searchFilter, setSearchFilter] = useState("");

  const platformOptions: CustomSelectOption[] = [
    { value: "all", label: "All Networks" },
    {
      value: "instagram",
      label: "Instagram",
      icon: <PlatformIcon platformId="instagram" className="w-3.5 h-3.5" />,
    },
    {
      value: "twitter",
      label: "X (Twitter)",
      icon: <PlatformIcon platformId="twitter" className="w-3.5 h-3.5" />,
    },
    {
      value: "linkedin",
      label: "LinkedIn",
      icon: <PlatformIcon platformId="linkedin" className="w-3.5 h-3.5" />,
    },
    {
      value: "reddit",
      label: "Reddit",
      icon: <PlatformIcon platformId="reddit" className="w-3.5 h-3.5" />,
    },
    {
      value: "telegram",
      label: "Telegram",
      icon: <PlatformIcon platformId="telegram" className="w-3.5 h-3.5" />,
    },
    {
      value: "threads",
      label: "Threads",
      icon: <PlatformIcon platformId="threads" className="w-3.5 h-3.5" />,
    },
  ];

  const filteredPosts = posts.filter((p) => {
    if (activeTab !== "all" && p.status !== activeTab) return false;
    if (platformFilter !== "all" && !p.targetPlatforms.includes(platformFilter)) return false;
    if (
      searchFilter &&
      !p.title.toLowerCase().includes(searchFilter.toLowerCase()) &&
      !p.baseContent.toLowerCase().includes(searchFilter.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const hasActiveFilters =
    activeTab !== "all" || platformFilter !== "all" || searchFilter.trim().length > 0;

  const resetFilters = () => {
    setActiveTab("all");
    setPlatformFilter("all");
    setSearchFilter("");
  };

  const statusCounts: Record<ViewTabId, number> = {
    all: posts.length,
    draft: posts.filter((p) => p.status === "draft").length,
    scheduled: posts.filter((p) => p.status === "scheduled").length,
    published: posts.filter((p) => p.status === "published").length,
    failed: posts.filter((p) => p.status === "failed").length,
  };

  const tabs: { id: ViewTabId; label: string }[] = [
    { id: "all", label: "All" },
    { id: "draft", label: "Drafts" },
    { id: "scheduled", label: "Scheduled" },
    { id: "published", label: "Published" },
    { id: "failed", label: "Failed" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#f0ece6]/[0.08]">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-neutral-100">
            Broadcasts &amp; Posts
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Omnichannel delivery log, scheduled dispatches, and native channel previews.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigateToCompose()}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-red-600 px-4 text-xs font-semibold text-neutral-100 transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-red-500 active:scale-[0.97] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Post</span>
        </button>
      </div>

      {/* Unified Table Container */}
      <div className="signal-card rounded-xl overflow-hidden">
        {/* Integrated Toolbar */}
        <div className="px-4 py-3 border-b border-[#f0ece6]/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Status Filter Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors shrink-0 cursor-pointer ${
                    isActive
                      ? "border border-[#f0ece6]/[0.14] bg-[var(--surface-elevated)] text-neutral-100"
                      : "border border-transparent text-neutral-400 hover:bg-[var(--surface-elevated)]/50 hover:text-neutral-200"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[10px] text-neutral-500 signal-tabular">
                    {statusCounts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Network Filter */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-60">
              <Search className="pointer-events-none w-3.5 h-3.5 text-neutral-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Filter posts..."
                className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-[var(--surface-sunken)] border border-[#f0ece6]/[0.1] text-xs text-neutral-100 placeholder:text-neutral-500 focus:border-[#f0ece6]/[0.28] focus:outline-none"
              />
              {searchFilter && (
                <button
                  type="button"
                  onClick={() => setSearchFilter("")}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-200 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <CustomSelect
              value={platformFilter}
              onChange={(val) => setPlatformFilter(val as PlatformId | "all")}
              options={platformOptions}
              className="w-40 shrink-0"
              buttonClassName="py-1.5 text-xs"
            />
          </div>
        </div>

        {/* Data Table */}
        {filteredPosts.length === 0 ? (
          <div className="p-12 text-center space-y-2.5">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] text-neutral-500">
              <FileText className="w-4 h-4" />
            </div>
            <div className="text-sm font-semibold text-neutral-200">
              No posts match this filter
            </div>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto">
              Create a new post in the composer or clear your current filters.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] px-3 py-1.5 text-xs font-medium text-neutral-200 hover:bg-[var(--surface-elevated)] transition-colors cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#f0ece6]/[0.07] bg-[var(--surface-sunken)]/70 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500">
                  <th className="py-2.5 pl-5 pr-4">Post</th>
                  <th className="py-2.5 px-4 w-[130px]">Status</th>
                  <th className="py-2.5 px-4 w-[180px]">Channels</th>
                  <th className="py-2.5 px-4 w-[150px]">Schedule</th>
                  <th className="py-2.5 pl-4 pr-5 w-[170px] text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0ece6]/[0.06]">
                {filteredPosts.map((post) => {
                  const visiblePlatforms = post.targetPlatforms.slice(0, 4);
                  const overflowCount = post.targetPlatforms.length - visiblePlatforms.length;

                  return (
                    <tr
                      key={post.id}
                      onClick={() => openContextualPanel("post_details", post)}
                      className="group transition-colors hover:bg-[var(--surface-elevated)]/55 cursor-pointer"
                    >
                      {/* Post Thumbnail, Title & Excerpt */}
                      <td className="py-3 pl-5 pr-4 max-w-[460px]">
                        <div className="flex items-center gap-3 min-w-0">
                          <PostThumbnail post={post} />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-[13px] font-semibold text-neutral-100 group-hover:text-white">
                              {post.title}
                            </div>
                            <div className="mt-0.5 truncate text-xs text-neutral-400">
                              {post.baseContent}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <StatusBadge status={post.status} />
                      </td>

                      {/* Channels */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                          {visiblePlatforms.map((pid) => (
                            <span
                              key={pid}
                              title={getPlatformDisplayName(pid)}
                              className="flex h-6 w-6 items-center justify-center rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] text-neutral-400 group-hover:text-neutral-200 transition-colors"
                            >
                              <PlatformIcon platformId={pid} className="w-3 h-3" />
                            </span>
                          ))}
                          {overflowCount > 0 && (
                            <span className="flex h-6 items-center justify-center rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-1.5 font-mono text-[10px] text-neutral-400 signal-tabular">
                              +{overflowCount}
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Schedule */}
                      <td className="py-3.5 px-4 whitespace-nowrap font-mono text-[11px] text-neutral-400 signal-tabular">
                        {formatSchedule(post.scheduledFor)}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 pl-4 pr-5 whitespace-nowrap text-right">
                        <div
                          className="inline-flex items-center gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => openContextualPanel("post_preview", post)}
                            className="inline-flex items-center gap-1 rounded-md border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] px-2.5 py-1 text-[11px] font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.22] hover:text-neutral-100 cursor-pointer"
                          >
                            <Eye className="w-3 h-3 text-neutral-400" />
                            Preview
                          </button>

                          <button
                            type="button"
                            onClick={() => openContextualPanel("post_details", post)}
                            className="inline-flex items-center gap-0.5 rounded-md border border-[#f0ece6]/[0.1] bg-[var(--surface-elevated)] px-2.5 py-1 text-[11px] font-medium text-neutral-200 transition-colors hover:border-[#f0ece6]/[0.24] hover:text-neutral-100 cursor-pointer"
                          >
                            Inspect
                            <ChevronRight className="w-3 h-3 text-neutral-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Table Footer */}
        <div className="px-5 py-2.5 border-t border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)]/50 flex items-center justify-between text-[11px] font-mono text-neutral-500">
          <span className="signal-tabular">
            Showing {filteredPosts.length} of {posts.length}{" "}
            {posts.length === 1 ? "post" : "posts"}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-neutral-400 hover:text-neutral-100 transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
