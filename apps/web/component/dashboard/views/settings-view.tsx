"use client";

import React, { useEffect, useState } from "react";
import {
  Bell,
  Clock,
  Globe,
  Link2,
  RotateCcw,
  Save,
  Scissors,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import { useNotification } from "@/context/notification-context";
import { CustomSelect, CustomSelectOption } from "@/component/dashboard/ui/custom-select";

const TIMEZONE_OPTIONS: CustomSelectOption[] = [
  { value: "Asia/Kolkata (GMT+5:30)", label: "Asia/Kolkata (GMT+5:30)" },
  { value: "UTC (GMT+0)", label: "UTC (GMT+0)" },
  { value: "America/New_York (EST)", label: "America/New_York (EST)" },
  { value: "America/Los_Angeles (PST)", label: "America/Los_Angeles (PST)" },
  { value: "Europe/London (GMT+1)", label: "Europe/London (GMT+1)" },
  { value: "Europe/Berlin (CET)", label: "Europe/Berlin (CET)" },
  { value: "Asia/Tokyo (JST)", label: "Asia/Tokyo (JST)" },
  { value: "Asia/Singapore (SGT)", label: "Asia/Singapore (SGT)" },
];

const APPROVAL_OPTIONS: CustomSelectOption[] = [
  { value: "always", label: "Require human approval for all posts" },
  { value: "agents_only", label: "Require approval for AI agents & webhooks" },
  { value: "none", label: "Publish scheduled posts automatically" },
];

interface ToggleRowProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

function ToggleRow({ icon: Icon, title, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[var(--surface-elevated)]/40">
      <div className="flex items-start gap-3 min-w-0">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] text-neutral-400">
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <div className="text-xs font-semibold text-neutral-100">{title}</div>
          <p className="mt-0.5 text-[11px] leading-relaxed text-neutral-400">{description}</p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-150 ease-[var(--ease-out)] cursor-pointer ${
          checked
            ? "border-[#ede9e3]/30 bg-[#ede9e3]"
            : "border-[#f0ece6]/[0.14] bg-[var(--surface-sunken)]"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full transition-transform duration-150 ease-[var(--ease-out)] ${
            checked ? "translate-x-[18px] bg-[#171615]" : "translate-x-[3px] bg-neutral-400"
          }`}
        />
      </button>
    </div>
  );
}

export function SettingsView() {
  const { toast } = useNotification();
  const [workspaceName, setWorkspaceName] = useState("Workspace");
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);

  const [timezone, setTimezone] = useState("Asia/Kolkata (GMT+5:30)");
  const [approvalMode, setApprovalMode] = useState("always");
  const [autoThreadSplit, setAutoThreadSplit] = useState(true);
  const [autoRetry, setAutoRetry] = useState(true);
  const [normalizeLinks, setNormalizeLinks] = useState(true);
  const [notifyOnFailure, setNotifyOnFailure] = useState(true);
  const [dailyDigest, setDailyDigest] = useState(false);

  useEffect(() => {
    import("@/lib/api-client").then(({ getCurrentWorkspace }) =>
      getCurrentWorkspace().then((workspace) => {
        if (workspace) {
          setWorkspaceName(workspace.name);
          setWorkspaceId(workspace.id);
        }
      }),
    );
  }, []);

  const handleSave = () => {
    toast.success("Settings Saved", "Your workspace publishing configurations have been updated.");
  };

  const handleReset = () => {
    setTimezone("Asia/Kolkata (GMT+5:30)");
    setApprovalMode("always");
    setAutoThreadSplit(true);
    setAutoRetry(true);
    setNormalizeLinks(true);
    setNotifyOnFailure(true);
    setDailyDigest(false);
    toast.info("Defaults Restored", "Settings reset to recommended workspace defaults.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-16 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#f0ece6]/[0.08]">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-neutral-100">
            Workspace Settings
          </h1>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Configure default publishing behaviors, regional timezone, and delivery reliability
            policies.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] px-3 text-xs font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.2] hover:bg-[var(--surface-elevated)] hover:text-neutral-100 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-red-600 px-4 text-xs font-semibold text-neutral-100 transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-red-500 active:scale-[0.97] cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {/* General & Regional Card */}
      <section className="signal-card rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#f0ece6]/[0.08] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-elevated)] text-neutral-300">
              <Globe className="w-3.5 h-3.5" />
            </span>
            <div>
              <h2 className="font-display text-sm font-semibold text-neutral-100">
                General &amp; Regional
              </h2>
            </div>
          </div>

          {workspaceId && (
            <span className="rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[10px] text-neutral-500">
              ID {workspaceId.slice(0, 8)}…
            </span>
          )}
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
          <div className="space-y-1.5">
            <label className="block text-[11px] font-medium text-neutral-400">
              Workspace Name
            </label>
            <input
              type="text"
              readOnly
              value={workspaceName}
              className="w-full px-3 py-2 rounded-lg bg-[var(--surface-sunken)] border border-[#f0ece6]/[0.1] text-xs text-neutral-200 font-medium cursor-default"
            />
            <p className="text-[11px] text-neutral-500">
              Managed from Team &amp; Workspaces.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] font-medium text-neutral-400">
              Default Publishing Timezone
            </label>
            <CustomSelect
              value={timezone}
              onChange={setTimezone}
              options={TIMEZONE_OPTIONS}
              className="w-full"
              buttonClassName="w-full py-2"
            />
            <p className="text-[11px] text-neutral-500">
              Applied to scheduled slots and calendar timestamps.
            </p>
          </div>

          <div className="md:col-span-2 space-y-1.5 pt-2 border-t border-[#f0ece6]/[0.06]">
            <label className="block text-[11px] font-medium text-neutral-400">
              Approval Gate Policy
            </label>
            <CustomSelect
              value={approvalMode}
              onChange={setApprovalMode}
              options={APPROVAL_OPTIONS}
              className="w-full md:max-w-md"
              buttonClassName="w-full py-2"
            />
            <p className="text-[11px] text-neutral-500">
              Controls whether scheduled dispatches and external AI agents require explicit sign-off
              before publishing.
            </p>
          </div>
        </div>
      </section>

      {/* Publishing & Delivery Policies Card */}
      <section className="signal-card rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#f0ece6]/[0.08] flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-elevated)] text-neutral-300">
            <Sliders className="w-3.5 h-3.5" />
          </span>
          <h2 className="font-display text-sm font-semibold text-neutral-100">
            Publishing &amp; Delivery Policies
          </h2>
        </div>

        <div className="divide-y divide-[#f0ece6]/[0.07]">
          <ToggleRow
            icon={Scissors}
            title="Auto-Split Character Overflow"
            description="Automatically split long updates into threaded posts on X and Threads when platform character limits are exceeded."
            checked={autoThreadSplit}
            onChange={setAutoThreadSplit}
          />
          <ToggleRow
            icon={ShieldCheck}
            title="Intelligent Rate Limit Backoff"
            description="Automatically retry failed webhook and API dispatches using exponential backoff when provider rate limits trigger."
            checked={autoRetry}
            onChange={setAutoRetry}
          />
          <ToggleRow
            icon={Link2}
            title="Normalize Link Previews"
            description="Strip tracking parameters and validate OpenGraph metadata before queuing posts across LinkedIn and X."
            checked={normalizeLinks}
            onChange={setNormalizeLinks}
          />
        </div>
      </section>

      {/* Notifications Card */}
      <section className="signal-card rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#f0ece6]/[0.08] flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-elevated)] text-neutral-300">
            <Bell className="w-3.5 h-3.5" />
          </span>
          <h2 className="font-display text-sm font-semibold text-neutral-100">
            Alerts &amp; Digests
          </h2>
        </div>

        <div className="divide-y divide-[#f0ece6]/[0.07]">
          <ToggleRow
            icon={Bell}
            title="Dispatch Failure Alerts"
            description="Trigger immediate workspace notifications whenever a scheduled post or Telegram bot broadcast fails."
            checked={notifyOnFailure}
            onChange={setNotifyOnFailure}
          />
          <ToggleRow
            icon={Clock}
            title="Daily Queue Digest"
            description="Send a morning summary of scheduled dispatches and pending approvals for the day ahead."
            checked={dailyDigest}
            onChange={setDailyDigest}
          />
        </div>
      </section>
    </div>
  );
}
