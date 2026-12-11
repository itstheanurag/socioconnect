"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Share2 } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { DashboardProvider } from "@/component/dashboard/context/dashboard-context";
import { DashboardLayout } from "@/component/dashboard/layout/dashboard-layout";

export default function DashboardRootLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[var(--surface-canvas)] flex items-center justify-center p-6">
        <div className="flex flex-col items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-red-600 flex items-center justify-center shadow-[0_0_25px_rgba(220,38,38,0.35)] animate-pulse">
            <Share2 className="w-5 h-5 text-neutral-100 animate-spin" />
          </div>
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-400">
            Loading transmission desk...
          </p>
        </div>
      </div>
    );
  }

  if (!user && !isAuthenticated) {
    return null;
  }

  return (
    <DashboardProvider>
      <DashboardLayout>{children}</DashboardLayout>
    </DashboardProvider>
  );
}
