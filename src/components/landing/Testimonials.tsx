"use client";

import { motion } from "framer-motion";
import { Star, BadgeCheck } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const testimonials = [
  {
    quote: "Je ne cherche plus d'idées. OrgAnic AI aligne notre ICP, produit les posts et l'inbound grimpe sans réfléchir.",
    author: "Alexis C.",
    role: "Founder @ SaaSify",
    verified: true,
  },
  {
    quote: "Chaque lundi l'IA scanne notre niche SaaS, détecte les gaps, écrit les hooks et les scripts. On n'improvise plus, tout est cadré !",
    author: "Stéphane D.",
    role: "CMO @ DataFlow",
    verified: true,
  },
  {
    quote: "On connecte SaaS, elle analyse la niche et livre des contenus prêts à poster. Je gagne 6h par semaine et les leads restent nets.",
    author: "Nora W.",
    role: "Growth Lead @ Metrics",
    verified: true,
  },
  {
    quote: "La data OrgAnic AI est bluffante. Elle trouve les gaps par réseau, génère les angles et évite de poster dans le vide.",
    author: "Chloé T.",
    role: "Solopreneur",
    verified: false,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[var(--bg-dark)] py-28 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight mb-4">
            Ils ont hacké leur <span className="text-gradient">croissance.</span>
          </h2>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Déjà adopté par les meilleurs solopreneurs et équipes marketing pour scaler sans burn-out.
          </p>
        </motion.div>

        {/* Testimonial Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              variants={fadeInUp}
              className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-colors group"
            >
              {/* Stars */}
              <div className="flex text-[var(--brand-orange)] mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-xs font-medium text-slate-400">
                  {testimonial.author.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-white">{testimonial.author}</span>
                    {testimonial.verified && (
                      <BadgeCheck className="w-4 h-4 text-blue-500" />
                    )}
                  </div>
                  <span className="text-xs text-slate-500">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

