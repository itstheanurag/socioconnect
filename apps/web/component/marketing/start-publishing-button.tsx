"use client";

import { ArrowRight } from "lucide-react";
import { useAuth } from "@/context/auth-context";

export function StartPublishingButton({
  label = "Start publishing free",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  const { openAuthModal } = useAuth();

  return (
    <button
      type="button"
      onClick={openAuthModal}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-neutral-100 shadow-[0_0_24px_rgba(220,38,38,0.3)] transition-[transform,background-color,box-shadow] duration-150 ease-[var(--ease-out)] hover:bg-red-500 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 cursor-pointer ${className}`}
    >
      <span>{label}</span>
      <ArrowRight className="h-4 w-4" />
    </button>
  );
}
