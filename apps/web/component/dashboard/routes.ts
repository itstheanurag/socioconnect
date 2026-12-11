import { DashboardSection } from "./types";

export const DASHBOARD_ROUTES: Record<DashboardSection, string> = {
  overview: "/dashboard",
  compose: "/dashboard/compose",
  posts: "/dashboard/posts",
  calendar: "/dashboard/calendar",
  bots: "/dashboard/bots",
  automations: "/dashboard/automations",
  communities: "/dashboard/communities",
  connectors: "/dashboard/connectors",
  analytics: "/dashboard/analytics",
  developers: "/dashboard/developers",
  team: "/dashboard/team",
  settings: "/dashboard/settings",
};

const PATH_TO_SECTION: Record<string, DashboardSection> = {
  "/dashboard": "overview",
  "/dashboard/compose": "compose",
  "/dashboard/posts": "posts",
  "/dashboard/calendar": "calendar",
  "/dashboard/bots": "bots",
  "/dashboard/automations": "automations",
  "/dashboard/communities": "communities",
  "/dashboard/connectors": "connectors",
  "/dashboard/analytics": "analytics",
  "/dashboard/developers": "developers",
  "/dashboard/team": "team",
  "/dashboard/teams": "team",
  "/dashboard/settings": "settings",
};

export function getDashboardRoute(section: DashboardSection): string {
  return DASHBOARD_ROUTES[section] ?? "/dashboard";
}

export function getSectionFromPathname(pathname: string | null): DashboardSection {
  if (!pathname) return "overview";
  const normalized = pathname.replace(/\/+$/, "") || "/dashboard";
  return PATH_TO_SECTION[normalized] ?? "overview";
}
