"use client";

import { motion } from "framer-motion";
import { Globe, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const [url, setUrl] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/signup");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-50/50 via-pink-50/30 to-transparent" />
      
      {/* Grid pattern with radial fade */}
      <div className="absolute inset-0 bg-grid-fade" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[var(--border-light)] shadow-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--brand-orange)]" />
          <span className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider">
            Déjà utilisé par +1,200 founders & makers
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[2rem] sm:text-[2.5rem] md:text-[3rem] lg:text-[3.5rem] font-semibold text-[var(--text-primary)] leading-[1.15] tracking-tight mx-auto mb-6"
        >
          <span className="whitespace-nowrap">Votre partenaire IA qui scale votre SaaS</span>
          <br />
          <span className="whitespace-nowrap">en <span className="text-gradient">marketing organique, à votre place.</span></span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          L'IA analyse votre produit, vos features, votre marché, vos concurrents
          et les tendances qui convertissent en temps réel pour créer une
          stratégie organique ciblant votre client idéal.
        </motion.p>

        {/* CTA Input Group */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto mb-4"
        >
          <div className="flex flex-col sm:flex-row items-center gap-3 p-1.5 bg-white rounded-full border border-[var(--border-light)] shadow-lg shadow-slate-200/50">
            <div className="flex items-center gap-3 w-full pl-4">
              <Globe className="w-5 h-5 text-[var(--text-muted)] shrink-0" />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="votre-produit.com"
                className="w-full bg-transparent border-none outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm py-3"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto whitespace-nowrap bg-[var(--text-primary)] hover:bg-slate-800 text-white px-6 py-3 rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2"
            >
              Générer ma stratégie maintenant
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.form>

        {/* Trust indicators */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-xs text-[var(--text-muted)]"
        >
          Aucune carte requise pour l'analyse • Résultats en 30s
        </motion.p>
      </div>
    </section>
  );
}
