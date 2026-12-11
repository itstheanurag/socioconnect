"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  Check,
  CreditCard,
  ExternalLink,
  Loader2,
  Receipt,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useNotification } from "@/context/notification-context";
import {
  cancelSubscription,
  createBillingPortalSession,
  createCheckoutSession,
  getBillingInvoices,
  getSubscription,
  getSubscriptionPlans,
  resumeSubscription,
  type BillingInvoice,
  type SubscriptionPlan,
  type SubscriptionSummary,
} from "@/lib/api-client";

interface WorkspaceBillingCardProps {
  workspaceName: string;
  role: string;
}

const TIER_LABELS: Record<string, string> = {
  free: "Starter Free",
  solo: "Solo Creator",
  creator_pro: "Creator Pro",
  studio: "Studio",
  agency: "Agency",
};

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function formatMoney(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function UsageBar({
  label,
  used,
  max,
  tone,
}: {
  label: string;
  used: number;
  max: number;
  tone: string;
}) {
  const pct = max > 0 ? Math.min(100, Math.round((used / max) * 100)) : 0;
  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-500">
        <span>{label}</span>
        <span className="signal-tabular text-neutral-400">
          {used.toLocaleString()} / {max.toLocaleString()}
        </span>
      </div>
      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-neutral-800">
        <div className={`h-full rounded-full ${tone}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function WorkspaceBillingCard({ workspaceName, role }: WorkspaceBillingCardProps) {
  const { toast } = useNotification();
  const [subscription, setSubscription] = useState<SubscriptionSummary | null>(null);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [invoices, setInvoices] = useState<BillingInvoice[]>([]);
  const [interval, setInterval] = useState<"monthly" | "yearly">("monthly");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);

  const canManage = role === "owner" || role === "admin";

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [nextSubscription, nextPlans] = await Promise.all([
        getSubscription(),
        getSubscriptionPlans().catch(() => []),
      ]);
      setSubscription(nextSubscription);
      setPlans(nextPlans);
      setInterval(nextSubscription.billingInterval);

      if (nextSubscription.hasBillingAccount && (role === "owner" || role === "admin")) {
        setInvoices(await getBillingInvoices().catch(() => []));
      }
    } catch (err) {
      toast.error("Could not load billing", err instanceof Error ? err.message : undefined);
    } finally {
      setLoading(false);
    }
  }, [role, toast]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleCheckout = async (plan: SubscriptionPlan) => {
    setBusy(plan.tier);
    try {
      const session = await createCheckoutSession({ tier: plan.tier, interval });
      window.location.href = session.checkoutUrl;
    } catch (err) {
      toast.error("Checkout unavailable", err instanceof Error ? err.message : undefined);
      setBusy(null);
    }
  };

  const handlePortal = async () => {
    setBusy("portal");
    try {
      const url = await createBillingPortalSession(window.location.href);
      window.location.href = url;
    } catch (err) {
      toast.error("Could not open billing portal", err instanceof Error ? err.message : undefined);
      setBusy(null);
    }
  };

  const handleCancel = async () => {
    setBusy("cancel");
    try {
      await cancelSubscription();
      toast.success("Cancellation scheduled", "The workspace keeps access until the period ends.");
      await load();
    } catch (err) {
      toast.error("Could not cancel", err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(null);
    }
  };

  const handleResume = async () => {
    setBusy("resume");
    try {
      await resumeSubscription();
      toast.success("Plan resumed", "The workspace subscription will renew automatically.");
      await load();
    } catch (err) {
      toast.error("Could not resume", err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(null);
    }
  };

  if (loading) {
    return (
      <div className="signal-card flex items-center justify-center rounded-xl py-16">
        <Loader2 className="h-5 w-5 animate-spin text-neutral-400" />
      </div>
    );
  }

  if (!subscription) {
    return (
      <div className="signal-card rounded-xl p-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-neutral-100">
          <CreditCard className="h-4 w-4 text-neutral-400" />
          Workspace plan
        </h2>
        <p className="mt-2 text-xs text-neutral-400">
          Billing is unavailable for this workspace right now.
        </p>
      </div>
    );
  }

  const activeTier = subscription.tier;
  const paidPlans = plans.filter((plan) => plan.tier !== "free");

  return (
    <div className="signal-card overflow-hidden rounded-xl">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[#f0ece6]/[0.08] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-neutral-400" />
            <h2 className="font-display text-sm font-semibold text-neutral-100">Workspace plan</h2>
            <span className="rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral-400">
              {workspaceName}
            </span>
          </div>
          <p className="mt-1 text-xs text-neutral-500">
            Plan, usage allowances, and billing apply to everyone in this workspace.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {subscription.status}
          </span>
          <span className="rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-200">
            {TIER_LABELS[activeTier] ?? activeTier}
          </span>
        </div>
      </div>

      {/* Current Plan & 3-Column Usage Strip */}
      <div className="border-b border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)]/40 p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-xl font-bold tracking-tight text-neutral-100">
                {TIER_LABELS[activeTier] ?? activeTier}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
                {subscription.billingInterval}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-neutral-500">
              {subscription.cancelAtPeriodEnd
                ? `Cancels on ${formatDate(subscription.currentPeriodEnd)}`
                : `Renews on ${formatDate(subscription.currentPeriodEnd)}`}
            </p>
          </div>

          {canManage && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handlePortal()}
                disabled={busy !== null || !subscription.hasBillingAccount}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-[#f0ece6]/[0.2] hover:text-neutral-100 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                {busy === "portal" ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <ExternalLink className="h-3.5 w-3.5" />
                )}
                Manage billing
              </button>

              {subscription.hasBillingAccount &&
                (subscription.cancelAtPeriodEnd ? (
                  <button
                    type="button"
                    onClick={() => void handleResume()}
                    disabled={busy !== null}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-medium text-neutral-100 transition-colors hover:border-[#f0ece6]/[0.24] disabled:opacity-40 cursor-pointer"
                  >
                    {busy === "resume" ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <RefreshCw className="h-3.5 w-3.5" />
                    )}
                    Resume plan
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleCancel()}
                    disabled={busy !== null}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-medium text-neutral-400 transition-colors hover:border-red-500/30 hover:text-red-300 disabled:opacity-40 cursor-pointer"
                  >
                    {busy === "cancel" ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <X className="h-3.5 w-3.5" />
                    )}
                    Cancel at period end
                  </button>
                ))}
            </div>
          )}
        </div>

        {/* Balanced 3-Column Usage Meters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-card)] p-3.5">
            <UsageBar
              label="Monthly drops"
              used={subscription.usage.monthlyDropsUsed}
              max={subscription.limits.maxMonthlyDrops}
              tone="bg-[#ede9e3]/75"
            />
          </div>
          <div className="rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-card)] p-3.5">
            <UsageBar
              label="AI credits"
              used={subscription.usage.aiCreditsUsed}
              max={subscription.limits.maxAiCredits}
              tone="bg-[#ede9e3]/60"
            />
          </div>
          <div className="rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-card)] p-3.5">
            <UsageBar
              label="Channels"
              used={subscription.usage.channelsUsed}
              max={subscription.limits.maxChannels}
              tone="bg-[#ede9e3]/60"
            />
          </div>
        </div>

        {canManage && invoices.length > 0 && (
          <div className="rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-card)] p-3.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-500">
              <Receipt className="h-3 w-3" /> Recent invoices
            </div>
            <div className="mt-2 divide-y divide-[#f0ece6]/[0.06]">
              {invoices.slice(0, 3).map((invoice) => (
                <a
                  key={invoice.id}
                  href={invoice.hostedInvoiceUrl ?? invoice.invoicePdfUrl ?? "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 py-1.5 text-xs text-neutral-400 transition-colors hover:text-neutral-100"
                >
                  <span className="truncate font-mono text-[11px]">{invoice.invoiceNumber}</span>
                  <span className="signal-tabular shrink-0">
                    {formatMoney(invoice.amountPaidDollars)}{" "}
                    <span className="text-neutral-500">· {invoice.status}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Equal-Height 4-Column Plans Grid */}
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
            <Sparkles className="h-3.5 w-3.5 text-neutral-500" />
            Available plans
          </div>
          <div className="inline-flex rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] p-0.5">
            {(["monthly", "yearly"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setInterval(option)}
                className={`rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  interval === option
                    ? "bg-[var(--surface-elevated)] text-neutral-100"
                    : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 items-stretch">
          {paidPlans.map((plan) => {
            const isCurrent = plan.tier === activeTier;
            const price =
              interval === "yearly" ? plan.yearlyPriceDollars : plan.monthlyPriceDollars;

            return (
              <div
                key={plan.tier}
                className={`rounded-xl border p-4 flex flex-col justify-between gap-4 transition-colors ${
                  isCurrent
                    ? "border-[#f0ece6]/[0.24] bg-[var(--surface-elevated)]"
                    : plan.popular
                      ? "border-[#f0ece6]/[0.18] bg-[var(--surface-sunken)]/80 hover:border-[#f0ece6]/[0.28]"
                      : "border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)]/60 hover:border-[#f0ece6]/[0.18]"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-display text-sm font-semibold text-neutral-100">
                      {plan.name}
                    </span>
                    {plan.popular && (
                      <span className="shrink-0 rounded-md border border-[#f0ece6]/[0.14] bg-[var(--surface-elevated)] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-neutral-200">
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="signal-tabular font-display text-2xl font-bold tracking-tight text-neutral-100">
                    {formatMoney(price)}
                    <span className="font-mono text-[10px] font-normal text-neutral-500">
                      /{interval === "yearly" ? "yr" : "mo"}
                    </span>
                  </div>

                  <p className="text-[11px] leading-relaxed text-neutral-400 line-clamp-2 min-h-[34px]">
                    {plan.description}
                  </p>

                  <div className="pt-2.5 border-t border-[#f0ece6]/[0.07] space-y-1 font-mono text-[10px] text-neutral-400 signal-tabular">
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-500">Drops</span>
                      <span className="text-neutral-200">
                        {plan.limits.maxMonthlyDrops.toLocaleString()}/mo
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-500">AI credits</span>
                      <span className="text-neutral-200">
                        {plan.limits.maxAiCredits.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-500">Team seats</span>
                      <span className="text-neutral-200">{plan.limits.maxTeamMembers}</span>
                    </div>
                  </div>
                </div>

                {canManage ? (
                  isCurrent ? (
                    <div className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#f0ece6]/[0.14] bg-[var(--surface-card)] py-2 font-mono text-[10px] uppercase tracking-wider text-neutral-200">
                      <Check className="h-3 w-3" /> Current plan
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void handleCheckout(plan)}
                      disabled={busy !== null}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors disabled:opacity-40 cursor-pointer ${
                        plan.popular
                          ? "bg-red-600 text-neutral-100 hover:bg-red-500"
                          : "border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] text-neutral-200 hover:border-[#f0ece6]/[0.24] hover:bg-[var(--surface-elevated)] hover:text-neutral-100"
                      }`}
                    >
                      {busy === plan.tier ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      )}
                      Choose {plan.name.split(" ")[0]}
                    </button>
                  )
                ) : null}
              </div>
            );
          })}
        </div>

        {!canManage && (
          <p className="rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] px-3 py-2 text-[11px] text-neutral-500">
            Only workspace owners and admins can change the plan.
          </p>
        )}
      </div>
    </div>
  );
}
