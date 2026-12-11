"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Radio } from "lucide-react";
import { useDashboard } from "@/component/dashboard/context/dashboard-context";
import { getAccounts, getCurrentWorkspace, getQuotaSummary } from "@/lib/api-client";

export function SignalRail() {
  const { posts, setCurrentSection } = useDashboard();
  const [workspaceName, setWorkspaceName] = useState<string | null>(null);
  const [plan, setPlan] = useState<string | null>(null);
  const [accounts, setAccounts] = useState<number | null>(null);
  const [dropsLeft, setDropsLeft] = useState<number | null>(null);
  const [dropsMax, setDropsMax] = useState<number | null>(null);

  const scheduled = posts.filter((post) => post.status === "scheduled").length;

  useEffect(() => {
    let mounted = true;

    Promise.all([
      getCurrentWorkspace().catch(() => null),
      getAccounts().catch(() => []),
      getQuotaSummary().catch(() => null),
    ]).then(([workspace, accountList, quota]) => {
      if (!mounted) return;
      setWorkspaceName(workspace?.name ?? null);
      setAccounts(accountList.length);
      if (quota) {
        setPlan(quota.tier.replace("_", " "));
        setDropsLeft(Math.max(0, quota.monthlyDrops.max - quota.monthlyDrops.used));
        setDropsMax(quota.monthlyDrops.max);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="mb-6 rounded-xl border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] px-4 py-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="signal-live-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-200">
              On air
            </span>
            <span className="h-3 w-px bg-[#f0ece6]/[0.12]" />
            <span className="truncate text-xs font-semibold text-neutral-100">
              {workspaceName ?? "Workspace"}
            </span>
            <span className="hidden rounded-md border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-400 sm:inline">
              {plan ?? "plan"}
            </span>
          </div>
          <p className="mt-0.5 text-[11px] text-neutral-500">
            Publishing surface ready · human approval gate active for every public post
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-0">
        <RailMetric label="Queue" value={scheduled} />
        <RailMetric label="Connected" value={accounts ?? "—"} />
        <RailMetric
          label="Drops left"
          value={dropsLeft === null ? "—" : dropsLeft}
          suffix={dropsMax ? `/ ${dropsMax}` : undefined}
        />
        <button
          type="button"
          onClick={() => setCurrentSection("developers")}
          className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-300 transition-[border-color,color,background-color,transform] duration-150 ease-[var(--ease-out)] hover:border-[#f0ece6]/[0.22] hover:bg-[var(--surface-elevated)] hover:text-neutral-100 active:scale-[0.97] cursor-pointer"
        >
          <Radio className="h-3 w-3 text-neutral-400" />
          Agents
          <ArrowUpRight className="h-3 w-3 text-neutral-500" />
        </button>
      </div>
    </div>
  );
}

function RailMetric({
  label,
  value,
  suffix,
  tone = "text-neutral-100",
}: {
  label: string;
  value: number | string;
  suffix?: string;
  tone?: string;
}) {
  return (
    <div className="flex items-baseline gap-1.5 border-[#f0ece6]/[0.12] px-3 py-1 first:pl-0 sm:border-l sm:first:border-l-0">
      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-500">
        {label}
      </span>
      <span className={`signal-tabular font-mono text-xs font-semibold ${tone}`}>{value}</span>
      {suffix && <span className="font-mono text-[9px] text-neutral-500">{suffix}</span>}
    </div>
  );
}
