"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Share2,
  Bell,
  ChevronDown,
  LogOut,
  Sparkles,
  ExternalLink,
  PenTool,
  PanelLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "@/context/auth-context";
import { useDashboard } from "@/component/dashboard/context/dashboard-context";
import { DashboardSection } from "@/component/dashboard/types";

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const SECTION_LABELS: Record<DashboardSection, string> = {
  overview: "Overview",
  compose: "Compose",
  posts: "Posts",
  calendar: "Calendar",
  bots: "Bots",
  automations: "Automations",
  communities: "Communities",
  connectors: "Connectors",
  analytics: "Analytics",
  developers: "API & Agents",
  team: "Team",
  settings: "Settings",
};

export function TopBar() {
  const { user, logout } = useAuth();
  const { currentSection, isSidebarCollapsed, toggleSidebar, navigateToCompose } = useDashboard();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const userRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userRef.current && !userRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const userInitial = user?.firstName ? user.firstName[0]?.toUpperCase() : "G";
  const userName = user ? `${user.firstName} ${user.lastName || ""}`.trim() : "Gaurav";
  const userEmail = user?.email || "gauravanuragi60@gmail.com";
  const userAvatar = user?.avatar;

  return (
    <header className="h-14 shrink-0 border-b border-[#f0ece6]/[0.08] bg-[#171615]/95 backdrop-blur-xl px-4 sm:px-5 flex items-center justify-between select-none z-30">
      {/* Left: Sidebar Toggle + Brand Logo + Active Section Breadcrumb */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={toggleSidebar}
          title={isSidebarCollapsed ? "Expand sidebar (Ctrl+B)" : "Collapse sidebar (Ctrl+B)"}
          aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!isSidebarCollapsed}
          className="hidden md:flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-neutral-400 transition-[background-color,color,transform] duration-150 ease-[var(--ease-out)] hover:bg-[var(--surface-elevated)] hover:text-neutral-100 active:scale-[0.95] cursor-pointer"
        >
          <PanelLeft className="h-4 w-4" />
        </button>

        <Link
          href="/"
          className="group flex items-center gap-2.5 transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97] shrink-0"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-600 shadow-sm shadow-red-600/25">
            <Share2 className="h-3.5 w-3.5 text-neutral-100" />
          </div>
          <span className="font-display text-base font-bold tracking-tight text-neutral-100 flex items-center">
            Socio
            <span className="font-serif italic font-normal text-rose-400 text-lg ml-0.5">
              Connect
            </span>
          </span>
        </Link>

        <span className="hidden sm:inline-block h-4 w-px bg-[#f0ece6]/[0.12]" aria-hidden="true" />

        <span className="hidden sm:inline-flex items-center gap-2 truncate text-xs font-medium text-neutral-300">
          {SECTION_LABELS[currentSection] ?? "Overview"}
        </span>
      </div>

      {/* Right: Notifications, Primary CTA & Profile */}
      <div className="flex items-center gap-2">
        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] text-neutral-400 transition-[border-color,color,background-color,transform] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.22] hover:bg-[var(--surface-elevated)] hover:text-neutral-100 active:scale-[0.97] cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-3.5 h-3.5" />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 ring-2 ring-[var(--surface-card)]" />
          </button>

          <AnimatePresence>
            {notificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                className="origin-top-right absolute right-0 mt-2 w-80 z-50 rounded-xl border border-[#f0ece6]/[0.16] bg-[#1d1c1a]/98 p-3 text-neutral-200 backdrop-blur-2xl shadow-2xl space-y-2.5"
              >
                <div className="flex items-center justify-between border-b border-[#f0ece6]/[0.08] pb-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-300">
                    Notifications
                  </span>
                  <span className="rounded-full border border-rose-500/25 bg-rose-500/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-rose-300">
                    2 New
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] p-2.5 transition-colors hover:border-[#f0ece6]/[0.16]">
                    <div className="flex items-center gap-1.5 text-neutral-100 font-medium">
                      <Sparkles className="w-3 h-3 text-neutral-400" />
                      <span>Telegram Bot active</span>
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      @socioconnect_bot synced 18 queued messages across 2 communities.
                    </p>
                    <span className="text-[10px] text-neutral-500 font-mono">5m ago</span>
                  </div>

                  <div className="rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] p-2.5 transition-colors hover:border-[#f0ece6]/[0.16]">
                    <div className="flex items-center gap-1.5 text-neutral-100 font-medium">
                      <ExternalLink className="w-3 h-3 text-neutral-400" />
                      <span>Post Published</span>
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-0.5">
                      &ldquo;Design System Showcase&rdquo; published to Instagram &amp; LinkedIn.
                    </p>
                    <span className="text-[10px] text-neutral-500 font-mono">1h ago</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Primary CTA */}
        <button
          type="button"
          onClick={() => navigateToCompose()}
          className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-full bg-red-600 px-3.5 text-xs font-semibold text-neutral-100 shadow-[0_0_18px_rgba(220,38,38,0.28)] transition-[transform,background-color,box-shadow] duration-150 ease-[var(--ease-out)] hover:bg-red-500 hover:shadow-[0_0_24px_rgba(220,38,38,0.4)] active:scale-[0.97] cursor-pointer"
        >
          <PenTool className="h-3.5 w-3.5" />
          <span>New post</span>
        </button>

        {/* User Profile Menu */}
        <div className="relative" ref={userRef}>
          <button
            type="button"
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex h-8 items-center gap-2 rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] pl-1 pr-2.5 transition-[transform,border-color,background-color] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.22] hover:bg-[var(--surface-elevated)] active:scale-[0.97] cursor-pointer"
          >
            {userAvatar && !avatarError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={userAvatar}
                alt={userName}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="h-6 w-6 rounded-md object-cover ring-1 ring-[#f0ece6]/15"
              />
            ) : (
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-rose-500/20 text-[11px] font-bold font-display text-rose-300">
                {userInitial}
              </div>
            )}
            <span className="text-xs font-medium text-neutral-200 hidden sm:inline max-w-[100px] truncate">
              {userName}
            </span>
            <ChevronDown className="w-3 h-3 text-neutral-400" />
          </button>

          <AnimatePresence>
            {userMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.96 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                className="origin-top-right absolute right-0 mt-2 w-60 z-50 rounded-xl border border-[#f0ece6]/[0.18] bg-[#1d1c1a]/96 p-2 text-neutral-100 backdrop-blur-2xl shadow-2xl"
              >
                <div className="flex items-center gap-3 px-2.5 py-2 border-b border-[#f0ece6]/[0.1] mb-1">
                  {userAvatar && !avatarError ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={userAvatar}
                      alt={userName}
                      referrerPolicy="no-referrer"
                      className="h-8 w-8 rounded-lg object-cover ring-1 ring-[#f0ece6]/15 shrink-0"
                    />
                  ) : (
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-500/20 text-xs font-bold font-display text-rose-300 shrink-0">
                      {userInitial}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-neutral-100 truncate">{userName}</p>
                    <p className="text-[11px] font-mono text-neutral-400 truncate">{userEmail}</p>
                  </div>
                </div>

                <Link
                  href="/"
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-neutral-300 hover:text-neutral-100 hover:bg-[var(--surface-elevated)] transition-colors"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Landing Page</span>
                </Link>

                <button
                  type="button"
                  onClick={async () => {
                    setUserMenuOpen(false);
                    await logout();
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
