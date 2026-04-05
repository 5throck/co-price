"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutPanelLeft, User, Mail, Lock, ArrowRight, AlertCircle, Building2 } from "lucide-react";
import Link from "next/link";

export default function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        router.push("/login?registered=true");
      } else {
        const data = await res.json();
        setError(data.message || "Registration failed. This account may already exist.");
      }
    } catch (err) {
      setError("An error occurred during registration. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden bg-[#0a0a0b]">
      {/* Background Glow */}
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/5 rounded-full blur-[140px] animate-pulse" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-500/5 rounded-full blur-[140px] animate-pulse" />

      <div className="w-full max-w-md z-10 animate-slide-up">
        <div className="glass rounded-[2.5rem] p-10 border border-white/5 relative shadow-inner overflow-hidden">
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-blue-500/20">
              <Building2 className="text-white w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase text-center">JOIN THE AIG NETWORK</h1>
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.4em] mt-2 text-center">Expert Simulation Access Request</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 text-xs">Full Legal Name</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="EX: JOHN DOE"
                  required
                  className="input-field py-4 px-6 font-bold placeholder:text-gray-800 uppercase"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 text-xs">Official Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="NAME@COMPANY.COM"
                  required
                  className="input-field py-4 px-6 font-bold placeholder:text-gray-800 uppercase"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1 text-xs">Security Credentials (Password)</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••••••"
                  required
                  className="input-field py-4 px-6 font-bold placeholder:text-gray-800"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 animate-in fade-in zoom-in duration-300">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest leading-relaxed">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-premium w-full py-4 text-xs font-black uppercase tracking-[0.2em] shadow-2xl shadow-blue-500/20 active:scale-95 transition-transform flex items-center justify-center gap-3"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto" />
              ) : (
                <>
                  <span>Request Provisioning</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            Already registered?{" "}
            <Link href="/login" className="text-blue-500 hover:text-blue-400 transition-colors border-b border-blue-500/30">
              Access Your Terminal
            </Link>
          </p>
        </div>
        
        <p className="text-center mt-8 text-[10px] text-gray-600 uppercase tracking-[0.6em] font-black">
          AIG Security Compliance &copy; 2026
        </p>
      </div>
    </main>
  );
}
