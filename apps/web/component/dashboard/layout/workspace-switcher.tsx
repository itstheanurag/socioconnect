"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Building2, Check, ChevronsUpDown, Loader2 } from "lucide-react";
import { useNotification } from "@/context/notification-context";
import {
  getCurrentWorkspace,
  getWorkspaces,
  switchWorkspace,
  type WorkspaceSummary,
} from "@/lib/api-client";

interface WorkspaceSwitcherProps {
  compact?: boolean;
  className?: string;
}

export function WorkspaceSwitcher({ compact = false, className = "" }: WorkspaceSwitcherProps) {
  const { toast } = useNotification();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [switching, setSwitching] = useState<string | null>(null);
  const [workspaces, setWorkspaces] = useState<WorkspaceSummary[]>([]);
  const [current, setCurrent] = useState<WorkspaceSummary | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    Promise.all([getWorkspaces(), getCurrentWorkspace()])
      .then(([nextWorkspaces, nextCurrent]) => {
        if (!mounted) return;
        setWorkspaces(nextWorkspaces);
        setCurrent(nextCurrent);
      })
      .catch(() => {
        // Sidebar still works without the switcher.
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleSwitch = async (workspace: WorkspaceSummary) => {
    if (workspace.id === current?.id) {
      setOpen(false);
      return;
    }
    setSwitching(workspace.id);
    try {
      await switchWorkspace(workspace.id);
      toast.success("Workspace switched", workspace.name);
      window.location.reload();
    } catch (err) {
      toast.error("Switch failed", err instanceof Error ? err.message : undefined);
      setSwitching(null);
    }
  };

  return (
    <div className={`relative ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        title={compact ? (current?.name ?? "Switch workspace") : undefined}
        className={`flex items-center rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] text-xs text-neutral-200 transition-[border-color,background-color,color,transform] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.2] hover:bg-[var(--surface-elevated)] hover:text-neutral-100 active:scale-[0.98] cursor-pointer ${
          compact ? "h-9 w-9 justify-center p-0" : "w-full gap-2.5 px-2.5 py-1.5"
        }`}
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)]">
          <Building2 className="h-3.5 w-3.5 text-neutral-300" />
        </span>

        {!compact && (
          <>
            <span className="min-w-0 flex-1 text-left">
              <span className="block truncate text-xs font-semibold leading-tight text-neutral-100">
                {loading ? "Workspace" : (current?.name ?? "Select workspace")}
              </span>
              <span className="block truncate font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-500">
                {current?.role ?? "workspace"}
              </span>
            </span>
            {loading ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-neutral-500" />
            ) : (
              <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
            )}
          </>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className={`absolute z-50 w-64 rounded-xl border border-[#f0ece6]/[0.16] bg-[#1d1c1a]/98 p-2 shadow-2xl backdrop-blur-2xl ${
              compact ? "left-full top-0 ml-2 origin-top-left" : "left-0 top-full mt-2 origin-top-left"
            }`}
          >
            <div className="px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-neutral-500">
              Workspaces
            </div>
            <div className="space-y-1">
              {workspaces.map((workspace) => {
                const active = workspace.id === current?.id;
                return (
                  <button
                    key={workspace.id}
                    type="button"
                    onClick={() => void handleSwitch(workspace)}
                    disabled={Boolean(switching)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? "border border-[#f0ece6]/[0.14] bg-[var(--surface-elevated)] text-neutral-100"
                        : "border border-transparent text-neutral-300 hover:bg-[var(--surface-elevated)]/60"
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-medium">{workspace.name}</span>
                      <span className="block font-mono text-[9px] uppercase tracking-wider text-neutral-500">
                        {workspace.role}
                        {workspace.isPersonal ? " · personal" : ""}
                      </span>
                    </span>
                    {switching === workspace.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-neutral-400" />
                    ) : active ? (
                      <Check className="h-3.5 w-3.5 text-rose-400" />
                    ) : null}
                  </button>
                );
              })}
            </div>
            <div className="mt-1.5 border-t border-[#f0ece6]/[0.1] pt-1.5">
              <Link
                href="/dashboard/team"
                className="block rounded-lg px-2.5 py-2 text-[11px] text-neutral-400 hover:bg-[var(--surface-elevated)] hover:text-neutral-100 transition-colors"
                onClick={() => setOpen(false)}
              >
                Manage workspaces and team →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
