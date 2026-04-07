"use client";

import React, { useState, useTransition } from "react";
import { CheckCircle2, XCircle, Clock, ShieldCheck, Mail, Calendar, Building2, GitFork, ChevronRight } from "lucide-react";
import { updateUserStatusAction } from "@/app/actions/admin";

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
    <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden backdrop-blur-2xl">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/5">
            <th className="p-8 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">User Identity</th>
            <th className="p-8 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Status</th>
            <th className="p-8 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 text-center">Resources</th>
            <th className="p-8 text-[10px] font-black uppercase tracking-[0.2em] text-gray-600">Registered</th>
            <th className="p-8 text-[10px] font-black uppercase tracking-[0.3em] text-gray-600 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {users.map((user) => (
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
                      <span className="text-[10px] font-bold uppercase tracking-wider">{user.email}</span>
                    </div>
                  </div>
                </div>
              </td>
              <td className="p-8">
                <div className="flex items-center gap-2">
                  {user.status === "APPROVED" ? (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-[9px] font-black uppercase tracking-widest">
                      <ShieldCheck size={12} />
                      {user.status}
                    </span>
                  ) : user.status === "PENDING" ? (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-lg text-[9px] font-black uppercase tracking-widest">
                      <Clock size={12} className="animate-spin-slow" />
                      {user.status}
                    </span>
                  ) : user.status === "DISABLED" || user.status === "REJECTED" ? (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-[9px] font-black uppercase tracking-widest">
                      <XCircle size={12} />
                      {user.status === "DISABLED" ? "DISABLED" : "REJECTED"}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-500/10 border border-gray-500/20 text-gray-400 rounded-lg text-[9px] font-black uppercase tracking-widest">
                      <Clock size={12} />
                      {user.status}
                    </span>
                  )}
                </div>
              </td>
              <td className="p-8">
                <div className="flex items-center justify-center gap-6">
                  <div className="text-center group-hover:scale-110 transition-transform">
                    <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest mb-1">Co</p>
                    <p className="text-lg font-black text-white tabular-nums tracking-tighter">
                      {user._count.companies}
                    </p>
                  </div>
                  <div className="w-px h-6 bg-white/5" />
                  <div className="text-center group-hover:scale-110 transition-transform">
                    <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest mb-1">Prj</p>
                    <p className="text-lg font-black text-blue-400 tabular-nums tracking-tighter">
                      {user.projectCount}
                    </p>
                  </div>
                </div>
              </td>
              <td className="p-8">
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar size={12} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">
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
                        className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-500 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all"
                      >
                        Disable
                      </button>
                    ) : (
                      <button
                        disabled={isPending}
                        onClick={() => handleUpdateStatus(user.id, "APPROVED")}
                        className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-500 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all"
                      >
                        {user.status === "PENDING" ? "Approve" : "Restore"}
                      </button>
                    )}
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
