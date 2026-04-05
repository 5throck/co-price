"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Building2, Factory, Briefcase, ShoppingBag, Cpu, ArrowRight, CheckCircle2, LayoutPanelLeft } from "lucide-react";
import { useI18n } from "@/lib/i18n/I18nContext";

export default function OnboardingForm() {
  const { data: session, status } = useSession();
  const { t } = useI18n();
  const [companyName, setCompanyName] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const industries = [
    { id: "fashion", name: t("industry_fashion"), icon: ShoppingBag, color: "bg-pink-500", desc: t("industry_fashion_desc") },
    { id: "fmcg", name: t("industry_fmcg"), icon: Briefcase, color: "bg-orange-500", desc: t("industry_fmcg_desc") },
    { id: "tech", name: t("industry_tech"), icon: Cpu, color: "bg-blue-500", desc: t("industry_tech_desc") },
    { id: "manufacturing", name: t("industry_mfg"), icon: Factory, color: "bg-purple-500", desc: t("industry_mfg_desc") },
  ];

  if (status === "loading") return <div className="min-h-screen bg-[#0a0a0b] flex items-center justify-center text-white font-black animate-pulse uppercase tracking-[0.4em]">Initializing AIG Engine...</div>;
  if (status === "unauthenticated") {
    router.push("/login");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIndustry) return;
    setLoading(true);

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyName, industry: selectedIndustry }),
      });

      if (res.ok) {
        router.push("/");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden bg-[#0a0a0b]">
      {/* Dynamic Background Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[45%] h-[45%] bg-blue-600/5 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] bg-purple-600/5 rounded-full blur-[120px] animate-pulse" />
      
      <div className="w-full max-w-[800px] z-10 animate-slide-up">
        <div className="glass rounded-[3rem] p-12 border border-white/5 relative shadow-inner overflow-hidden">
          {/* Top Progress Indicator */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-white/5">
             <div className="h-full bg-blue-500 w-[66%] shadow-[0_0_20px_rgba(59,130,246,0.5)]" />
          </div>

          <div className="flex flex-col items-center mb-12">
            <div className="w-16 h-16 glass-accent rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-blue-500/10">
              <LayoutPanelLeft className="text-blue-400 w-8 h-8" />
            </div>
            <h1 className="text-4xl font-black text-white tracking-tight mb-3 text-center uppercase">
               {t("onboarding_welcome", { name: session?.user?.name?.toUpperCase() || "" })}
            </h1>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em] text-center">
               {t("onboarding_subtitle")}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-12">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-2 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-500" /> {t("onboarding_company_label")}
              </label>
              <div className="relative group">
                <input
                  type="text"
                  placeholder={t("onboarding_company_placeholder")}
                  required
                  className="input-field text-xl py-6 px-8 tracking-tight font-black placeholder:text-gray-800 placeholder:uppercase placeholder:text-[10px]"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-6">
              <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] ml-2 flex items-center gap-2">
                <Factory className="w-4 h-4 text-blue-500" /> {t("onboarding_industry_label")}
              </label>
              <div className="grid grid-cols-2 gap-4">
                {industries.map((inst) => (
                  <button
                    key={inst.id}
                    type="button"
                    onClick={() => setSelectedIndustry(inst.id)}
                    className={`group flex flex-col gap-4 p-6 rounded-[2rem] border-2 transition-all text-left relative overflow-hidden ${
                      selectedIndustry === inst.id
                        ? "border-blue-500 bg-blue-500/5 shadow-2xl shadow-blue-500/10"
                        : "border-white/5 bg-white/5 hover:border-white/10 hover:bg-white/[0.08]"
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${inst.color} shadow-lg shadow-black/20`}>
                      <inst.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-black text-lg text-white mb-1 uppercase tracking-tight">{inst.name}</div>
                      <div className="text-[10px] text-gray-600 font-bold leading-relaxed uppercase tracking-widest">{inst.desc}</div>
                    </div>
                    {selectedIndustry === inst.id && (
                      <div className="absolute top-4 right-4">
                        <CheckCircle2 className="w-5 h-5 text-blue-500" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !selectedIndustry || !companyName}
              className="btn-premium w-full !rounded-[2rem] py-6 text-lg font-black shadow-2xl shadow-blue-500/20 flex items-center justify-center gap-3 active:scale-95 transition-transform"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span className="uppercase tracking-[0.2em]">{t("onboarding_init_btn")}</span>
                  <ArrowRight className="w-6 h-6 text-blue-400" />
                </>
              )}
            </button>
          </form>
        </div>
        
        <p className="text-center mt-10 text-[10px] text-gray-600 uppercase tracking-[0.6em] font-black">
          AIG (Agent Intelligence Group) Certified Engine &copy; 2026
        </p>
      </div>
    </main>
  );
}
