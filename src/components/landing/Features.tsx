"use client";

import { motion } from "framer-motion";
import { Calendar, Copy, Play, TrendingUp, Instagram } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function Features() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="heading-2 mb-4">
            Votre nouveau <span className="text-gradient">cerveau marketing.</span>
          </h2>
          <p className="body-large max-w-xl mx-auto">
            Fini les documents PDF illisibles. OrgAnic AI génère des assets prêts à l'emploi, formatés pour l'action immédiate.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          variants={fadeInUp}
          className="bg-slate-50 border border-[var(--border-light)] rounded-3xl p-6 md:p-10 overflow-hidden"
        >
          <div className="grid lg:grid-cols-12 gap-6">
            {/* Left: Calendar/Plan */}
            <div className="lg:col-span-5 bg-white border border-slate-100 rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[var(--text-muted)]" />
                  <h4 className="font-semibold text-[var(--text-primary)] text-sm">Plan Organique Semaine 1</h4>
                </div>
                <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full font-medium">
                  Actif
                </span>
              </div>
              
              <div className="space-y-4">
                {[
                  { time: "09:00", task: "Publier Thread \"5 Myths SaaS\"", highlight: false },
                  { time: "14:30", task: "Engager avec 5 leaders niche", highlight: false },
                  { time: "18:00", task: "Story Instagram (BTS)", highlight: true, icon: Instagram },
                  { time: "J+1", task: "", highlight: false, future: true },
                ].map((item, i) => (
                  <div key={i} className={`flex gap-4 ${item.future ? "opacity-40" : ""}`}>
                    <span className="text-xs font-mono text-[var(--text-muted)] mt-1 w-12">{item.time}</span>
                    <div className="flex-1">
                      {item.task ? (
                        <div
                          className={`h-9 rounded-lg px-3 flex items-center justify-between text-xs font-medium ${
                            item.highlight
                              ? "bg-orange-50 border border-orange-100 text-[var(--brand-orange)]"
                              : "bg-slate-50 border border-slate-100 text-[var(--text-secondary)]"
                          }`}
                        >
                          {item.task}
                          {item.icon && <item.icon className="w-3.5 h-3.5 opacity-70" />}
                        </div>
                      ) : (
                        <div className="h-9 bg-slate-50 border border-slate-100 rounded-lg" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Script + Video Assets */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Script Card */}
              <div className="bg-[var(--bg-dark)] rounded-2xl shadow-lg p-6 relative overflow-hidden group">
                {/* Glow */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-[var(--brand-orange)] rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4 text-slate-400">
                    <span className="text-xs uppercase tracking-wide font-medium">Scripts de posts</span>
                    <div className="flex gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-slate-800 text-[10px] text-slate-300">#Growth</span>
                      <span className="px-2.5 py-1 rounded-full bg-slate-800 text-[10px] text-slate-300">#SaaS</span>
                    </div>
                  </div>
                  <div className="space-y-2 mb-6">
                    <div className="h-2 w-full bg-slate-800 rounded-full" />
                    <div className="h-2 w-5/6 bg-slate-800 rounded-full" />
                    <div className="h-2 w-4/6 bg-slate-800 rounded-full" />
                  </div>
                  <button className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-xs font-medium transition-colors">
                    <Copy className="w-3.5 h-3.5" />
                    Copier le script
                  </button>
                </div>
              </div>

              {/* Video Ideas & KPI */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <h5 className="text-xs font-semibold text-[var(--text-secondary)] mb-3">Idées vidéos courtes</h5>
                  <div className="aspect-video bg-slate-100 rounded-xl flex items-center justify-center relative overflow-hidden group cursor-pointer">
                    <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors" />
                    <div className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-slate-900 text-slate-900 ml-0.5" />
                    </div>
                  </div>
                </div>
                
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between">
                  <div>
                    <h5 className="text-xs font-semibold text-[var(--text-secondary)] mb-1">KPIs Potentiels</h5>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-[var(--brand-orange)]" />
                      <span className="text-2xl font-bold text-[var(--brand-orange)]">+420%</span>
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)] mt-1">Projection d'impressions</p>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
                    <div className="bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)] h-full w-[70%] rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

