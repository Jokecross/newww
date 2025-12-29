"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const plans = [
  {
    name: "Starter",
    price: "49",
    description: "Pour valider rapidement votre capacité à attirer du trafic.",
    features: [
      "Analyse SaaS complète",
      "Stratégie 14 jours",
      "5 scripts de posts",
      "Support email",
    ],
    result: "+40–60% de trafic organique",
    cta: "Débloquer le plan",
    featured: false,
  },
  {
    name: "Growth",
    price: "99",
    description: "Pour fondateurs visant traction + leads prévisibles.",
    features: [
      "Tout Starter +",
      "Stratégie 30 jours",
      "Scripts illimités",
      "Optimisation hebdo",
      "Dashboard analytics",
      "Support prioritaire",
    ],
    result: "+87% trafic, 2–3× leads",
    cta: "Passer en mode croissance",
    featured: true,
    badge: "Populaire",
  },
  {
    name: "Scale",
    price: "199",
    description: "Pour équipes marketing voulant automatiser toute l'acquisition.",
    features: [
      "Tout Growth +",
      "Multi-canaux (5+)",
      "Équipe (3 membres)",
      "API access",
      "Account manager dédié",
    ],
    result: "Jusqu'à 5× plus de leads inbound",
    cta: "Scaler mon acquisition",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 bg-[var(--bg-primary)]">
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
            Choisissez votre <span className="text-gradient">vitesse de croissance.</span>
          </h2>
          <p className="body-large max-w-xl mx-auto">
            Des plans flexibles qui évoluent avec votre SaaS. Commencez gratuitement, scalez quand vous êtes prêt.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              variants={fadeInUp}
              className={`relative flex flex-col rounded-3xl p-8 ${
                plan.featured
                  ? "bg-[var(--bg-dark)] border border-slate-800 shadow-2xl shadow-slate-900/20 md:scale-105 z-10"
                  : "bg-white border border-[var(--border-light)] shadow-sm"
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)] text-white text-[10px] font-bold uppercase px-4 py-1.5 rounded-full tracking-wide shadow-lg shadow-orange-500/20">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6">
                <h3
                  className={`text-xs font-bold uppercase tracking-widest mb-4 ${
                    plan.featured ? "text-slate-400" : "text-[var(--text-muted)]"
                  }`}
                >
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span
                    className={`text-5xl font-bold tracking-tight ${
                      plan.featured ? "text-white" : "text-[var(--text-primary)]"
                    }`}
                  >
                    {plan.price}€
                  </span>
                  <span
                    className={`text-lg font-medium ${
                      plan.featured ? "text-slate-500" : "text-[var(--text-muted)]"
                    }`}
                  >
                    /mois
                  </span>
                </div>
                <p
                  className={`text-sm ${
                    plan.featured ? "text-slate-400" : "text-[var(--text-muted)]"
                  }`}
                >
                  {plan.description}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className={`flex items-start gap-3 text-sm ${
                      plan.featured ? "text-slate-300" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    <div
                      className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                        plan.featured
                          ? "bg-slate-800 border border-slate-700"
                          : "bg-orange-50"
                      }`}
                    >
                      <Check
                        className={`w-3 h-3 ${
                          plan.featured ? "text-white" : "text-[var(--brand-orange)]"
                        }`}
                        strokeWidth={3}
                      />
                    </div>
                    <span className={plan.featured ? "text-slate-200" : ""}>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Result indicator */}
              <div
                className={`text-xs font-medium mb-6 px-3 py-2 rounded-lg ${
                  plan.featured
                    ? "bg-slate-800/50 text-emerald-400"
                    : "bg-emerald-50 text-emerald-600"
                }`}
              >
                Résultats visés : {plan.result}
              </div>

              {/* CTA */}
              <Link
                href="/signup"
                className={`w-full py-4 rounded-xl font-semibold text-sm text-center transition-all ${
                  plan.featured
                    ? "bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)] text-white hover:opacity-90 shadow-lg shadow-orange-500/20"
                    : "bg-[var(--text-primary)] text-white hover:bg-slate-800 shadow-lg shadow-slate-900/10"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

