"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { TopBar } from "./top-bar";
import { SignalRail } from "./signal-rail";
import { Sidebar } from "./sidebar";
import { ContextualPanel } from "./contextual-panel";
import { GlobalSearchModal } from "./global-search-modal";
import { useDashboard } from "@/component/dashboard/context/dashboard-context";
import { setDashboardStoreNavigator } from "@/component/dashboard/store/use-dashboard-store";
import { getDashboardRoute, getSectionFromPathname } from "@/component/dashboard/routes";

// Mobile Bottom Navigation
import { LayoutDashboard, PenTool, CalendarDays, Bot, FileText } from "lucide-react";
import { DashboardSection } from "@/component/dashboard/types";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    currentSection,
    syncSectionFromPath,
    toggleSidebar,
    isGlobalSearchOpen,
    setIsGlobalSearchOpen,
  } = useDashboard();

  // Register router.push with the Zustand store so programmatic navigation updates the URL
  useEffect(() => {
    setDashboardStoreNavigator((href) => {
      if (href !== pathname) {
        router.push(href);
      }
    });
    return () => setDashboardStoreNavigator(null);
  }, [router, pathname]);

  // Keep store active section in sync with the current URL pathname (and redirect legacy ?section= links)
  useEffect(() => {
    const legacySection = new URLSearchParams(window.location.search).get("section");
    if (legacySection && pathname === "/dashboard") {
      const target = getDashboardRoute(legacySection as DashboardSection);
      if (target !== "/dashboard") {
        router.replace(target);
        return;
      }
    }
    syncSectionFromPath(getSectionFromPathname(pathname));
  }, [pathname, router, syncSectionFromPath]);

  // Global dashboard keyboard shortcuts (Cmd/Ctrl+B for sidebar, Cmd/Ctrl+K or '/' for search)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTypingField =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey) {
        const key = event.key.toLowerCase();
        if (key === "b") {
          event.preventDefault();
          toggleSidebar();
          return;
        }
        if (key === "k") {
          event.preventDefault();
          setIsGlobalSearchOpen(!isGlobalSearchOpen);
          return;
        }
      }

      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isTypingField
      ) {
        event.preventDefault();
        setIsGlobalSearchOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar, isGlobalSearchOpen, setIsGlobalSearchOpen]);

  const mobileNavItems: { id: DashboardSection; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: "Home", icon: LayoutDashboard },
    { id: "compose", label: "Compose", icon: PenTool },
    { id: "posts", label: "Posts", icon: FileText },
    { id: "calendar", label: "Calendar", icon: CalendarDays },
    { id: "bots", label: "Bots", icon: Bot },
  ];

  return (
    <div className="dashboard-shell h-screen max-h-screen w-screen overflow-hidden bg-[var(--surface-canvas)] text-[#ede9e3] flex flex-col selection:bg-rose-500 selection:text-neutral-100 relative font-sans">
      {/* Strict Fixed Header */}
      <TopBar />

      {/* Middle Zone: Strict Viewport Splitting */}
      <div className="flex-1 min-h-0 flex overflow-hidden relative">
        {/* Left Sidebar (Desktop) */}
        <Sidebar />

        {/* Dominant Main Workspace Area with strict independent scroll */}
        <main className="signal-scroll flex-1 min-h-0 h-full overflow-y-auto overflow-x-hidden px-4 sm:px-7 py-5 sm:py-6 w-full z-10">
          <div className="mx-auto w-full max-w-[1400px]">
            {currentSection === "overview" && <SignalRail />}
            {children}
          </div>
        </main>

        {/* Contextual Right Panel */}
        <ContextualPanel />
      </div>

      {/* Global Search Dialog Modal */}
      <GlobalSearchModal />

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden shrink-0 z-40 bg-[var(--surface-canvas)]/95 backdrop-blur-xl border-t border-[#f0ece6]/[0.08] px-2 py-1.5 flex items-center justify-around">
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.id;
          return (
            <Link
              key={item.id}
              href={getDashboardRoute(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-medium transition-colors ${
                isActive
                  ? "bg-[var(--surface-elevated)] text-neutral-100 font-semibold"
                  : "text-neutral-400 hover:text-neutral-200"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-neutral-100" : "text-neutral-400"}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
