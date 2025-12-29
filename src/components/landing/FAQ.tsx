"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Link from "next/link";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const faqs = [
  {
    question: "Et si mon produit n'existe pas encore ?",
    answer: "Vous pouvez démarrer avec une simple idée ou une landing minimaliste. L'IA détecte la proposition de valeur et prépare un plan cohérent même avant le lancement. C'est idéal pour valider votre positionnement avant de coder.",
  },
  {
    question: "Sur quelles plateformes l'IA me propose du contenu ?",
    answer: "LinkedIn, Twitter/X, Instagram, TikTok, et bientôt YouTube Shorts. L'IA adapte le format et le ton selon chaque plateforme pour maximiser l'engagement de votre ICP.",
  },
  {
    question: "Comment l'IA analyse les concurrents ?",
    answer: "L'IA scrape les données publiques de vos concurrents : leur contenu, leur engagement, leurs angles de communication. Elle identifie les gaps et opportunités pour vous différencier efficacement.",
  },
  {
    question: "Puis-je refuser des suggestions ?",
    answer: "Absolument. Chaque suggestion peut être modifiée, régénérée ou ignorée. L'IA apprend de vos préférences pour affiner ses futures recommandations.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12">
          {/* Left: Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            variants={fadeInUp}
            className="md:col-span-4"
          >
            <h2 className="heading-2 mb-4">Questions fréquentes</h2>
            <p className="body-small mb-6">
              Tout ce que vous devez savoir pour lancer votre croissance organique sans risque.
            </p>
            <Link
              href="#"
              className="text-sm font-medium text-[var(--brand-orange)] hover:underline"
            >
              Contacter le support →
            </Link>
          </motion.div>

          {/* Right: Accordion */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            variants={fadeInUp}
            className="md:col-span-8 space-y-3"
          >
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`border rounded-2xl overflow-hidden transition-all ${
                    isOpen
                      ? "border-orange-100 bg-orange-50/30"
                      : "border-[var(--border-light)] bg-white hover:border-slate-200"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <h3
                      className={`font-medium text-sm pr-4 ${
                        isOpen ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {faq.question}
                    </h3>
                    <div
                      className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? "bg-[var(--brand-orange)] text-white"
                          : "bg-slate-100 text-[var(--text-muted)]"
                      }`}
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </div>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="px-5 pb-5 text-sm text-[var(--text-secondary)] leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

