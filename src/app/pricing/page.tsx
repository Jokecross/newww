"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Check,
  Sparkles,
  Shield,
  Zap,
  ArrowRight,
  CreditCard,
  Clock,
  Users,
} from "lucide-react";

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
    cta: "Choisir Starter",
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
    cta: "Choisir Growth",
    featured: true,
    badge: "Recommandé",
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
    cta: "Choisir Scale",
    featured: false,
  },
];

const guarantees = [
  {
    icon: Shield,
    title: "Garantie 14 jours",
    description: "Satisfait ou remboursé, sans condition.",
  },
  {
    icon: CreditCard,
    title: "Paiement sécurisé",
    description: "Stripe & chiffrement SSL.",
  },
  {
    icon: Clock,
    title: "Annulation flexible",
    description: "Résiliez à tout moment en 1 clic.",
  },
  {
    icon: Users,
    title: "Support réactif",
    description: "Réponse sous 24h max.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] relative">
      {/* Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-orange-50/50 via-pink-50/30 to-transparent pointer-events-none" />

      {/* Grid pattern with radial fade */}
      <div className="fixed inset-0 bg-grid-fade pointer-events-none" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
        <div className="mx-auto max-w-5xl bg-white/80 backdrop-blur-xl border border-[var(--border-light)] shadow-sm rounded-full px-6 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--brand-orange)] via-[var(--brand-pink)] to-[var(--brand-magenta)] flex items-center justify-center text-white text-xs font-bold">
              OA
            </div>
            <span className="font-semibold text-[var(--text-primary)] tracking-tight">
              OrgAnic AI
            </span>
          </Link>
          <Link
            href="/report"
            className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            ← Retour au rapport
          </Link>
        </div>
      </nav>

      {/* Main content */}
      <main className="relative px-4 pt-32 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-amber-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Débloquez votre rapport complet
            </div>
            
            <h1 className="text-4xl md:text-5xl font-semibold text-[var(--text-primary)] leading-tight mb-4">
              Choisissez votre plan et{" "}
              <span className="text-gradient">passez à l'action.</span>
            </h1>
            
            <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
              Accédez à la stratégie complète, aux scripts de posts et au calendrier éditorial personnalisé pour votre SaaS.
            </p>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-16">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col rounded-3xl p-8 ${
                  plan.featured
                    ? "bg-[var(--bg-dark)] border border-slate-800 shadow-2xl shadow-slate-900/20 md:scale-105 z-10"
                    : "bg-white border border-[var(--border-light)] shadow-xl shadow-slate-200/40"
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
                            ? "bg-emerald-500/20 border border-emerald-500/30"
                            : "bg-emerald-50"
                        }`}
                      >
                        <Check
                          className={`w-3 h-3 ${
                            plan.featured ? "text-emerald-400" : "text-emerald-600"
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
                  className={`text-xs font-medium mb-6 px-3 py-2.5 rounded-xl ${
                    plan.featured
                      ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                      : "bg-emerald-50 border border-emerald-100 text-emerald-600"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5" />
                    Résultats visés : {plan.result}
                  </span>
                </div>

                {/* CTA */}
                <Link
                  href="/report?unlocked=true"
                  className={`w-full py-4 rounded-xl font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 ${
                    plan.featured
                      ? "bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)] text-white hover:opacity-90 shadow-lg shadow-orange-500/20"
                      : "bg-[var(--text-primary)] text-white hover:bg-slate-800 shadow-lg shadow-slate-900/10"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Guarantees */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/40 border border-[var(--border-light)] relative z-10"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {guarantees.map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-5 h-5 text-[var(--text-secondary)]" />
                  </div>
                  <h4 className="font-semibold text-[var(--text-primary)] text-sm mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)]">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* FAQ teaser */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-center mt-12"
          >
            <p className="text-[var(--text-muted)] text-sm">
              Une question ?{" "}
              <Link href="/#faq" className="text-[var(--brand-orange)] hover:underline">
                Consultez notre FAQ
              </Link>{" "}
              ou{" "}
              <Link href="#" className="text-[var(--brand-orange)] hover:underline">
                contactez-nous
              </Link>
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

