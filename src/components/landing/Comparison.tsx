"use client";

import { motion } from "framer-motion";
import { Shuffle, Cpu, X, Check, TrendingDown, TrendingUp, Target, Sparkles } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function Comparison() {
  return (
    <section className="py-28 bg-white relative overflow-hidden">
      {/* Subtle top border */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[var(--border-light)] to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
          className="text-center mb-20"
        >
          <h2 className="heading-2 mb-6">
            Ne jouez plus aux dés avec votre{" "}
            <span className="text-gradient">croissance.</span>
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            Arrêtez de publier au hasard : alignez vos idées, votre différenciation et votre exécution pour générer des résultats mesurables.
          </p>
        </motion.div>

        {/* Comparison Cards */}
        <div className="relative grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* VS Badge */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white rounded-full items-center justify-center shadow-xl border border-[var(--border-light)] text-sm font-bold text-[var(--text-muted)]">
            VS
          </div>

          {/* Old Way Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            variants={fadeInUp}
            className="group relative bg-[#F9FAFB] border border-[var(--border-light)] rounded-3xl p-8 lg:p-10 overflow-hidden"
          >
            {/* Grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000006_1px,transparent_1px),linear-gradient(to_bottom,#00000006_1px,transparent_1px)] bg-[size:20px_20px]" />
            
            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-slate-200/80 rounded-xl text-slate-500">
                  <Shuffle size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">Méthode Traditionnelle</h3>
                  <p className="text-sm text-[var(--text-muted)]">Intuition & Hasard</p>
                </div>
              </div>

              {/* Visual chaos mockup */}
              <div className="relative h-64 mb-8">
                {/* Scattered cards */}
                <motion.div
                  className="absolute top-4 left-2 w-44 bg-white p-3 rounded-xl shadow-sm border border-[var(--border-light)] rotate-[-6deg]"
                  whileHover={{ rotate: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-red-400" />
                    <div className="h-1.5 w-14 bg-slate-200 rounded-full" />
                  </div>
                  <div className="space-y-1">
                    <div className="h-1.5 w-full bg-slate-100 rounded-full" />
                    <div className="h-1.5 w-3/4 bg-slate-100 rounded-full" />
                  </div>
                </motion.div>

                <motion.div
                  className="absolute top-12 right-4 w-36 bg-white p-3 rounded-xl shadow-sm border border-[var(--border-light)] rotate-[4deg]"
                  whileHover={{ rotate: 6, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-[10px] text-slate-400 font-mono mb-1">Post Idea #42</div>
                  <div className="text-xs text-slate-500 font-medium line-through decoration-red-400">Viral LinkedIn??</div>
                </motion.div>

                <motion.div
                  className="absolute bottom-4 left-6 w-48 bg-white p-4 rounded-xl shadow-md border border-[var(--border-light)] rotate-[-2deg] z-10"
                  whileHover={{ rotate: 0, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Stats</span>
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  </div>
                  <div className="flex items-end justify-between gap-1 h-12">
                    {[60, 40, 50, 30, 45].map((h, i) => (
                      <div
                        key={i}
                        className={`w-full rounded-sm ${i === 3 ? 'bg-red-200' : 'bg-slate-100'}`}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Pain points */}
              <ul className="space-y-3">
                {[
                  "Vous perdez des heures à trouver des idées.",
                  "Contenu incohérent avec votre audience.",
                  "Aucune croissance prévisible.",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                    <X className="w-4 h-4 text-slate-300 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* New Way Card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            variants={fadeInUp}
            className="group relative bg-[var(--bg-dark)] rounded-3xl p-8 lg:p-10 overflow-hidden shadow-2xl"
          >
            {/* Glow effects */}
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-[var(--brand-orange)] rounded-full blur-[120px] opacity-20" />
            <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-[var(--brand-pink)] rounded-full blur-[120px] opacity-15" />
            
            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-white/10 rounded-xl text-white border border-white/10">
                  <Cpu size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">L'Approche OrgAnic AI</h3>
                  <p className="text-sm text-slate-400">Systémique & Data-driven</p>
                </div>
              </div>

              {/* Dashboard mockup */}
              <div className="relative h-64 mb-8 flex items-center justify-center">
                <motion.div
                  className="w-full bg-[var(--bg-dark-elevated)] backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Window dots */}
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      LIVE ANALYSIS
                    </span>
                  </div>
                  
                  {/* Content rows */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400">
                          <Target size={14} />
                        </div>
                        <div>
                          <div className="text-xs text-white font-medium">Cible Identifiée</div>
                          <div className="text-[10px] text-slate-500">SaaS Founders (Seed)</div>
                        </div>
                      </div>
                      <Check className="w-4 h-4 text-emerald-500" />
                    </div>
                    
                    <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                      <div className="flex items-center gap-3">
                        <div className="bg-purple-500/20 p-2 rounded-lg text-purple-400">
                          <Sparkles size={14} />
                        </div>
                        <div>
                          <div className="text-xs text-white font-medium">Stratégie Générée</div>
                          <div className="text-[10px] text-slate-500">30 jours de contenu</div>
                        </div>
                      </div>
                      <Check className="w-4 h-4 text-emerald-500" />
                    </div>
                  </div>
                </motion.div>

                {/* Floating badge */}
                <motion.div
                  className="absolute -right-2 top-6 bg-gradient-to-r from-emerald-500 to-emerald-400 text-white px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 rotate-[6deg]"
                  initial={{ rotate: 6 }}
                  whileHover={{ rotate: 10, scale: 1.05 }}
                >
                  <TrendingUp className="w-3 h-3" />
                  <span className="text-[11px] font-bold">+127% Leads</span>
                </motion.div>
              </div>

              {/* Benefits */}
              <ul className="space-y-3">
                {[
                  "Analyse de marché en temps réel.",
                  "Contenus optimisés pour votre ICP.",
                  "Exécution fluide et croissance mesurable.",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                    <div className="p-0.5 rounded-full bg-emerald-500/20">
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    </div>
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

