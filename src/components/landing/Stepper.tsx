"use client";

import { motion } from "framer-motion";
import { Lock, Check, Download, TrendingUp } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function Stepper() {
  return (
    <section id="how-it-works" className="py-28 bg-[var(--bg-primary)] relative">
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
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 border border-orange-100 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--brand-orange)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--brand-orange)]" />
            </span>
            <span className="text-xs font-semibold text-[var(--brand-orange)] uppercase tracking-wide">
              Workflow Automatisé
            </span>
          </div>

          <h2 className="heading-2 mb-6">
            De l'URL à la <span className="text-gradient">Stratégie</span>
          </h2>
          <p className="body-large max-w-xl mx-auto">
            Nous avons transformé des semaines de recherche marketing en un processus de 30 secondes. L'IA fait le gros travail, vous récoltez la croissance.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {/* Step 1 */}
          <motion.div
            variants={fadeInUp}
            className="group relative bg-white border border-[var(--border-light)] rounded-3xl p-8 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5 hover:border-orange-100"
          >
            {/* Corner decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110 duration-500" />
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <span className="label text-[var(--text-muted)] group-hover:text-[var(--brand-orange)] transition-colors">
                  Étape 1
                </span>
                <div className="w-11 h-11 rounded-full bg-white border border-[var(--border-light)] shadow-sm flex items-center justify-center text-[var(--text-secondary)] font-bold text-sm group-hover:border-[var(--brand-orange)] group-hover:text-[var(--brand-orange)] transition-colors">
                  1
                </div>
              </div>
              
              <h3 className="heading-3 mb-3">Collez l'URL de votre SaaS</h3>
              <p className="body-small mb-8">
                L'IA analyse votre positionnement, votre audience, vos opportunités SEO et les données publiques de votre SaaS.
              </p>
              
              {/* Visual mockup */}
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 group-hover:bg-white transition-colors duration-300">
                <div className="flex items-center gap-1.5 mb-3">
                  <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-[var(--brand-orange)] transition-colors" />
                  <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-[var(--brand-pink)] transition-colors delay-75" />
                  <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-[var(--brand-magenta)] transition-colors delay-150" />
                </div>
                <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2.5 group-hover:border-orange-200 transition-colors">
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-xs text-slate-400">https://</span>
                  <div className="text-xs text-slate-800 font-medium flex items-center">
                    votresaas.com
                    <span className="w-0.5 h-3 bg-[var(--brand-orange)] ml-0.5 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Step 2 (Featured) */}
          <motion.div
            variants={fadeInUp}
            className="group relative bg-[var(--bg-dark)] rounded-3xl p-8 shadow-2xl shadow-slate-900/20 md:-translate-y-6 border border-slate-800 overflow-hidden"
          >
            {/* Glow */}
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-[var(--brand-orange)] rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <span className="label text-slate-500 group-hover:text-white transition-colors">
                  Étape 2
                </span>
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[var(--brand-orange)] to-[var(--brand-pink)] flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-orange-500/30">
                  2
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
                Obtenez une stratégie prête
              </h3>
              <p className="text-sm text-slate-400 mb-8 leading-relaxed">
                Plan quotidien : chaque jour vous savez quoi, quand, où poster. Épargnez votre temps mental.
              </p>
              
              {/* Visual mockup */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm transform group-hover:translate-x-1 transition-transform duration-500">
                  <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-emerald-400">
                    <Check size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="h-1.5 w-20 bg-white/20 rounded-full group-hover:w-24 transition-all duration-500" />
                    <div className="h-1.5 w-12 bg-white/10 rounded-full mt-1.5" />
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm transform group-hover:translate-x-1 transition-transform duration-500 delay-75">
                  <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-blue-400">
                    <Download size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="h-1.5 w-24 bg-white/20 rounded-full group-hover:w-28 transition-all duration-500" />
                    <div className="h-1.5 w-16 bg-white/10 rounded-full mt-1.5" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            variants={fadeInUp}
            className="group relative bg-white border border-[var(--border-light)] rounded-3xl p-8 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-100"
          >
            {/* Corner decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110 duration-500" />
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-8">
                <span className="label text-[var(--text-muted)] group-hover:text-blue-500 transition-colors">
                  Étape 3
                </span>
                <div className="w-11 h-11 rounded-full bg-white border border-[var(--border-light)] shadow-sm flex items-center justify-center text-[var(--text-secondary)] font-bold text-sm group-hover:border-blue-500 group-hover:text-blue-500 transition-colors">
                  3
                </div>
              </div>
              
              <h3 className="heading-3 mb-3">Exécutez... l'IA scale</h3>
              <p className="body-small mb-8">
                Elle réajuste votre stratégie chaque semaine selon vos KPIs. Votre acquisition tourne en mécanique pure.
              </p>
              
              {/* Visual mockup - Chart */}
              <div className="relative">
                <div className="flex items-end justify-between h-20 pb-0 px-2 border-b border-slate-100 gap-2">
                  {[30, 45, 40, 65, 85].map((h, i) => (
                    <div
                      key={i}
                      className={`w-full rounded-t transition-all duration-500 ease-out ${
                        i === 4
                          ? "bg-[var(--brand-orange)] shadow-[0_0_20px_rgba(239,103,65,0.3)]"
                          : i === 3
                          ? "bg-orange-300"
                          : "bg-slate-100"
                      }`}
                      style={{
                        height: `${h}%`,
                      }}
                    />
                  ))}
                </div>
                {/* Floating badge */}
                <div className="absolute -top-2 right-0 bg-[var(--text-primary)] text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +127%
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

