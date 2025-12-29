"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function FinalCTA() {
  const [url, setUrl] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/signup");
  };

  return (
    <section className="py-28 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/80 via-white to-pink-50/60" />
      
      {/* Glow orbs */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-[var(--brand-orange)] opacity-[0.06] blur-[100px] rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-[var(--brand-pink)] opacity-[0.05] blur-[80px] rounded-full" />
      
      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--border-light)] to-transparent" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
        >
          <h2 className="heading-1 mb-6">
            Prêt à dominer votre niche{" "}
            <span className="text-gradient">dès aujourd'hui ?</span>
          </h2>
          <p className="body-large mb-10 max-w-2xl mx-auto">
            Arrêtez de poster dans le vide. Laissez l'IA construire la stratégie qui transformera votre audience en clients.
          </p>

          {/* CTA Form */}
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto mb-6">
            <div className="flex flex-col sm:flex-row items-center gap-3 p-2 bg-white rounded-2xl border border-[var(--border-light)] shadow-xl shadow-slate-200/50">
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="votre-produit.com"
                className="flex-1 w-full bg-transparent border-none outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-base py-3 px-4"
              />
              <button
                type="submit"
                className="w-full sm:w-auto whitespace-nowrap btn btn-gradient !rounded-xl flex items-center gap-2 group"
              >
                Générer
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </form>

          <p className="text-sm text-[var(--text-muted)]">
            Essai gratuit sans carte bancaire • Annulable à tout moment
          </p>
        </motion.div>
      </div>
    </section>
  );
}

