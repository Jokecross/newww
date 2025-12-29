"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import {
  Globe,
  Sparkles,
  Loader2,
  CheckCircle2,
  Zap,
  Eye,
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  ArrowRight,
  Lock,
} from "lucide-react";

const analysisSteps = [
  {
    id: 1,
    title: "Diagnostic express du potentiel organique",
    description: "Score global de votre présence et opportunités détectées.",
    icon: Zap,
    color: "text-amber-500",
    bgColor: "bg-amber-50",
  },
  {
    id: 2,
    title: "Les forces invisibles de votre SaaS",
    description: "Ce que vous sous-exploitez et pourriez amplifier.",
    icon: Eye,
    color: "text-emerald-500",
    bgColor: "bg-emerald-50",
  },
  {
    id: 3,
    title: "Les faiblesses qui bloquent votre croissance",
    description: "Points de friction et axes d'amélioration prioritaires.",
    icon: AlertTriangle,
    color: "text-red-500",
    bgColor: "bg-red-50",
  },
  {
    id: 4,
    title: "Aperçu de la stratégie organique personnalisée",
    description: "Teasing : hooks, formats, canaux priorisés.",
    icon: Lightbulb,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
  },
  {
    id: 5,
    title: "Projection claire de vos résultats",
    description: "\"Voilà ce que vous pourriez obtenir\" : KPIs et horizon.",
    icon: TrendingUp,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
];

const loadingMessages = [
  "Scan de votre site web...",
  "Analyse du positionnement...",
  "Identification de l'ICP...",
  "Étude des concurrents...",
  "Détection des opportunités...",
  "Génération des insights...",
];

export default function AnalyzePage() {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [currentMessage, setCurrentMessage] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsAnalyzing(true);
    setShowResults(false);
    setCurrentStep(0);

    // Simulate analysis with loading messages
    const messageInterval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % loadingMessages.length);
    }, 800);

    // Simulate step completion
    for (let i = 0; i < 5; i++) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setCurrentStep(i + 1);
    }

    clearInterval(messageInterval);
    setIsAnalyzing(false);
    setShowResults(true);
  };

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
          <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <span className="hidden sm:inline">Étape 2/2</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="text-[var(--text-secondary)] font-medium">Analyse</span>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="relative px-4 pt-32 pb-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-start">
          {/* Left side - Form */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="heading-2 mb-4">
                Analysons votre <span className="text-gradient">potentiel organique</span>
              </h1>
              <p className="body-large mb-8">
                Entrez l'URL de votre SaaS et laissez notre IA identifier vos opportunités de croissance.
              </p>
            </motion.div>

            {/* Form card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-2xl shadow-slate-300/40 border border-[var(--border-light)] relative z-10"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* URL Input */}
                <div>
                  <label className="label text-[var(--text-secondary)] mb-2 block">
                    URL de votre SaaS
                  </label>
                  <div className="flex items-center gap-3 bg-[var(--bg-primary)] border border-[var(--border-light)] rounded-xl px-4 py-4 focus-within:border-[var(--brand-orange)] focus-within:ring-4 focus-within:ring-orange-100 transition-all">
                    <Globe className="w-5 h-5 text-[var(--text-muted)]" />
                    <input
                      type="text"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      placeholder="votre-produit.com"
                      className="w-full bg-transparent outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                      disabled={isAnalyzing}
                    />
                  </div>
                </div>

                {/* Sector */}
                <div>
                  <label className="label text-[var(--text-secondary)] mb-2 block">
                    Secteur principal
                  </label>
                  <select className="input" disabled={isAnalyzing}>
                    <option>SaaS B2B</option>
                    <option>SaaS B2C</option>
                    <option>E-commerce</option>
                    <option>Marketplace</option>
                    <option>Autre</option>
                  </select>
                </div>

                {/* ICP */}
                <div>
                  <label className="label text-[var(--text-secondary)] mb-2 block">
                    Client idéal (ICP)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Founders SaaS early-stage, PME tech..."
                    className="input"
                    disabled={isAnalyzing}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isAnalyzing || !url}
                  className="w-full btn btn-gradient flex items-center justify-center gap-2 !py-4 !rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Analyse en cours...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Lancer l'analyse gratuite
                    </>
                  )}
                </button>

                <p className="text-xs text-center text-[var(--text-muted)]">
                  🔒 Vos données sont sécurisées et ne seront jamais partagées.
                </p>
              </form>
            </motion.div>
          </div>

          {/* Right side - Results / Loading */}
          <div className="space-y-6 lg:sticky lg:top-28">
            {/* Analysis steps indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-2xl shadow-slate-300/40 border border-[var(--border-light)] relative z-10"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-[var(--text-primary)]">
                  Rapport d'analyse gratuit
                </h3>
                <span className="label text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                  5 insights offerts
                </span>
              </div>

              {/* Loading state */}
              <AnimatePresence>
                {isAnalyzing && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 p-4 bg-slate-50 rounded-xl border border-slate-100"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <Loader2 className="w-5 h-5 text-[var(--brand-orange)] animate-spin" />
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {loadingMessages[currentMessage]}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)]"
                        initial={{ width: "0%" }}
                        animate={{ width: `${(currentStep / 5) * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Steps list */}
              <div className="space-y-3">
                {analysisSteps.map((step, index) => {
                  const isCompleted = showResults || currentStep > index;
                  const isActive = isAnalyzing && currentStep === index;

                  return (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                        isCompleted
                          ? "bg-white border-[var(--border-light)]"
                          : isActive
                          ? "bg-orange-50 border-orange-100"
                          : "bg-slate-50 border-slate-100 opacity-60"
                      }`}
                    >
                      <div
                        className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                          isCompleted ? step.bgColor : "bg-slate-100"
                        }`}
                      >
                        {isCompleted ? (
                          <step.icon className={`w-5 h-5 ${step.color}`} />
                        ) : isActive ? (
                          <Loader2 className="w-5 h-5 text-[var(--brand-orange)] animate-spin" />
                        ) : (
                          <span className="text-sm font-bold text-[var(--text-muted)]">
                            {step.id}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4
                            className={`font-semibold text-sm ${
                              isCompleted
                                ? "text-[var(--text-primary)]"
                                : "text-[var(--text-muted)]"
                            }`}
                          >
                            {step.title}
                          </h4>
                          {isCompleted && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-[var(--text-muted)]">{step.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Results CTA */}
              <AnimatePresence>
                {showResults && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mt-6 p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-white"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Lock className="w-4 h-4 text-amber-400" />
                      <span className="text-sm font-semibold text-amber-400">
                        Débloquez le rapport complet
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 mb-4">
                      Accédez à la stratégie détaillée, aux scripts de posts et au calendrier éditorial personnalisé.
                    </p>
                    <Link
                      href="/report"
                      className="w-full btn btn-gradient flex items-center justify-center gap-2 !py-3 !rounded-xl"
                    >
                      Voir le rapport
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        </div>
      </main>
    </div>
  );
}

