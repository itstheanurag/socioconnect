import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Navbar from "@/component/landing/navbar";
import Footer from "@/component/landing/footer";
import Cta from "@/component/landing/cta";
import { LandingMotionProvider } from "@/component/landing/landing-motion-provider";
import { FramedPageShell, HatchedDivider } from "@/component/landing/framed-shell";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function MarketingPageShell({
  children,
  showCta = true,
  ctaLabel = "LAUNCH",
  jsonLd,
}: {
  children: React.ReactNode;
  showCta?: boolean;
  ctaLabel?: string;
  jsonLd?: Record<string, unknown>;
}) {
  return (
    <LandingMotionProvider>
      <div className="relative flex min-h-screen w-full flex-col bg-[var(--surface-canvas)] text-[#ede9e3] selection:bg-rose-500 selection:text-neutral-100">
        {jsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
        )}
        <Navbar />
        <main className="w-full flex-1 pt-16">
          <FramedPageShell>
            {children}
            {showCta && (
              <>
                <HatchedDivider label={ctaLabel} />
                <Cta />
              </>
            )}
            <HatchedDivider />
            <Footer />
          </FramedPageShell>
        </main>
      </div>
    </LandingMotionProvider>
  );
}

export function MarketingHero({
  eyebrow,
  title,
  accent,
  description,
  breadcrumbs,
  actions,
  aside,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative bg-[var(--surface-canvas)] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500">
          <Link href="/" className="transition-colors hover:text-neutral-200">
            Home
          </Link>
          {breadcrumbs.map((item) => (
            <React.Fragment key={item.label}>
              <ChevronRight className="h-3 w-3 text-neutral-600" />
              {item.href ? (
                <Link href={item.href} className="transition-colors hover:text-neutral-200">
                  {item.label}
                </Link>
              ) : (
                <span className="text-neutral-300">{item.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}

      <div className={aside ? "grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center" : "max-w-3xl"}>
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-300">
              {eyebrow}
            </span>
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-neutral-100 sm:text-5xl lg:text-[3.4rem]">
            {title}
            {accent && (
              <>
                {" "}
                <span className="font-serif font-normal italic text-rose-300">{accent}</span>
              </>
            )}
          </h1>

          <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-neutral-400 sm:text-base">
            {description}
          </p>

          {actions && <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
        </div>

        {aside && <div>{aside}</div>}
      </div>
    </section>
  );
}
