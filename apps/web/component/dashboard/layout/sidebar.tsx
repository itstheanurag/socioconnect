"use client";

import React from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  PenTool,
  FileText,
  CalendarDays,
  Bot,
  Zap,
  Users,
  Radio,
  BarChart3,
  Settings,
  KeyRound,
  Building2,
  Search,
} from "lucide-react";
import { motion } from "motion/react";
import { useDashboard } from "@/component/dashboard/context/dashboard-context";
import { DashboardSection } from "@/component/dashboard/types";
import { getDashboardRoute } from "@/component/dashboard/routes";
import { WorkspaceSwitcher } from "./workspace-switcher";

interface NavItem {
  id: DashboardSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number | string;
  highlight?: boolean;
}

interface NavGroup {
  groupLabel?: string;
  items: NavItem[];
}

export function Sidebar() {
  const {
    currentSection,
    setCurrentSection,
    isSidebarCollapsed,
    setIsGlobalSearchOpen,
    posts,
    bots,
    connectors,
  } = useDashboard();

  const scheduledCount = posts.filter((p) => p.status === "scheduled").length;
  const activeBotsCount = bots.filter((b) => b.status === "active").length;
  const connectedCount = connectors.filter((c) => c.status === "connected").length;

  const navGroups: NavGroup[] = [
    {
      items: [{ id: "overview", label: "Overview", icon: LayoutDashboard }],
    },
    {
      groupLabel: "Content",
      items: [
        { id: "compose", label: "Compose", icon: PenTool, highlight: true },
        {
          id: "posts",
          label: "Posts",
          icon: FileText,
          badge: scheduledCount > 0 ? scheduledCount : undefined,
        },
        { id: "calendar", label: "Calendar", icon: CalendarDays },
      ],
    },
    {
      groupLabel: "Automation",
      items: [
        {
          id: "bots",
          label: "Bots",
          icon: Bot,
          badge: activeBotsCount > 0 ? `${activeBotsCount} on` : undefined,
        },
        { id: "automations", label: "Automations", icon: Zap },
      ],
    },
    {
      groupLabel: "Network",
      items: [
        { id: "communities", label: "Communities", icon: Users },
        { id: "connectors", label: "Connectors", icon: Radio, badge: connectedCount },
      ],
    },
    {
      groupLabel: "Analytics",
      items: [{ id: "analytics", label: "Analytics", icon: BarChart3 }],
    },
    {
      groupLabel: "Developers",
      items: [{ id: "developers", label: "API & Agents", icon: KeyRound }],
    },
    {
      groupLabel: "Workspace",
      items: [
        { id: "team", label: "Team", icon: Building2 },
        { id: "settings", label: "Settings", icon: Settings },
      ],
    },
  ];

  return (
    <div className="hidden md:flex shrink-0 h-full p-3 pr-0 z-20">
      <motion.aside
        initial={false}
        animate={{ width: isSidebarCollapsed ? 64 : 240 }}
        transition={{ type: "spring", stiffness: 360, damping: 32 }}
        className="flex flex-col h-full rounded-md border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] shadow-[inset_0_1px_0_rgba(255,255,255,0.035)] select-none overflow-visible relative"
      >
        {/* Workspace Switcher & Search Zone */}
        <div className="shrink-0 border-b border-[#f0ece6]/[0.08] p-2.5 space-y-2">
          {!isSidebarCollapsed ? (
            <>
              <WorkspaceSwitcher className="w-full" />

              <button
                type="button"
                onClick={() => setIsGlobalSearchOpen(true)}
                className="flex w-full items-center gap-2 rounded-md border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] px-2.5 py-1.5 text-xs text-neutral-400 transition-[border-color,color,background-color] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.2] hover:text-neutral-200 cursor-pointer"
              >
                <Search className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
                <span className="min-w-0 flex-1 truncate text-left text-[11px]">
                  Search workspace
                </span>
                <span className="rounded border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] px-1.5 py-px font-mono text-[9px] text-neutral-400">
                  /
                </span>
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <WorkspaceSwitcher compact />
              <button
                type="button"
                onClick={() => setIsGlobalSearchOpen(true)}
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] text-neutral-400 transition-colors hover:border-[#f0ece6]/[0.22] hover:text-neutral-100 cursor-pointer"
                title="Search workspace (/)"
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4 scrollbar-none">
          {navGroups.map((group, groupIdx) => (
            <div key={groupIdx} className="space-y-1">
              {group.groupLabel && !isSidebarCollapsed && (
                <div className="px-2.5 pb-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                  {group.groupLabel}
                </div>
              )}

              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentSection === item.id;

                return (
                  <Link
                    key={item.id}
                    href={getDashboardRoute(item.id)}
                    title={isSidebarCollapsed ? item.label : undefined}
                    className={`group relative flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-xs transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.98] cursor-pointer ${
                      isActive
                        ? "border border-[#f0ece6]/[0.14] bg-[var(--surface-elevated)] font-semibold text-neutral-100"
                        : "border border-transparent text-neutral-400 hover:bg-[var(--surface-elevated)]/60 hover:text-neutral-100"
                    } ${isSidebarCollapsed ? "justify-center px-2" : ""}`}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-r-full bg-neutral-100" />
                    )}
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors duration-150 ${
                        isActive
                          ? "text-neutral-100"
                          : "text-neutral-500 group-hover:text-neutral-200"
                      }`}
                    />

                    {!isSidebarCollapsed && (
                      <span className="min-w-0 flex-1 truncate text-left">{item.label}</span>
                    )}

                    {!isSidebarCollapsed && item.badge !== undefined && (
                      <span className="shrink-0 rounded border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-1.5 py-px font-mono text-[9px] tabular-nums text-neutral-400">
                        {item.badge}
                      </span>
                    )}

                    {isSidebarCollapsed && isActive && (
                      <span className="absolute right-1.5 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-neutral-200" />
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer Telemetry */}
        <div className="shrink-0 border-t border-[#f0ece6]/[0.08] p-2.5">
          {!isSidebarCollapsed ? (
            <div className="rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] p-2.5">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-400">
                  <span className="signal-live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Signal stable
                </span>
                <span className="signal-tabular font-mono text-[9px] text-neutral-500">
                  {connectedCount} ch
                </span>
              </div>
              <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-[#f0ece6]/[0.08]">
                <div
                  className="h-full rounded-full bg-[#ede9e3]/55"
                  style={{ width: `${Math.min(100, 35 + connectedCount * 8)}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex justify-center" title="Signal stable">
              <span className="signal-live-dot h-2 w-2 rounded-full bg-emerald-400" />
            </div>
          )}
        </div>
      </motion.aside>
    </div>
  );
}
