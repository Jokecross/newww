"use client";

import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import {
  TrendingUp,
  Users,
  FileText,
  Eye,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Calendar,
  Zap,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Linkedin,
  Twitter,
  Newspaper,
} from "lucide-react";
import Link from "next/link";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const stats = [
  {
    label: "Trafic organique",
    value: "12,847",
    change: "+23%",
    trend: "up",
    icon: TrendingUp,
    color: "text-emerald-500",
    bgColor: "bg-emerald-50",
  },
  {
    label: "Leads générés",
    value: "342",
    change: "+18%",
    trend: "up",
    icon: Users,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    label: "Posts publiés",
    value: "28",
    change: "+5",
    trend: "up",
    icon: FileText,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
  },
  {
    label: "Vues totales",
    value: "89.2K",
    change: "+31%",
    trend: "up",
    icon: Eye,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
  },
];

const quickActions = [
  {
    title: "Générer un post",
    description: "Créer du contenu optimisé",
    icon: Sparkles,
    href: "/dashboard/scripts?generate=true",
    gradient: "from-[var(--brand-orange)] to-[var(--brand-pink)]",
  },
  {
    title: "Voir le calendrier",
    description: "Planifier vos publications",
    icon: Calendar,
    href: "/dashboard/strategy",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Analyser les perfs",
    description: "Métriques détaillées",
    icon: Zap,
    href: "/dashboard/analytics",
    gradient: "from-purple-500 to-pink-500",
  },
];

const recentScripts = [
  {
    id: 1,
    title: "5 erreurs SEO que font 90% des SaaS",
    channel: "linkedin",
    status: "published",
    engagement: "1.2k vues",
    date: "Aujourd'hui",
  },
  {
    id: 2,
    title: "Comment j'ai multiplié mon trafic par 3",
    channel: "twitter",
    status: "scheduled",
    engagement: "Prévu demain",
    date: "En attente",
  },
  {
    id: 3,
    title: "Le guide ultime du content marketing B2B",
    channel: "blog",
    status: "draft",
    engagement: "—",
    date: "Il y a 2j",
  },
];

const channelIcons: Record<string, typeof Linkedin> = {
  linkedin: Linkedin,
  twitter: Twitter,
  blog: Newspaper,
};

const statusStyles: Record<string, { label: string; color: string; bg: string }> = {
  published: { label: "Publié", color: "text-emerald-600", bg: "bg-emerald-50" },
  scheduled: { label: "Planifié", color: "text-blue-600", bg: "bg-blue-50" },
  draft: { label: "Brouillon", color: "text-slate-600", bg: "bg-slate-100" },
};

const notifications = [
  {
    id: 1,
    type: "success",
    message: "Votre post LinkedIn a dépassé 1K vues !",
    time: "Il y a 2h",
    icon: CheckCircle2,
  },
  {
    id: 2,
    type: "warning",
    message: "3 posts à publier cette semaine",
    time: "Il y a 5h",
    icon: AlertCircle,
  },
  {
    id: 3,
    type: "info",
    message: "Nouvelle stratégie disponible",
    time: "Hier",
    icon: Sparkles,
  },
];

export default function DashboardPage() {
  return (
    <>
      <Header title="Dashboard" subtitle="Bienvenue, Martin 👋" />

      <main className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-5 border border-[var(--border-light)] shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-semibold ${
                    stat.trend === "up" ? "text-emerald-600" : "text-red-500"
                  }`}>
                    {stat.change}
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                  </div>
                </div>
                <p className="text-2xl font-bold text-[var(--text-primary)] mb-1">{stat.value}</p>
                <p className="text-sm text-[var(--text-muted)]">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="lg:col-span-2 bg-white rounded-2xl p-6 border border-[var(--border-light)] shadow-sm"
          >
            <h2 className="font-semibold text-[var(--text-primary)] mb-4">Actions rapides</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.title}
                    href={action.href}
                    className="group relative overflow-hidden rounded-xl p-5 bg-gradient-to-br from-slate-50 to-slate-100 hover:from-slate-100 hover:to-slate-150 border border-[var(--border-light)] transition-all hover:shadow-md"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-[var(--text-primary)] mb-1 group-hover:text-[var(--brand-orange)] transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)]">{action.description}</p>
                    <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-hover:text-[var(--brand-orange)] group-hover:translate-x-1 transition-all" />
                  </Link>
                );
              })}
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="bg-white rounded-2xl p-6 border border-[var(--border-light)] shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-[var(--text-primary)]">Activité récente</h2>
              <span className="text-xs text-[var(--text-muted)]">Aujourd'hui</span>
            </div>
            <div className="space-y-4">
              {notifications.map((notif) => {
                const Icon = notif.icon;
                return (
                  <div key={notif.id} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      notif.type === "success" ? "bg-emerald-50" :
                      notif.type === "warning" ? "bg-amber-50" : "bg-blue-50"
                    }`}>
                      <Icon className={`w-4 h-4 ${
                        notif.type === "success" ? "text-emerald-500" :
                        notif.type === "warning" ? "text-amber-500" : "text-blue-500"
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[var(--text-secondary)]">{notif.message}</p>
                      <p className="text-xs text-[var(--text-muted)]">{notif.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Recent Scripts */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="bg-white rounded-2xl p-6 border border-[var(--border-light)] shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-[var(--text-primary)]">Scripts récents</h2>
            <Link
              href="/dashboard/scripts"
              className="text-sm text-[var(--brand-orange)] font-medium hover:underline flex items-center gap-1"
            >
              Voir tout
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border-light)]">
                  <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pb-3">Titre</th>
                  <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pb-3">Canal</th>
                  <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pb-3">Statut</th>
                  <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pb-3">Engagement</th>
                  <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pb-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentScripts.map((script) => {
                  const ChannelIcon = channelIcons[script.channel];
                  const status = statusStyles[script.status];
                  return (
                    <tr key={script.id} className="border-b border-[var(--border-light)] last:border-0 hover:bg-slate-50 transition-colors">
                      <td className="py-4">
                        <Link href={`/dashboard/scripts/${script.id}`} className="font-medium text-[var(--text-primary)] hover:text-[var(--brand-orange)] transition-colors">
                          {script.title}
                        </Link>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <ChannelIcon className="w-4 h-4 text-[var(--text-muted)]" />
                          <span className="text-sm text-[var(--text-secondary)] capitalize">{script.channel}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${status.color} ${status.bg}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-[var(--text-secondary)]">{script.engagement}</td>
                      <td className="py-4 text-sm text-[var(--text-muted)]">{script.date}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Health Score Card */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.4, delay: 0.7 }}
          className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            {/* Score */}
            <div className="relative w-32 h-32">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  className="text-slate-700"
                  strokeWidth="8"
                  stroke="currentColor"
                  fill="transparent"
                  r="42"
                  cx="50"
                  cy="50"
                />
                <motion.circle
                  className="text-[var(--brand-orange)]"
                  strokeWidth="8"
                  strokeDasharray="264"
                  strokeDashoffset="264"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="42"
                  cx="50"
                  cy="50"
                  initial={{ strokeDashoffset: 264 }}
                  animate={{ strokeDashoffset: 264 - (264 * 78) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold">78</span>
                <span className="text-xs text-slate-400">/100</span>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-semibold mb-2">Score de santé organique</h3>
              <p className="text-slate-400 text-sm mb-4">
                Votre score a augmenté de 12 points ce mois-ci. Continuez sur cette lancée !
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium">
                  +12 pts ce mois
                </span>
                <span className="px-3 py-1.5 rounded-full bg-blue-500/20 text-blue-400 text-xs font-medium">
                  Top 15% des SaaS
                </span>
              </div>
            </div>

            {/* CTA */}
            <Link
              href="/dashboard/analytics"
              className="shrink-0 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-colors"
            >
              Voir les détails
            </Link>
          </div>
        </motion.div>
      </main>
    </>
  );
}

