import Link from "next/link";
import { Share2 } from "lucide-react";
import {
  DiscordIcon,
  LinkedInIcon,
  RedditIcon,
  TelegramIcon,
  XIcon,
  YouTubeIcon,
} from "@/component/icons/social-icons";

interface FooterLinkItem {
  label: string;
  href: string;
}

interface FooterColumn {
  index: string;
  title: string;
  links: FooterLinkItem[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    index: "01",
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Platforms", href: "/#platforms" },
      { label: "Use Cases", href: "/#use-cases" },
      { label: "Interactive Demo", href: "/demo" },
      { label: "MCP & AI Agents", href: "/docs/mcp" },
      { label: "Open Dashboard", href: "/dashboard" },
    ],
  },
  {
    index: "02",
    title: "Channels",
    links: [
      { label: "X Thread Scheduler", href: "/platforms/x" },
      { label: "LinkedIn Scheduler", href: "/platforms/linkedin" },
      { label: "Reddit Scheduler", href: "/platforms/reddit" },
      { label: "Telegram Bots", href: "/platforms/telegram" },
      { label: "YouTube Shorts", href: "/platforms/youtube" },
      { label: "Substack & Medium", href: "/platforms/newsletters" },
    ],
  },
  {
    index: "03",
    title: "Free Tools",
    links: [
      { label: "X Thread Splitter", href: "/tools/thread-splitter" },
      { label: "Character Counter", href: "/tools/character-counter" },
      { label: "Best Time to Post", href: "/tools/best-time-to-post" },
      { label: "Subreddit Fit Checker", href: "/tools/subreddit-checker" },
      { label: "Social Image Resizer", href: "/tools/image-resizer" },
      { label: "UTM Link Builder", href: "/tools/utm-builder" },
    ],
  },
  {
    index: "04",
    title: "Compare",
    links: [
      { label: "vs Buffer", href: "/compare/buffer" },
      { label: "vs Hootsuite", href: "/compare/hootsuite" },
      { label: "vs Typefully", href: "/compare/typefully" },
      { label: "vs Later", href: "/compare/later" },
      { label: "vs Sprout Social", href: "/compare/sprout-social" },
      { label: "vs Metricool", href: "/compare/metricool" },
    ],
  },
  {
    index: "05",
    title: "Alternatives",
    links: [
      { label: "Buffer Alternative", href: "/alternatives/buffer" },
      { label: "Hootsuite Alternative", href: "/alternatives/hootsuite" },
      { label: "Typefully Alternative", href: "/alternatives/typefully" },
      { label: "Hypefury Alternative", href: "/alternatives/hypefury" },
      { label: "Publer Alternative", href: "/alternatives/publer" },
      { label: "All Alternatives", href: "/alternatives" },
    ],
  },
  {
    index: "06",
    title: "Company",
    links: [
      { label: "Press & Brand Kit", href: "/press" },
      { label: "Support & Help", href: "/support" },
      { label: "Changelog", href: "/changelog" },
      { label: "Security & Trust", href: "/security" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

const SOCIAL_LINKS = [
  { label: "SocioConnect on X", href: "https://x.com/socioconnect", icon: XIcon },
  {
    label: "SocioConnect on LinkedIn",
    href: "https://linkedin.com/company/socioconnect",
    icon: LinkedInIcon,
  },
  { label: "SocioConnect on YouTube", href: "https://youtube.com/@socioconnect", icon: YouTubeIcon },
  { label: "SocioConnect on Reddit", href: "https://reddit.com/r/socioconnect", icon: RedditIcon },
  { label: "SocioConnect on Telegram", href: "https://t.me/socioconnect", icon: TelegramIcon },
  { label: "SocioConnect on Discord", href: "https://discord.gg/socioconnect", icon: DiscordIcon },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="relative overflow-hidden bg-[var(--surface-canvas)] text-neutral-400"
    >
      {/* Top Brand, Positioning & Social Bar */}
      <div className="relative z-10 dash-frame border-b px-5 py-9 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-lg space-y-2.5">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 shadow-sm shadow-red-600/30">
                <Share2 className="h-4 w-4 text-neutral-100" />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-neutral-100">
                Socio
                <span className="ml-0.5 font-serif text-xl font-normal italic text-rose-400">
                  Connect
                </span>
              </span>
            </Link>

            <p className="text-xs leading-relaxed text-neutral-400 sm:text-[13px]">
              One post, adapted for every room. Schedule, cross-post, and automate content across
              40+ social, community, and newsletter channels with human-in-the-loop approval.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
            <div className="flex flex-wrap items-center gap-1.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] text-neutral-400 transition-[border-color,background-color,color,transform] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.26] hover:bg-[var(--surface-elevated)] hover:text-neutral-100 active:scale-[0.95]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-300">
              <span className="signal-live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Broadcast systems operational
            </div>
          </div>
        </div>
      </div>

      {/* 6-Column SEO Sitemap Grid */}
      <nav
        aria-label="Footer directory"
        className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 dash-frame border-b"
      >
        {FOOTER_COLUMNS.map((column, colIdx) => (
          <div
            key={column.title}
            className={`px-5 py-7 sm:px-6 lg:py-9 ${
              colIdx % 2 === 1 ? "dash-frame-muted border-l" : ""
            } ${colIdx >= 2 ? "dash-frame-muted border-t" : ""} ${
              colIdx % 3 !== 0 ? "sm:border-l" : "sm:border-l-0"
            } ${colIdx >= 3 ? "sm:border-t" : "sm:border-t-0"} ${
              colIdx !== 0 ? "lg:border-l" : "lg:border-l-0"
            } lg:border-t-0`}
          >
            <h3 className="mb-4 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-200">
              <span className="text-rose-400/80">{column.index}</span>
              <span className="text-neutral-600">·</span>
              <span>{column.title}</span>
            </h3>

            <ul className="space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block text-[13px] text-neutral-400 transition-colors duration-150 hover:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70 rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom Legal & Telemetry Strip */}
      <div className="relative z-10 flex flex-col items-center justify-between gap-3 px-5 py-5 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 sm:flex-row sm:px-8 lg:px-10">
        <span>© {currentYear} SocioConnect. All rights reserved.</span>

        <span className="hidden text-neutral-600 md:inline">One idea. Many rooms.</span>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <Link href="/privacy" className="transition-colors hover:text-neutral-200">
            Privacy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-neutral-200">
            Terms
          </Link>
          <Link href="/support" className="transition-colors hover:text-neutral-200">
            Support
          </Link>
          <Link href="/sitemap.xml" className="transition-colors hover:text-neutral-200">
            Sitemap
          </Link>
        </div>
      </div>

      {/* Oversized Subtle Brand Watermark */}
      <div
        className="pointer-events-none flex select-none justify-center overflow-hidden pt-4"
        aria-hidden="true"
      >
        <span className="translate-y-[12%] whitespace-nowrap font-display text-[13vw] font-bold leading-[0.8] tracking-[-0.075em] text-[#ede9e3]/[0.05] sm:text-[10vw]">
          Socio
          <span className="font-serif font-normal italic text-rose-400/[0.1]">Connect</span>
        </span>
      </div>
    </footer>
  );
}
