"use client";

import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Eye,
  MousePointer,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Linkedin,
  Twitter,
  Newspaper,
  Calendar,
  Download,
  Filter,
} from "lucide-react";
import { useState } from "react";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const kpis = [
  {
    label: "Trafic organique",
    value: "12,847",
    change: "+23.4%",
    trend: "up",
    icon: TrendingUp,
    color: "text-emerald-500",
    bgColor: "bg-emerald-50",
  },
  {
    label: "Leads générés",
    value: "342",
    change: "+18.2%",
    trend: "up",
    icon: Users,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    label: "Taux de conversion",
    value: "3.24%",
    change: "+0.8%",
    trend: "up",
    icon: MousePointer,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
  },
  {
    label: "Temps moyen",
    value: "4m 32s",
    change: "-12s",
    trend: "down",
    icon: Clock,
    color: "text-amber-500",
    bgColor: "bg-amber-50",
  },
];

// Sample chart data (traffic over time)
const trafficData = [
  { month: "Jan", value: 4200 },
  { month: "Fév", value: 5100 },
  { month: "Mar", value: 4800 },
  { month: "Avr", value: 6200 },
  { month: "Mai", value: 7400 },
  { month: "Juin", value: 8100 },
  { month: "Juil", value: 7800 },
  { month: "Août", value: 9200 },
  { month: "Sept", value: 10400 },
  { month: "Oct", value: 11200 },
  { month: "Nov", value: 11800 },
  { month: "Déc", value: 12847 },
];

const channelPerformance = [
  { channel: "LinkedIn", icon: Linkedin, views: 45200, leads: 156, engagement: "4.2%", color: "bg-blue-500" },
  { channel: "Twitter", icon: Twitter, views: 32400, leads: 98, engagement: "3.8%", color: "bg-sky-500" },
  { channel: "Blog", icon: Newspaper, views: 24100, leads: 88, engagement: "5.1%", color: "bg-purple-500" },
];

const topPosts = [
  { title: "5 erreurs SEO que font 90% des SaaS", channel: "linkedin", views: 4200, leads: 24, ctr: "5.7%" },
  { title: "La stack marketing parfaite pour un SaaS", channel: "linkedin", views: 3800, leads: 19, ctr: "5.0%" },
  { title: "Comment j'ai multiplié mon trafic par 3", channel: "twitter", views: 2900, leads: 12, ctr: "4.1%" },
  { title: "Le guide ultime du content marketing B2B", channel: "blog", views: 2400, leads: 18, ctr: "7.5%" },
  { title: "Pourquoi votre landing page ne convertit pas", channel: "twitter", views: 1800, leads: 8, ctr: "4.4%" },
];

const channelIcons: Record<string, typeof Linkedin> = {
  linkedin: Linkedin,
  twitter: Twitter,
  blog: Newspaper,
};

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d");
  const maxValue = Math.max(...trafficData.map(d => d.value));

  return (
    <>
      <Header title="Analytics" subtitle="Performance de votre stratégie" />

      <main className="p-6 space-y-6">
        {/* Actions Bar */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
            {["7d", "30d", "90d", "12m"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  timeRange === range
                    ? "bg-white text-[var(--text-primary)] shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                }`}
              >
                {range === "7d" ? "7 jours" : range === "30d" ? "30 jours" : range === "90d" ? "90 jours" : "12 mois"}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[var(--border-light)] rounded-xl text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--brand-orange)] transition-colors">
              <Filter className="w-4 h-4" />
              Filtres
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[var(--text-primary)] text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors">
              <Download className="w-4 h-4" />
              Exporter
            </button>
          </div>
        </motion.div>

        {/* KPIs Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-5 border border-[var(--border-light)] shadow-sm"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${kpi.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${kpi.color}`} />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-semibold ${
                    kpi.trend === "up" ? "text-emerald-600" : "text-red-500"
                  }`}>
                    {kpi.change}
                    {kpi.trend === "up" ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                  </div>
                </div>
                <p className="text-2xl font-bold text-[var(--text-primary)] mb-1">{kpi.value}</p>
                <p className="text-sm text-[var(--text-muted)]">{kpi.label}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Traffic Chart */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white rounded-2xl p-6 border border-[var(--border-light)] shadow-sm"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Évolution du trafic</h3>
                <p className="text-sm text-[var(--text-muted)]">Visiteurs organiques mensuels</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)]" />
                <span className="text-xs text-[var(--text-muted)]">Trafic</span>
              </div>
            </div>

            {/* Simple Bar Chart */}
            <div className="h-64 flex items-end gap-2">
              {trafficData.map((data, index) => (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(data.value / maxValue) * 100}%` }}
                    transition={{ duration: 0.8, delay: index * 0.05 }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-[var(--brand-orange)] to-[var(--brand-pink)] opacity-80 hover:opacity-100 transition-opacity relative group"
                  >
                    {/* Tooltip */}
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {data.value.toLocaleString()}
                    </div>
                  </motion.div>
                  <span className="text-[10px] text-[var(--text-muted)]">{data.month}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Channel Performance */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-6 border border-[var(--border-light)] shadow-sm"
          >
            <h3 className="font-semibold text-[var(--text-primary)] mb-6">Performance par canal</h3>
            <div className="space-y-5">
              {channelPerformance.map((channel) => {
                const Icon = channel.icon;
                const percentage = (channel.views / 45200) * 100;
                return (
                  <div key={channel.channel}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg ${channel.color} flex items-center justify-center`}>
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-medium text-[var(--text-primary)]">{channel.channel}</span>
                      </div>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {channel.views.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={`h-full rounded-full ${channel.color}`}
                      />
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-[var(--text-muted)]">
                      <span>{channel.leads} leads</span>
                      <span>{channel.engagement} engagement</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Top Performing Posts */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-6 border border-[var(--border-light)] shadow-sm"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-[var(--text-primary)]">Top posts performants</h3>
            <button className="text-sm text-[var(--brand-orange)] font-medium hover:underline">
              Voir tout
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border-light)]">
                  <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pb-3">Post</th>
                  <th className="text-left text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pb-3">Canal</th>
                  <th className="text-right text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pb-3">Vues</th>
                  <th className="text-right text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pb-3">Leads</th>
                  <th className="text-right text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider pb-3">CTR</th>
                </tr>
              </thead>
              <tbody>
                {topPosts.map((post, index) => {
                  const ChannelIcon = channelIcons[post.channel];
                  return (
                    <tr key={index} className="border-b border-[var(--border-light)] last:border-0 hover:bg-slate-50 transition-colors">
                      <td className="py-4">
                        <span className="font-medium text-[var(--text-primary)]">{post.title}</span>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <ChannelIcon className="w-4 h-4 text-[var(--text-muted)]" />
                          <span className="text-sm text-[var(--text-secondary)] capitalize">{post.channel}</span>
                        </div>
                      </td>
                      <td className="py-4 text-right">
                        <span className="text-sm font-medium text-[var(--text-primary)]">{post.views.toLocaleString()}</span>
                      </td>
                      <td className="py-4 text-right">
                        <span className="text-sm font-medium text-emerald-600">{post.leads}</span>
                      </td>
                      <td className="py-4 text-right">
                        <span className="text-sm font-medium text-[var(--text-primary)]">{post.ctr}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Insights Card */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">💡 Insights IA</h3>
              <p className="text-slate-300 text-sm max-w-2xl">
                Vos posts LinkedIn performent <span className="text-emerald-400 font-medium">42% mieux</span> que la moyenne du marché.
                L'IA recommande d'augmenter la fréquence de publication sur ce canal pour maximiser votre croissance.
              </p>
            </div>
            <button className="shrink-0 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-colors">
              Voir les recommandations
            </button>
          </div>
        </motion.div>
      </main>
    </>
  );
}

