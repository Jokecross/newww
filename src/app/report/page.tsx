"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Zap,
  Eye,
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  Lock,
  LockOpen,
  ArrowRight,
  CheckCircle2,
  Globe,
  Calendar,
  Target,
  BarChart3,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Crown,
  Copy,
  Download,
} from "lucide-react";
import { useState, useRef, useCallback, Suspense } from "react";
import { useRouter } from "next/navigation";

const reportSections = [
  {
    id: 1,
    title: "Diagnostic express du potentiel organique",
    icon: Zap,
    color: "text-amber-500",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    score: 72,
    scoreLabel: "Potentiel",
    freeContent: {
      summary: "Votre SaaS possède un potentiel organique significatif mais sous-exploité. Votre positionnement actuel vous place dans le top 35% de votre secteur.",
      highlights: [
        "Présence web existante à optimiser",
        "Niche identifiable avec faible concurrence SEO",
        "Contenu technique valorisable",
      ],
    },
    premiumContent: {
      details: "Analyse détaillée basée sur 12 critères de scoring. Votre score de 72/100 se décompose comme suit :",
      metrics: [
        { label: "SEO On-Page", score: 68, max: 100 },
        { label: "Présence sociale", score: 45, max: 100 },
        { label: "Qualité du contenu", score: 82, max: 100 },
        { label: "Authority score", score: 61, max: 100 },
      ],
      recommendations: [
        "Optimiser les balises meta sur les 5 pages clés identifiées",
        "Créer un cluster de contenu autour de votre feature principale",
        "Augmenter la fréquence de publication (2x → 4x/semaine)",
      ],
    },
    lockedContent: {
      teaser: "Analyse détaillée des 12 critères de scoring, benchmarks sectoriels, et roadmap d'optimisation personnalisée...",
    },
  },
  {
    id: 2,
    title: "Les forces invisibles de votre SaaS",
    icon: Eye,
    color: "text-emerald-500",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    score: 4,
    scoreLabel: "Forces détectées",
    freeContent: {
      summary: "Nous avons identifié des atouts uniques que vous n'exploitez pas encore dans votre communication organique.",
      highlights: [
        "Expertise technique différenciante",
        "Use cases clients à forte valeur",
      ],
    },
    premiumContent: {
      details: "4 forces uniques identifiées qui vous différencient de vos concurrents :",
      forces: [
        { title: "Expertise technique différenciante", description: "Votre approche technique unique peut être transformée en contenu thought leadership.", script: "Thread LinkedIn : \"J'ai passé 2 ans à résoudre [PROBLÈME]. Voici les 5 leçons que personne ne vous dit...\"" },
        { title: "Use cases clients puissants", description: "3 cas clients identifiés avec des métriques impressionnantes à exploiter.", script: "Post : \"Comment [CLIENT] a multiplié par X son [MÉTRIQUE] en Y jours\"" },
        { title: "Positionnement de niche", description: "Vous êtes parmi les seuls à cibler [NICHE SPÉCIFIQUE].", script: "Carousel : \"Le guide ultime de [NICHE] pour les [ICP]\"" },
        { title: "Stack technologique moderne", description: "Votre stack tech est un argument de vente sous-exploité.", script: "Thread : \"Pourquoi on a choisi [TECH] et comment ça change tout\"" },
      ],
    },
    lockedContent: {
      teaser: "2 forces supplémentaires identifiées, scripts de posts optimisés pour chaque force, calendrier de publication...",
    },
  },
  {
    id: 3,
    title: "Les faiblesses qui bloquent votre croissance",
    icon: AlertTriangle,
    color: "text-red-500",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    score: 3,
    scoreLabel: "Points critiques",
    freeContent: {
      summary: "Des freins identifiés empêchent votre contenu d'atteindre son plein potentiel de conversion.",
      highlights: [
        "Messaging trop technique pour l'ICP",
        "Absence de preuve sociale structurée",
      ],
    },
    premiumContent: {
      details: "3 faiblesses critiques identifiées avec leur plan de correction :",
      weaknesses: [
        { title: "Messaging trop technique", impact: "Haut", fix: "Reformuler votre proposition de valeur en bénéfices client. Template fourni.", timeline: "1 semaine" },
        { title: "Absence de preuve sociale", impact: "Critique", fix: "Collecter et structurer 5 témoignages clients. Process automatisé disponible.", timeline: "2 semaines" },
        { title: "Faible fréquence de publication", impact: "Moyen", fix: "Passer de 2 à 4 posts/semaine avec le calendrier éditorial fourni.", timeline: "Immédiat" },
      ],
    },
    lockedContent: {
      teaser: "1 faiblesse critique supplémentaire, plan d'action correctif détaillé, templates de correction...",
    },
  },
  {
    id: 4,
    title: "Aperçu de la stratégie organique personnalisée",
    icon: Lightbulb,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    score: null,
    scoreLabel: null,
    freeContent: {
      summary: "Une stratégie sur-mesure basée sur votre ICP, vos forces et les tendances de votre marché.",
      highlights: [
        "Canaux prioritaires : LinkedIn, Twitter/X",
        "Format recommandé : Thread + Carousel",
      ],
    },
    premiumContent: {
      details: "Stratégie complète sur 30 jours avec calendrier éditorial :",
      strategy: {
        channels: ["LinkedIn (priorité 1)", "Twitter/X (priorité 2)", "Blog (priorité 3)"],
        formats: ["Threads (40%)", "Carousels (30%)", "Posts courts (20%)", "Articles (10%)"],
        frequency: "4 posts/semaine",
        bestTimes: ["Mardi 9h", "Mercredi 12h", "Jeudi 18h", "Samedi 10h"],
      },
      scripts: [
        { title: "Hook storytelling", preview: "Il y a 6 mois, notre startup était au bord du gouffre..." },
        { title: "Liste actionnable", preview: "7 outils gratuits que j'utilise pour [OBJECTIF]..." },
        { title: "Contrarian take", preview: "Unpopular opinion : [CROYANCE COMMUNE] est un mythe..." },
      ],
    },
    lockedContent: {
      teaser: "Calendrier éditorial 30 jours, 15 scripts de posts prêts à publier, hooks testés sur votre niche...",
    },
  },
  {
    id: 5,
    title: "Projection claire de vos résultats",
    icon: TrendingUp,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    score: null,
    scoreLabel: null,
    freeContent: {
      summary: "Estimations basées sur les performances moyennes de SaaS similaires ayant appliqué nos stratégies.",
      highlights: [
        "Horizon : 90 jours",
        "Objectif trafic : +XX% (débloqué)",
      ],
    },
    premiumContent: {
      details: "Projections détaillées basées sur l'analyse de 200+ SaaS similaires :",
      projections: [
        { period: "30 jours", traffic: "+45%", leads: "+25%", engagement: "+120%" },
        { period: "60 jours", traffic: "+87%", leads: "+65%", engagement: "+200%" },
        { period: "90 jours", traffic: "+156%", leads: "+140%", engagement: "+350%" },
      ],
      roi: {
        investment: "99€/mois",
        projectedValue: "2,400€",
        multiple: "24x",
      },
    },
    lockedContent: {
      teaser: "Projections détaillées mois par mois, objectifs de leads, estimation du ROI, comparatif avant/après...",
    },
  },
];

// Hold to unlock button component
function HoldToUnlockButton({ onUnlock }: { onUnlock: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const holdDuration = 1500;
  const updateInterval = 20;

  const startHold = useCallback(() => {
    if (isUnlocked) return;
    setIsHolding(true);
    let currentProgress = 0;
    
    intervalRef.current = setInterval(() => {
      currentProgress += (updateInterval / holdDuration) * 100;
      if (currentProgress >= 100) {
        setProgress(100);
        setIsUnlocked(true);
        setIsHolding(false);
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        setTimeout(() => {
          onUnlock();
        }, 300);
      } else {
        setProgress(currentProgress);
      }
    }, updateInterval);
  }, [isUnlocked, onUnlock]);

  const endHold = useCallback(() => {
    if (isUnlocked) return;
    setIsHolding(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setProgress(0);
  }, [isUnlocked]);

  return (
    <button
      onMouseDown={startHold}
      onMouseUp={endHold}
      onMouseLeave={endHold}
      onTouchStart={startHold}
      onTouchEnd={endHold}
      className={`relative overflow-hidden px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
        isUnlocked
          ? "bg-emerald-500 text-white"
          : "bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)] text-white"
      }`}
    >
      <motion.div
        className="absolute inset-0 bg-white/20"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: progress / 100 }}
        style={{ transformOrigin: "left" }}
        transition={{ duration: 0.05 }}
      />
      
      <span className="relative z-10 flex items-center gap-2">
        <motion.span
          animate={{
            scale: isHolding ? [1, 1.2, 1] : 1,
            rotate: isUnlocked ? [0, -20, 20, 0] : 0,
          }}
          transition={{
            scale: { repeat: isHolding ? Infinity : 0, duration: 0.5 },
            rotate: { duration: 0.4 },
          }}
        >
          {isUnlocked ? (
            <LockOpen className="w-4 h-4" />
          ) : (
            <Lock className="w-4 h-4" />
          )}
        </motion.span>
        {isUnlocked ? "Débloqué !" : isHolding ? "Maintenir..." : "Débloquer tout"}
      </span>
      
      {isHolding && (
        <motion.div
          className="absolute inset-0 border-2 border-white/50 rounded-full"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
        />
      )}
    </button>
  );
}

// Premium content display components
function PremiumMetrics({ metrics }: { metrics: { label: string; score: number; max: number }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 mt-4">
      {metrics.map((metric, i) => (
        <div key={i} className="bg-white rounded-xl p-3 border border-[var(--border-light)]">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-[var(--text-muted)]">{metric.label}</span>
            <span className="text-sm font-semibold text-[var(--text-primary)]">{metric.score}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${metric.score}%` }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="h-full bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)]"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ReportContent() {
  const searchParams = useSearchParams();
  const isUnlocked = searchParams.get("unlocked") === "true";
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2, 3, 4, 5]);
  const router = useRouter();

  const toggleSection = (id: number) => {
    setExpandedSections((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleUnlock = () => {
    router.push("/pricing");
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] relative">
      {/* Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-orange-50/50 via-pink-50/30 to-transparent pointer-events-none" />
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
          <div className="flex items-center gap-4">
            {isUnlocked ? (
              <>
                <span className="hidden sm:flex items-center gap-2 text-sm text-emerald-600 font-medium">
                  <Crown className="w-4 h-4 text-amber-500" />
                  Premium débloqué
                </span>
                <Link
                  href="/dashboard"
                  className="px-6 py-2.5 rounded-full font-medium text-sm bg-[var(--text-primary)] text-white hover:bg-slate-800 transition-colors flex items-center gap-2"
                >
                  Accéder au Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </>
            ) : (
              <>
                <span className="hidden sm:flex items-center gap-2 text-sm text-[var(--text-muted)]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Rapport généré
                </span>
                <HoldToUnlockButton onUnlock={handleUnlock} />
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="relative px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            {/* SaaS Info Card */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl shadow-slate-300/40 border border-[var(--border-light)] relative z-10 mb-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 border border-[var(--border-light)] flex items-center justify-center">
                    <Globe className="w-6 h-6 text-[var(--text-muted)]" />
                  </div>
                  <div>
                    <p className="label text-[var(--text-muted)] mb-1">Rapport d'analyse pour</p>
                    <h1 className="text-xl font-semibold text-[var(--text-primary)]">
                      votre-produit.com
                    </h1>
                    <div className="flex items-center gap-3 mt-2 text-sm text-[var(--text-muted)]">
                      <span className="flex items-center gap-1">
                        <Target className="w-3.5 h-3.5" />
                        SaaS B2B
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date().toLocaleDateString("fr-FR")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Global Score */}
                <div className="flex items-center gap-4 p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-100">
                  <div className="relative w-16 h-16">
                    <svg className="w-16 h-16 -rotate-90">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="#E5E7EB"
                        strokeWidth="6"
                        fill="none"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="url(#scoreGradient)"
                        strokeWidth="6"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${72 * 1.76} 176`}
                      />
                      <defs>
                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#EF6741" />
                          <stop offset="100%" stopColor="#F2367B" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-[var(--text-primary)]">
                      72
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">Score global</p>
                    <p className="text-xs text-[var(--text-muted)]">Potentiel organique</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Report type badge */}
            <div className="flex items-center justify-center gap-2 text-sm">
              {isUnlocked ? (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-amber-700">
                  <Crown className="w-4 h-4" />
                  Rapport complet • Toutes les fonctionnalités débloquées
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                  <Sparkles className="w-4 h-4" />
                  Rapport gratuit • 5 insights débloqués
                </span>
              )}
            </div>
          </motion.div>

          {/* Report Sections */}
          <div className="space-y-4">
            {reportSections.map((section, index) => {
              const isExpanded = expandedSections.includes(section.id);
              const Icon = section.icon;

              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-xl shadow-slate-200/40 border border-[var(--border-light)] overflow-hidden relative z-10"
                >
                  {/* Section Header */}
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full p-6 flex items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl ${section.bgColor} flex items-center justify-center`}
                      >
                        <Icon className={`w-6 h-6 ${section.color}`} />
                      </div>
                      <div className="text-left">
                        <h3 className="font-semibold text-[var(--text-primary)]">
                          {section.title}
                        </h3>
                        {section.score !== null && (
                          <p className="text-sm text-[var(--text-muted)]">
                            {section.score} {section.scoreLabel}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {isUnlocked ? (
                        <span className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                          <Crown className="w-3 h-3" />
                          Complet
                        </span>
                      ) : (
                        <span className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                          <CheckCircle2 className="w-3 h-3" />
                          Aperçu
                        </span>
                      )}
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-[var(--text-muted)]" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[var(--text-muted)]" />
                      )}
                    </div>
                  </button>

                  {/* Section Content */}
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6"
                    >
                      <div className="border-t border-[var(--border-light)] pt-6">
                        {/* Free content - Always visible */}
                        <div className="mb-6">
                          <p className="text-[var(--text-secondary)] mb-4">
                            {section.freeContent.summary}
                          </p>
                          <ul className="space-y-2">
                            {section.freeContent.highlights.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                              >
                                <CheckCircle2 className={`w-4 h-4 ${section.color} shrink-0 mt-0.5`} />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Premium content OR Locked teaser */}
                        {isUnlocked ? (
                          <div className={`p-5 rounded-xl ${section.bgColor} border ${section.borderColor}`}>
                            <div className="flex items-center gap-2 mb-4">
                              <Crown className={`w-4 h-4 ${section.color}`} />
                              <span className={`text-sm font-semibold ${section.color}`}>
                                Contenu premium débloqué
                              </span>
                            </div>

                            {/* Section 1 - Metrics */}
                            {section.premiumContent.metrics && (
                              <>
                                <p className="text-sm text-[var(--text-secondary)] mb-3">
                                  {section.premiumContent.details}
                                </p>
                                <PremiumMetrics metrics={section.premiumContent.metrics} />
                                {section.premiumContent.recommendations && (
                                  <div className="mt-4 p-4 bg-white rounded-lg border border-[var(--border-light)]">
                                    <p className="text-xs font-semibold text-[var(--text-muted)] uppercase mb-2">Recommandations</p>
                                    <ul className="space-y-2">
                                      {section.premiumContent.recommendations.map((rec, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                                          <ArrowRight className="w-3 h-3 text-emerald-500 shrink-0 mt-1" />
                                          {rec}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </>
                            )}

                            {/* Section 2 - Forces */}
                            {section.premiumContent.forces && (
                              <>
                                <p className="text-sm text-[var(--text-secondary)] mb-4">
                                  {section.premiumContent.details}
                                </p>
                                <div className="space-y-3">
                                  {section.premiumContent.forces.map((force, i) => (
                                    <div key={i} className="p-4 bg-white rounded-lg border border-[var(--border-light)]">
                                      <h4 className="font-medium text-[var(--text-primary)] mb-1">{force.title}</h4>
                                      <p className="text-sm text-[var(--text-muted)] mb-3">{force.description}</p>
                                      <div className="p-3 bg-slate-50 rounded-lg">
                                        <p className="text-xs font-semibold text-[var(--text-muted)] mb-1">Script suggéré :</p>
                                        <p className="text-sm text-[var(--text-secondary)] italic">"{force.script}"</p>
                                        <button className="mt-2 text-xs text-[var(--brand-orange)] font-medium flex items-center gap-1 hover:underline">
                                          <Copy className="w-3 h-3" />
                                          Copier
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </>
                            )}

                            {/* Section 3 - Weaknesses */}
                            {section.premiumContent.weaknesses && (
                              <>
                                <p className="text-sm text-[var(--text-secondary)] mb-4">
                                  {section.premiumContent.details}
                                </p>
                                <div className="space-y-3">
                                  {section.premiumContent.weaknesses.map((weakness, i) => (
                                    <div key={i} className="p-4 bg-white rounded-lg border border-[var(--border-light)]">
                                      <div className="flex items-center justify-between mb-2">
                                        <h4 className="font-medium text-[var(--text-primary)]">{weakness.title}</h4>
                                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                                          weakness.impact === "Critique" ? "bg-red-100 text-red-700" :
                                          weakness.impact === "Haut" ? "bg-amber-100 text-amber-700" :
                                          "bg-slate-100 text-slate-700"
                                        }`}>
                                          Impact {weakness.impact}
                                        </span>
                                      </div>
                                      <p className="text-sm text-[var(--text-muted)] mb-2">{weakness.fix}</p>
                                      <p className="text-xs text-emerald-600 font-medium">⏱ Temps estimé : {weakness.timeline}</p>
                                    </div>
                                  ))}
                                </div>
                              </>
                            )}

                            {/* Section 4 - Strategy */}
                            {section.premiumContent.strategy && (
                              <>
                                <p className="text-sm text-[var(--text-secondary)] mb-4">
                                  {section.premiumContent.details}
                                </p>
                                <div className="grid sm:grid-cols-2 gap-3 mb-4">
                                  <div className="p-3 bg-white rounded-lg border border-[var(--border-light)]">
                                    <p className="text-xs font-semibold text-[var(--text-muted)] mb-2">Canaux</p>
                                    <ul className="space-y-1">
                                      {section.premiumContent.strategy.channels.map((c, i) => (
                                        <li key={i} className="text-sm text-[var(--text-secondary)]">• {c}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div className="p-3 bg-white rounded-lg border border-[var(--border-light)]">
                                    <p className="text-xs font-semibold text-[var(--text-muted)] mb-2">Formats</p>
                                    <ul className="space-y-1">
                                      {section.premiumContent.strategy.formats.map((f, i) => (
                                        <li key={i} className="text-sm text-[var(--text-secondary)]">• {f}</li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                                <div className="p-3 bg-white rounded-lg border border-[var(--border-light)] mb-4">
                                  <p className="text-xs font-semibold text-[var(--text-muted)] mb-2">Meilleurs horaires</p>
                                  <div className="flex flex-wrap gap-2">
                                    {section.premiumContent.strategy.bestTimes.map((t, i) => (
                                      <span key={i} className="px-2 py-1 bg-purple-50 text-purple-700 text-xs rounded-full">{t}</span>
                                    ))}
                                  </div>
                                </div>
                                <div className="p-4 bg-white rounded-lg border border-[var(--border-light)]">
                                  <p className="text-xs font-semibold text-[var(--text-muted)] mb-3">Scripts prêts à l'emploi</p>
                                  <div className="space-y-2">
                                    {section.premiumContent.scripts?.map((s, i) => (
                                      <div key={i} className="p-3 bg-slate-50 rounded-lg">
                                        <p className="text-sm font-medium text-[var(--text-primary)] mb-1">{s.title}</p>
                                        <p className="text-xs text-[var(--text-muted)] italic">"{s.preview}"</p>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </>
                            )}

                            {/* Section 5 - Projections */}
                            {section.premiumContent.projections && (
                              <>
                                <p className="text-sm text-[var(--text-secondary)] mb-4">
                                  {section.premiumContent.details}
                                </p>
                                <div className="overflow-x-auto mb-4">
                                  <table className="w-full text-sm">
                                    <thead>
                                      <tr className="border-b border-[var(--border-light)]">
                                        <th className="text-left py-2 text-[var(--text-muted)] font-medium">Période</th>
                                        <th className="text-left py-2 text-[var(--text-muted)] font-medium">Trafic</th>
                                        <th className="text-left py-2 text-[var(--text-muted)] font-medium">Leads</th>
                                        <th className="text-left py-2 text-[var(--text-muted)] font-medium">Engagement</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {section.premiumContent.projections.map((p, i) => (
                                        <tr key={i} className="border-b border-[var(--border-light)]">
                                          <td className="py-3 font-medium text-[var(--text-primary)]">{p.period}</td>
                                          <td className="py-3 text-emerald-600 font-semibold">{p.traffic}</td>
                                          <td className="py-3 text-emerald-600 font-semibold">{p.leads}</td>
                                          <td className="py-3 text-emerald-600 font-semibold">{p.engagement}</td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                                {section.premiumContent.roi && (
                                  <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200">
                                    <p className="text-xs font-semibold text-emerald-700 mb-2">Estimation ROI</p>
                                    <div className="flex items-center justify-between">
                                      <div>
                                        <p className="text-sm text-[var(--text-muted)]">Investissement</p>
                                        <p className="text-lg font-bold text-[var(--text-primary)]">{section.premiumContent.roi.investment}</p>
                                      </div>
                                      <ArrowRight className="w-5 h-5 text-emerald-500" />
                                      <div>
                                        <p className="text-sm text-[var(--text-muted)]">Valeur générée</p>
                                        <p className="text-lg font-bold text-emerald-600">{section.premiumContent.roi.projectedValue}</p>
                                      </div>
                                      <div className="px-3 py-1 bg-emerald-500 text-white text-sm font-bold rounded-full">
                                        {section.premiumContent.roi.multiple}
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        ) : (
                          <div className={`relative p-4 rounded-xl ${section.bgColor} border ${section.borderColor}`}>
                            <div className="flex items-start gap-3">
                              <Lock className={`w-4 h-4 ${section.color} shrink-0 mt-0.5`} />
                              <div>
                                <p className="text-sm font-medium text-[var(--text-primary)] mb-1">
                                  Contenu premium
                                </p>
                                <p className="text-sm text-[var(--text-muted)] blur-[2px] select-none">
                                  {section.lockedContent.teaser}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-10"
          >
            {isUnlocked ? (
              // Premium CTA
              <div className="bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden z-10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />

                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-amber-300" />
                    <span className="text-sm font-semibold text-amber-300">
                      Rapport complet activé
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                    Passez à l'action maintenant
                  </h2>

                  <p className="text-emerald-100 mb-6 max-w-xl">
                    Votre rapport complet est prêt. Accédez à votre Dashboard pour générer des posts, planifier votre stratégie et suivre vos performances.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href="/dashboard"
                      className="btn !bg-white !text-emerald-600 hover:!bg-emerald-50 flex items-center justify-center gap-2 !py-4 !px-8"
                    >
                      <BarChart3 className="w-5 h-5" />
                      Accéder au Dashboard
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      className="btn !bg-white/20 !text-white hover:!bg-white/30 flex items-center justify-center gap-2 !py-4 !px-8"
                    >
                      <Download className="w-5 h-5" />
                      Télécharger le PDF
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // Free CTA
              <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden z-10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[var(--brand-orange)]/20 to-transparent rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-[var(--brand-pink)]/20 to-transparent rounded-full blur-3xl" />

                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span className="text-sm font-semibold text-amber-400">
                      Débloquez le rapport complet
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                    Passez à l'action avec la stratégie complète
                  </h2>

                  <p className="text-slate-300 mb-6 max-w-xl">
                    Accédez aux analyses détaillées, scripts de posts prêts à publier, 
                    calendrier éditorial personnalisé et projections de croissance précises.
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                      { icon: BarChart3, label: "Analyses détaillées" },
                      { icon: Calendar, label: "Calendrier 30 jours" },
                      { icon: Sparkles, label: "15+ scripts de posts" },
                      { icon: TrendingUp, label: "Projections ROI" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm text-slate-300"
                      >
                        <item.icon className="w-4 h-4 text-slate-400" />
                        {item.label}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href="/pricing"
                      className="btn btn-gradient flex items-center justify-center gap-2 !py-4 !px-8"
                    >
                      Voir les plans
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/"
                      className="btn !bg-white/10 !text-white hover:!bg-white/20 flex items-center justify-center gap-2 !py-4 !px-8"
                    >
                      Retour à l'accueil
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default function ReportPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-[var(--brand-orange)] border-t-transparent rounded-full" />
      </div>
    }>
      <ReportContent />
    </Suspense>
  );
}
