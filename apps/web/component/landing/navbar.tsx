"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Share2, Menu, X, ArrowRight, User, LogOut, LayoutDashboard } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "@/context/auth-context";

const NAV_LINKS: Array<{ name: string; href: string; sectionId?: string }> = [
  { name: "Features", href: "#features", sectionId: "features" },
  { name: "Platforms", href: "#platforms", sectionId: "platforms" },
  { name: "Use Cases", href: "#use-cases", sectionId: "use-cases" },
  { name: "Demo", href: "/demo" },
];

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string | null>(null);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { user, isAuthenticated, isLoading, openAuthModal, logout } = useAuth();

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => link.sectionId)
      .filter((id): id is string => Boolean(id))
      .map((id) => ({ id, el: document.getElementById(id) }))
      .filter((entry): entry is { id: string; el: HTMLElement } => Boolean(entry.el));

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 260) {
          setActiveLink(null);
          return;
        }
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          const matched = NAV_LINKS.find((link) => link.sectionId === visible.target.id);
          if (matched) setActiveLink(matched.name);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 },
    );

    sections.forEach(({ el }) => observer.observe(el));

    const handleScroll = () => {
      if (window.scrollY < 260) {
        setActiveLink(null);
      }
      const hero = document.getElementById("hero");
      const passed = hero
        ? hero.getBoundingClientRect().bottom <= 80
        : window.scrollY > window.innerHeight - 100;
      setScrolledPastHero(passed);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showBackdrop = scrolledPastHero || mobileMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-250 ease-[var(--ease-out)] ${
        showBackdrop
          ? "dash-frame border-b bg-[#171615]/82 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.97]"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 shadow-md shadow-red-600/25">
              <Share2 className="h-4.5 w-4.5 text-neutral-100" />
              <div className="absolute -inset-0.5 -z-10 rounded-lg bg-red-500 blur-sm opacity-35 group-hover:opacity-70 transition-opacity duration-300" />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-neutral-100 flex items-center">
              Socio
              <span className="font-serif italic font-normal text-rose-400 text-xl ml-0.5">
                Connect
              </span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="relative hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.name;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveLink(link.sectionId ? link.name : null)}
                  className={`relative z-10 inline-block rounded-lg px-3.5 py-2 text-sm font-medium transition-[color,transform] duration-150 ease-[var(--ease-out)] active:scale-[0.97] ${
                    isActive
                      ? "text-neutral-100 font-semibold"
                      : "text-neutral-300 hover:text-neutral-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute inset-0 -z-10 rounded-lg border border-[#f0ece6]/[0.14] bg-[var(--surface-elevated)]"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center">
            {isLoading ? (
              <div className="h-9 w-24 rounded-full bg-neutral-800/40 animate-pulse" />
            ) : isAuthenticated && user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 rounded-lg border border-[#f0ece6]/[0.16] bg-[var(--surface-card)]/90 px-3 py-1.5 text-sm font-medium text-neutral-100 transition-[transform,border-color,background-color] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.26] active:scale-[0.97] cursor-pointer"
                >
                  {user.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.avatar}
                      alt={user.firstName}
                      referrerPolicy="no-referrer"
                      className="h-5 w-5 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-500/20 text-[10px] font-bold text-rose-300">
                      {user.firstName ? user.firstName[0]?.toUpperCase() : "U"}
                    </div>
                  )}
                  <span className="text-xs text-neutral-200">{user.firstName}</span>
                </button>

                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.96 }}
                      transition={{ duration: 0.16, ease: EASE_OUT }}
                      className="origin-top-right absolute right-0 mt-2 w-56 z-50 rounded-xl border border-[#f0ece6]/[0.18] bg-[#1d1c1a]/96 p-2 text-neutral-100 backdrop-blur-2xl shadow-2xl"
                    >
                      <div className="px-3 py-2 border-b border-[#f0ece6]/[0.1] mb-1">
                        <p className="text-xs font-semibold text-neutral-100 truncate">
                          {user.firstName} {user.lastName || ""}
                        </p>
                        <p className="text-[11px] font-mono text-neutral-400 truncate">
                          {user.email}
                        </p>
                      </div>

                      <Link
                        href="/dashboard"
                        onClick={() => setUserDropdownOpen(false)}
                        className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-neutral-300 hover:text-neutral-100 hover:bg-[var(--surface-elevated)] transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        <span>Open Dashboard</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                type="button"
                onClick={openAuthModal}
                className="group relative inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-neutral-100 shadow-lg shadow-red-600/25 transition-[transform,background-color,box-shadow] duration-150 ease-[var(--ease-out)] hover:bg-red-500 active:scale-[0.97] cursor-pointer"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150 ease-[var(--ease-out)]" />
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-[#f0ece6]/[0.16] bg-[var(--surface-card)]/90 p-2 text-neutral-300 transition-[background-color,color,transform] duration-150 ease-[var(--ease-out)] hover:text-neutral-100 active:scale-[0.94] md:hidden cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.14, ease: EASE_OUT }}
                >
                  <X className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.14, ease: EASE_OUT }}
                >
                  <Menu className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </nav>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="origin-top md:hidden mb-3 rounded-xl border border-[#f0ece6]/[0.18] bg-[#1d1c1a]/96 p-4 space-y-3 backdrop-blur-2xl"
            >
              <div className="flex flex-col space-y-1">
                {NAV_LINKS.map((link, index) => {
                  const isActive = activeLink === link.name;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04, duration: 0.18 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => {
                          setActiveLink(link.sectionId ? link.name : null);
                          setMobileMenuOpen(false);
                        }}
                        className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "border border-[#f0ece6]/[0.12] bg-[var(--surface-elevated)] text-neutral-100 font-semibold"
                            : "text-neutral-300 hover:text-neutral-100 hover:bg-[var(--surface-elevated)]"
                        }`}
                      >
                        <span>{link.name}</span>
                        {isActive && <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-[#f0ece6]/[0.1] flex flex-col gap-2">
                {!isLoading && isAuthenticated && user ? (
                  <div className="flex flex-col gap-2 rounded-lg p-2.5 border border-[#f0ece6]/[0.12] bg-[var(--surface-elevated)]">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-rose-400" />
                      <span className="text-xs text-neutral-200 truncate">
                        {user.firstName} ({user.email})
                      </span>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold text-neutral-100 bg-neutral-800 hover:bg-neutral-700 transition-colors"
                    >
                      <LayoutDashboard className="w-3.5 h-3.5" />
                      <span>Dashboard</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold text-red-400 bg-red-500/10 hover:bg-red-500/20 transition-colors cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold text-neutral-100 bg-red-600 hover:bg-red-500 shadow-md shadow-red-600/20 transition-[transform,background-color] duration-150 active:scale-[0.97] cursor-pointer"
                  >
                    <span>Get Started Free</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
