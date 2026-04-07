import React from "react";
import { getUsersAction } from "@/app/actions/admin";
import UserList from "./UserList";
import { Users, ShieldCheck, Mail, Calendar, Search, Filter } from "lucide-react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function UsersPage() {
  const session = await getServerSession(authOptions);
  const users = await getUsersAction();
  const currentUserId = (session?.user as any)?.id;

  return (
    <div className="p-10 space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter mb-2">
            User Directory
          </h1>
          <p className="text-gray-500 text-sm font-medium tracking-wide">
            Manage access credentials and monitor organizational scaling.
          </p>
        </div>
        
        {/* Search & Filter Mockup */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 px-5 py-3 bg-white/5 border border-white/10 rounded-2xl group focus-within:border-blue-500/50 transition-all">
            <Search size={16} className="text-gray-600 group-focus-within:text-blue-400" />
            <input 
              type="text" 
              placeholder="Search Identity..." 
              className="bg-transparent border-none outline-none text-xs text-white font-bold placeholder:text-gray-700 w-48 uppercase tracking-widest"
            />
          </div>
          <button className="p-3 bg-white/5 border border-white/10 rounded-2xl text-gray-500 hover:text-white hover:bg-white/10 transition-all">
            <Filter size={18} />
          </button>
        </div>
      </header>

      {/* User Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
              { label: "Active Nodes", count: users.filter(u => u.status === 'APPROVED').length, color: 'text-emerald-500' },
              { label: "Pending Verification", count: users.filter(u => u.status === 'PENDING').length, color: 'text-amber-500' },
              { label: "Restricted Access", count: users.filter(u => u.status === 'REJECTED').length, color: 'text-red-500' },
          ].map((stat, idx) => (
              <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-center justify-between backdrop-blur-xl">
                  <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">{stat.label}</p>
                  <p className={`text-2xl font-black ${stat.color} tabular-nums tracking-tighter`}>{stat.count}</p>
              </div>
          ))}
      </div>

      <UserList initialUsers={users} currentUserId={currentUserId} />
      
      {/* Footer / Info */}
      <div className="flex items-center gap-2 p-6 bg-blue-600/5 border border-blue-500/10 rounded-3xl">
        <ShieldCheck size={16} className="text-blue-400" />
        <p className="text-[9px] font-black uppercase tracking-widest text-blue-400/60 leading-relaxed max-w-2xl">
          Internal Control Protocol: Access is granted on a per-user basis. Granting access provides structural authority only. System administrators do not possess decryption authority over user-generated financial simulations.
        </p>
      </div>
    </div>
  );
}
