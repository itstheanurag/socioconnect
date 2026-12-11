"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Building2,
  Check,
  Copy,
  Crown,
  Loader2,
  Mail,
  Plus,
  Shield,
  Trash2,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { useNotification } from "@/context/notification-context";
import { CustomSelect } from "@/component/dashboard/ui/custom-select";
import {
  createWorkspace,
  deleteWorkspaceInvite,
  getCurrentWorkspace,
  getWorkspaceInvites,
  getWorkspaceMembers,
  getWorkspaces,
  inviteWorkspaceMember,
  removeWorkspaceMember,
  switchWorkspace,
  updateWorkspaceMemberRole,
  type WorkspaceInviteSummary,
  type WorkspaceMemberSummary,
  type WorkspaceSummary,
} from "@/lib/api-client";
import { WorkspaceBillingCard } from "./workspace-billing-card";

function initials(firstName: string, lastName: string | null): string {
  return `${firstName?.[0] ?? ""}${lastName?.[0] ?? ""}`.toUpperCase() || "?";
}

function roleIcon(role: string) {
  if (role === "owner") return Crown;
  if (role === "admin") return Shield;
  return Users;
}

function roleTone(role: string): string {
  if (role === "owner") return "border-amber-500/25 bg-amber-500/10 text-amber-200";
  if (role === "admin") return "border-sky-500/25 bg-sky-500/10 text-sky-200";
  return "border-neutral-700 bg-neutral-800 text-neutral-300";
}

export function TeamView() {
  const { toast } = useNotification();
  const [workspaces, setWorkspaces] = useState<WorkspaceSummary[]>([]);
  const [current, setCurrent] = useState<WorkspaceSummary | null>(null);
  const [members, setMembers] = useState<WorkspaceMemberSummary[]>([]);
  const [invites, setInvites] = useState<WorkspaceInviteSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<"admin" | "member">("member");
  const [acceptUrl, setAcceptUrl] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [nextWorkspaces, nextCurrent] = await Promise.all([
        getWorkspaces(),
        getCurrentWorkspace(),
      ]);
      setWorkspaces(nextWorkspaces);
      setCurrent(nextCurrent);

      if (nextCurrent) {
        const [nextMembers, nextInvites] = await Promise.all([
          getWorkspaceMembers(nextCurrent.id),
          getWorkspaceInvites(nextCurrent.id).catch(() => []),
        ]);
        setMembers(nextMembers);
        setInvites(nextInvites);
      }
    } catch (err) {
      toast.error("Could not load workspace", err instanceof Error ? err.message : undefined);
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    void load();
  }, [load]);

  const currentRole = current?.role ?? "member";
  const canManage = currentRole === "owner" || currentRole === "admin";

  const handleSwitch = async (workspace: WorkspaceSummary) => {
    if (workspace.id === current?.id) return;
    setBusy(workspace.id);
    try {
      await switchWorkspace(workspace.id);
      toast.success("Workspace switched", `Now using ${workspace.name}.`);
      window.location.reload();
    } catch (err) {
      toast.error("Switch failed", err instanceof Error ? err.message : undefined);
      setBusy(null);
    }
  };

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    if (newName.trim().length < 2) return;
    setBusy("create");
    try {
      const workspace = await createWorkspace(newName.trim());
      await switchWorkspace(workspace.id);
      toast.success("Workspace created", `${workspace.name} is ready.`);
      window.location.reload();
    } catch (err) {
      toast.error("Create failed", err instanceof Error ? err.message : undefined);
      setBusy(null);
    }
  };

  const handleInvite = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!current || !inviteEmail.trim()) return;
    setBusy("invite");
    try {
      const created = await inviteWorkspaceMember(current.id, {
        email: inviteEmail.trim(),
        role: inviteRole,
      });
      setAcceptUrl(created.acceptUrl);
      setInviteEmail("");
      toast.success("Invitation created", "Copy the invite link and send it to them.");
      const nextInvites = await getWorkspaceInvites(current.id);
      setInvites(nextInvites);
    } catch (err) {
      toast.error("Invite failed", err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(null);
    }
  };

  const handleRole = async (member: WorkspaceMemberSummary, role: "admin" | "member") => {
    if (!current) return;
    setBusy(member.userId);
    try {
      await updateWorkspaceMemberRole(current.id, member.userId, role);
      setMembers((previous) =>
        previous.map((item) => (item.userId === member.userId ? { ...item, role } : item)),
      );
      toast.success("Role updated", `${member.email} is now ${role}.`);
    } catch (err) {
      toast.error("Role update failed", err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(null);
    }
  };

  const handleRemove = async (member: WorkspaceMemberSummary) => {
    if (!current) return;
    if (!window.confirm(`Remove ${member.email} from this workspace?`)) return;
    setBusy(member.userId);
    try {
      await removeWorkspaceMember(current.id, member.userId);
      setMembers((previous) => previous.filter((item) => item.userId !== member.userId));
      toast.success("Member removed", member.email);
    } catch (err) {
      toast.error("Remove failed", err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(null);
    }
  };

  const handleRevokeInvite = async (invite: WorkspaceInviteSummary) => {
    if (!current) return;
    setBusy(invite.id);
    try {
      await deleteWorkspaceInvite(current.id, invite.id);
      setInvites((previous) => previous.filter((item) => item.id !== invite.id));
      toast.success("Invitation revoked", invite.email);
    } catch (err) {
      toast.error("Revoke failed", err instanceof Error ? err.message : undefined);
    } finally {
      setBusy(null);
    }
  };

  const copy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success("Copied", `${label} copied.`);
    } catch {
      toast.error("Copy failed", "Copy it manually.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center signal-card rounded-3xl py-24">
        <Loader2 className="h-5 w-5 animate-spin text-rose-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-16">
      <div className="flex flex-col gap-4 border-b border-[#f0ece6]/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-[-0.02em] text-neutral-100 sm:text-3xl">
            Team &amp; Workspaces
          </h1>
          <p className="mt-1 max-w-2xl text-xs text-neutral-400 sm:text-sm">
            Switch between personal and team workspaces, invite collaborators, and manage roles. API
            keys and agent grants stay scoped to one workspace.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-red-600 px-4 text-xs font-semibold text-neutral-100 transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-red-500 active:scale-[0.97] cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          New workspace
        </button>
      </div>

      <WorkspaceBillingCard workspaceName={current?.name ?? "Workspace"} role={currentRole} />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 items-start">
        <div className="signal-card rounded-xl p-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-neutral-100">
              <Building2 className="h-4 w-4 text-neutral-400" />
              Your workspaces
            </h2>
            <span className="rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[10px] text-neutral-400 signal-tabular">
              {workspaces.length}
            </span>
          </div>
          <div className="mt-3.5 space-y-2">
            {workspaces.map((workspace) => {
              const active = workspace.id === current?.id;
              const RoleIcon = roleIcon(workspace.role);
              return (
                <button
                  key={workspace.id}
                  type="button"
                  onClick={() => void handleSwitch(workspace)}
                  disabled={active || busy === workspace.id}
                  className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3 text-left transition-colors ${
                    active
                      ? "border-[#f0ece6]/[0.18] bg-[var(--surface-elevated)]"
                      : "border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] hover:border-[#f0ece6]/[0.16]"
                  } ${active ? "cursor-default" : "cursor-pointer"}`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] text-xs font-bold text-neutral-200">
                      {workspace.name.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="truncate text-xs font-semibold text-neutral-100">
                          {workspace.name}
                        </span>
                        {workspace.isPersonal && (
                          <span className="rounded-md border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] px-1.5 py-0.5 font-mono text-[8px] uppercase text-neutral-400">
                            personal
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1 font-mono text-[10px] text-neutral-500">
                        <RoleIcon className="h-3 w-3" />
                        {workspace.role}
                      </span>
                    </span>
                  </span>
                  {active ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#f0ece6]/[0.12] bg-[var(--surface-card)] px-2 py-1 text-[9px] font-mono uppercase text-neutral-200">
                      <Check className="h-3 w-3 text-emerald-400" /> Active
                    </span>
                  ) : busy === workspace.id ? (
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-neutral-400" />
                  ) : (
                    <span className="shrink-0 text-[10px] font-mono text-neutral-400">
                      Switch
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="signal-card rounded-xl p-5">
          <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-neutral-100">
            <Shield className="h-4 w-4 text-neutral-400" />
            Current access
          </h2>
          <div className="mt-3.5 rounded-lg border border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)] p-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-neutral-100">
                {current?.name ?? "—"}
              </div>
              <span className="font-mono text-[10px] text-neutral-500">
                ID {current?.id?.slice(0, 8)}…
              </span>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 rounded-md border border-[#f0ece6]/[0.1] bg-[var(--surface-card)] px-2 py-0.5 font-mono text-[9px] uppercase text-neutral-200">
              {currentRole}
            </span>
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-neutral-500">
            Owners manage roles, invites, and billing. Admins manage members. Switching updates the
            active workspace for the dashboard, API keys, and agents.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 items-start">
        {/* Members & Pending Invitations unified card */}
        <div className="signal-card rounded-xl overflow-hidden">
          <div className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-neutral-100">
                <Users className="h-4 w-4 text-neutral-400" />
                Members
              </h2>
              <span className="rounded-md border border-[#f0ece6]/[0.09] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[10px] text-neutral-400 signal-tabular">
                {members.length}
              </span>
            </div>

            <div className="mt-3.5 divide-y divide-[#f0ece6]/[0.07]">
              {members.map((member) => {
                const RoleIcon = roleIcon(member.role);
                return (
                  <div
                    key={member.userId}
                    className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] text-[10px] font-bold text-neutral-200">
                        {initials(member.firstName, member.lastName)}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-neutral-100">
                          {member.firstName} {member.lastName ?? ""}
                        </div>
                        <div className="truncate font-mono text-[10px] text-neutral-500">
                          {member.email}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {member.role === "owner" ? (
                        <span className="inline-flex items-center gap-1 rounded-md border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[9px] uppercase text-neutral-300">
                          <RoleIcon className="h-3 w-3 text-neutral-400" /> owner
                        </span>
                      ) : canManage && currentRole === "owner" ? (
                        <CustomSelect
                          value={member.role}
                          onChange={(val) => void handleRole(member, val as "admin" | "member")}
                          disabled={busy === member.userId}
                          className="w-28"
                          buttonClassName="py-1 px-2.5 text-[11px]"
                          options={[
                            { value: "member", label: "Member" },
                            { value: "admin", label: "Admin" },
                          ]}
                        />
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] px-2 py-0.5 font-mono text-[9px] uppercase text-neutral-300">
                          {member.role}
                        </span>
                      )}

                      {canManage && member.role !== "owner" && (
                        <button
                          type="button"
                          onClick={() => void handleRemove(member)}
                          disabled={busy === member.userId}
                          className="rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-[var(--surface-elevated)] hover:text-red-400 disabled:opacity-40 cursor-pointer"
                          title="Remove member"
                        >
                          {busy === member.userId ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <Trash2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Docked Pending Invitations Section */}
          <div className="border-t border-[#f0ece6]/[0.08] bg-[var(--surface-sunken)]/50 px-5 py-3.5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-400">
                <Mail className="h-3 w-3 text-neutral-500" />
                Pending invitations
              </h3>
              <span className="font-mono text-[10px] text-neutral-500 signal-tabular">
                {invites.length}
              </span>
            </div>
            {invites.length === 0 ? (
              <p className="mt-2 text-[11px] text-neutral-500">No pending invitations.</p>
            ) : (
              <div className="mt-2 divide-y divide-[#f0ece6]/[0.06]">
                {invites.map((invite) => (
                  <div key={invite.id} className="flex items-center justify-between gap-2 py-2">
                    <div className="min-w-0">
                      <div className="truncate text-xs text-neutral-200">{invite.email}</div>
                      <div className="font-mono text-[9px] uppercase text-neutral-500">
                        {invite.role} · expires {new Date(invite.expiresAt).toLocaleDateString()}
                      </div>
                    </div>
                    {canManage && (
                      <button
                        type="button"
                        onClick={() => void handleRevokeInvite(invite)}
                        className="rounded-md p-1.5 text-neutral-500 hover:bg-[var(--surface-elevated)] hover:text-red-400 cursor-pointer"
                        title="Revoke invite"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Invite a Member Card */}
        {canManage && (
          <div className="signal-card rounded-xl p-5">
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-neutral-100">
              <UserPlus className="h-4 w-4 text-neutral-400" />
              Invite a member
            </h2>
            <form onSubmit={handleInvite} className="mt-3.5 space-y-3">
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" />
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(event) => setInviteEmail(event.target.value)}
                  placeholder="teammate@company.com"
                  className="w-full rounded-lg border border-[#f0ece6]/[0.1] bg-[var(--surface-sunken)] pl-9 pr-3 py-2 text-xs text-neutral-100 placeholder:text-neutral-500 transition-colors hover:border-[#f0ece6]/[0.2] focus:border-[#f0ece6]/[0.32] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <CustomSelect
                  value={inviteRole}
                  onChange={(val) => setInviteRole(val as "admin" | "member")}
                  className="flex-1"
                  options={[
                    { value: "member", label: "Member" },
                    ...(currentRole === "owner" ? [{ value: "admin", label: "Admin" }] : []),
                  ]}
                />
                <button
                  type="submit"
                  disabled={busy === "invite"}
                  className="inline-flex h-[34px] shrink-0 items-center gap-1.5 rounded-lg bg-red-600 px-4 text-xs font-semibold text-neutral-100 transition-colors hover:bg-red-500 disabled:opacity-60 cursor-pointer"
                >
                  {busy === "invite" ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <UserPlus className="h-3.5 w-3.5" />
                  )}
                  Invite
                </button>
              </div>
            </form>

            {acceptUrl && (
              <div className="mt-3 rounded-lg border border-[#f0ece6]/[0.12] bg-[var(--surface-sunken)] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase text-neutral-300">
                    Invite link
                  </span>
                  <button
                    type="button"
                    onClick={() => void copy(acceptUrl, "Invite link")}
                    className="rounded-md p-1 text-neutral-400 hover:bg-[var(--surface-elevated)] hover:text-neutral-100 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
                <code className="mt-1 block truncate font-mono text-[10px] text-neutral-300">
                  {acceptUrl}
                </code>
              </div>
            )}

            <p className="mt-3 text-[11px] leading-relaxed text-neutral-500">
              Copy the generated link and send it directly. Invites expire after 7 days and must be
              accepted with the invited email address.
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {createOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm"
            onClick={() => setCreateOpen(false)}
          >
            <motion.form
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              onSubmit={handleCreate}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-neutral-800 bg-neutral-950 p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-neutral-100">
                    Create workspace
                  </h3>
                  <p className="mt-1 text-[11px] text-neutral-400">
                    Team workspaces keep accounts, posts, keys, and usage separate.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <input
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
                placeholder="Acme Content Team"
                className="mt-4 w-full rounded-xl border border-neutral-800 bg-neutral-900 px-3.5 py-2.5 text-sm text-neutral-100 placeholder:text-neutral-600 focus:border-rose-500/50 focus:outline-hidden"
                autoFocus
              />
              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCreateOpen(false)}
                  className="rounded-xl border border-neutral-800 px-4 py-2 text-xs text-neutral-300 hover:bg-neutral-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={busy === "create" || newName.trim().length < 2}
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-500 disabled:opacity-60"
                >
                  {busy === "create" && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Create
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
