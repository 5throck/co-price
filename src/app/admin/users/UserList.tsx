"use client";

import React, { useState, useTransition } from "react";
import { CheckCircle2, XCircle, Clock, ShieldCheck, Mail, Calendar, Search, ChevronRight } from "lucide-react";
import { updateUserStatusAction, deleteUserAction } from "@/app/actions/admin";
import ConfirmationModal from "@/components/ConfirmationModal";

interface UserWithCounts {
  id: string;
  email: string;
  name: string | null;
  role: string;
  status: string;
  createdAt: Date;
  _count: { companies: number };
  projectCount: number;
}

export default function UserList({ initialUsers, currentUserId }: { initialUsers: UserWithCounts[], currentUserId?: string }) {
  const [users, setUsers] = useState(initialUsers);
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "APPROVED" | "PENDING" | "REJECTED">("ALL");
  const [deleteTarget, setDeleteTarget] = useState<UserWithCounts | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    startTransition(async () => {
      const res = await deleteUserAction(deleteTarget.id);
      if (res.success) {
        setUsers((prev) => prev.filter((u) => u.id !== deleteTarget.id));
        setDeleteTarget(null);
        setDeleteError(null);
      } else {
        setDeleteError(
          res.error === "CANNOT_DELETE_SELF"
            ? "You cannot delete your own account."
            : res.error === "LAST_ADMIN"
              ? "Cannot delete the last remaining admin."
              : "Delete failed."
        );
      }
    });
  };

  const filtered = users.filter((u) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || u.email.toLowerCase().includes(q) || (u.name ?? "").toLowerCase().includes(q);
    const matchesStatus =
      statusFilter === "ALL" ||
      u.status === statusFilter ||
      (statusFilter === "REJECTED" && u.status === "DISABLED");
    return matchesQuery && matchesStatus;
  });

  const handleUpdateStatus = async (userId: string, status: "APPROVED" | "REJECTED" | "DISABLED") => {
    startTransition(async () => {
      const res = await updateUserStatusAction(userId, status);
      if (res.success) {
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, status } : u))
        );
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-3 px-5 py-3 bg-white/5 border border-white/10 rounded-2xl group focus-within:border-blue-500/50 transition-all">
          <Search size={16} className="text-gray-600 group-focus-within:text-blue-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or email..."
            className="bg-transparent border-none outline-none text-xs text-white font-bold placeholder:text-gray-700 w-56 uppercase tracking-widest"
          />
        </div>
        <div className="flex items-center gap-2">
          {(["ALL", "APPROVED", "PENDING", "REJECTED"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2.5 rounded-2xl text-caption font-black uppercase tracking-widest border transition-all ${
                statusFilter === s
                  ? "bg-blue-600/20 border-blue-500/40 text-blue-300"
                  : "bg-white/5 border-white/10 text-gray-500 hover:text-white hover:bg-white/10"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden backdrop-blur-2xl">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/5">
            <th className="p-8 text-label font-black uppercase tracking-[0.2em] text-gray-600">User Identity</th>
            <th className="p-8 text-label font-black uppercase tracking-[0.2em] text-gray-600">Status</th>
            <th className="p-8 text-label font-black uppercase tracking-[0.2em] text-gray-600 text-center">Resources</th>
            <th className="p-8 text-label font-black uppercase tracking-[0.2em] text-gray-600">Registered</th>
            <th className="p-8 text-label font-black uppercase tracking-[0.3em] text-gray-600 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {filtered.length === 0 && (
            <tr>
              <td colSpan={5} className="p-10 text-center text-xs font-black uppercase tracking-widest text-gray-600">
                No users match the current search
              </td>
            </tr>
          )}
          {filtered.map((user) => (
            <tr key={user.id} className="group hover:bg-white/4 transition-all duration-300">
              <td className="p-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 text-white font-black text-xs uppercase group-hover:bg-blue-600/20 group-hover:border-blue-500/30 transition-all">
                    {user.name?.[0] || user.email[0]}
                  </div>
                  <div>
                    <p className="text-sm font-black text-white tracking-tight leading-tight mb-1">{user.name ?? "Anonymous"}</p>
                    <div className="flex items-center gap-2 text-gray-500">
                      <Mail size={12} />
                      <span className="text-label font-bold uppercase tracking-wider">{user.email}</span>
                    </div>
                  </div>
                </div>
              </td>
              <td className="p-8">
                <div className="flex items-center gap-2">
                  {user.status === "APPROVED" ? (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-caption font-black uppercase tracking-widest">
                      <ShieldCheck size={12} />
                      {user.status}
                    </span>
                  ) : user.status === "PENDING" ? (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg text-caption font-black uppercase tracking-widest">
                      <Clock size={12} className="animate-spin-slow" />
                      {user.status}
                    </span>
                  ) : user.status === "DISABLED" || user.status === "REJECTED" ? (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-caption font-black uppercase tracking-widest">
                      <XCircle size={12} />
                      {user.status === "DISABLED" ? "DISABLED" : "REJECTED"}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-500/10 border border-gray-500/20 text-gray-400 rounded-lg text-caption font-black uppercase tracking-widest">
                      <Clock size={12} />
                      {user.status}
                    </span>
                  )}
                </div>
              </td>
              <td className="p-8">
                <div className="flex items-center justify-center gap-6">
                  <div className="text-center group-hover:scale-110 transition-transform">
                    <p className="text-caption font-black text-gray-600 uppercase tracking-widest mb-1">Co</p>
                    <p className="text-lg font-black text-white tabular-nums tracking-tighter">
                      {user._count.companies}
                    </p>
                  </div>
                  <div className="w-px h-6 bg-white/5" />
                  <div className="text-center group-hover:scale-110 transition-transform">
                    <p className="text-caption font-black text-gray-600 uppercase tracking-widest mb-1">Prj</p>
                    <p className="text-lg font-black text-blue-400 tabular-nums tracking-tighter">
                      {user.projectCount}
                    </p>
                  </div>
                </div>
              </td>
              <td className="p-8">
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar size={12} />
                  <span className="text-label font-bold uppercase tracking-widest">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </td>
              <td className="p-8 text-right">
                    {user.id !== currentUserId && (
                  <div className="flex items-center justify-end gap-2">
                    {user.status === "APPROVED" ? (
                      <button
                        disabled={isPending}
                        onClick={() => handleUpdateStatus(user.id, "DISABLED")}
                        className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-500 rounded-xl text-caption font-black uppercase tracking-widest transition-all"
                      >
                        Disable
                      </button>
                    ) : (
                      <button
                        disabled={isPending}
                        onClick={() => handleUpdateStatus(user.id, "APPROVED")}
                        className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-500 rounded-xl text-caption font-black uppercase tracking-widest transition-all"
                      >
                        {user.status === "PENDING" ? "Approve" : "Restore"}
                      </button>
                    )}
                    <button
                      disabled={isPending}
                      onClick={() => { setDeleteError(null); setDeleteTarget(user); }}
                      className="px-4 py-2 bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/40 text-gray-400 hover:text-red-400 rounded-xl text-caption font-black uppercase tracking-widest transition-all"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      <ConfirmationModal
        isOpen={deleteTarget !== null}
        onClose={() => { setDeleteTarget(null); setDeleteError(null); }}
        onConfirm={handleDelete}
        title="Delete User"
        description={
          `Permanently delete ${deleteTarget?.name || deleteTarget?.email}? ` +
          "All associated companies, projects, and simulation data will be removed. This cannot be undone."
        }
        confirmText="Delete Permanently"
        cancelText="Cancel"
        isPending={isPending}
        variant="danger"
      />
      {deleteError && (
        <p className="text-xs font-bold text-red-400">{deleteError}</p>
      )}
    </div>
  );
}
