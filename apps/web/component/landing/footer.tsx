import Link from "next/link";
import { Share2 } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Platforms", href: "#platforms" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Demo", href: "/demo" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--surface-canvas)] text-neutral-400">
      {/* Main Architectural Footer Row */}
      <div className="relative z-10 dash-frame border-b px-5 py-8 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:gap-6 sm:text-left">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 shadow-sm shadow-red-600/30">
              <Share2 className="h-4 w-4 text-neutral-100" />
            </span>
            <span className="font-display text-base font-bold tracking-tight text-neutral-100">
              Socio
              <span className="ml-0.5 font-serif text-lg font-normal italic text-rose-400">
                Connect
              </span>
            </span>
            <span className="hidden dash-frame-muted border-l pl-3 text-[11px] text-neutral-500 lg:inline">
              Intelligent Multi-Platform Distribution
            </span>
          </Link>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-neutral-400"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/70"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
            © {new Date().getFullYear()} SocioConnect
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Strip */}
      <div className="relative z-10 flex flex-col items-center justify-between gap-2 px-5 py-4 font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-600 sm:flex-row sm:px-8 lg:px-10">
        <span>One idea. Many rooms.</span>
        <span className="flex items-center gap-1.5 text-neutral-500">
          <span className="h-1.5 w-1.5 bg-emerald-400" />
          Broadcast systems operational
        </span>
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
