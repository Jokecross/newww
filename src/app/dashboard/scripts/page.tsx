"use client";

import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/dashboard/Header";
import {
  FileText,
  Plus,
  Search,
  Filter,
  Linkedin,
  Twitter,
  Newspaper,
  MoreVertical,
  Copy,
  Pencil,
  Trash2,
  Eye,
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  X,
  Loader2,
  ArrowRight,
  Send,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

type ScriptStatus = "published" | "scheduled" | "draft";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

interface Script {
  id: number;
  title: string;
  content: string;
  channel: string;
  status: ScriptStatus;
  engagement: string;
  likes: number;
  comments: number;
  shares: number;
  createdAt: string;
  scheduledFor: string | null;
}

const initialScripts: Script[] = [
  {
    id: 1,
    title: "5 erreurs SEO que font 90% des SaaS",
    content: "Thread: J'ai analysé +100 SaaS en 2024. Voici les 5 erreurs SEO qui tuent leur croissance organique 👇\n\n1/ Négliger les intentions de recherche...",
    channel: "linkedin",
    status: "published",
    engagement: "1.2k vues",
    likes: 89,
    comments: 23,
    shares: 12,
    createdAt: "2024-12-28",
    scheduledFor: null,
  },
  {
    id: 2,
    title: "Comment j'ai multiplié mon trafic par 3",
    content: "Le mois dernier, j'ai 3x mon trafic organique. Sans pub. Sans équipe marketing. Voici exactement comment 🧵\n\nLe secret ? Une stratégie de content...",
    channel: "twitter",
    status: "scheduled",
    engagement: "—",
    likes: 0,
    comments: 0,
    shares: 0,
    createdAt: "2024-12-27",
    scheduledFor: "2024-12-29 10:00",
  },
  {
    id: 3,
    title: "Le guide ultime du content marketing B2B",
    content: "# Le Guide Ultime du Content Marketing B2B\n\nDans ce guide complet, nous allons explorer les stratégies les plus efficaces pour générer des leads qualifiés...",
    channel: "blog",
    status: "draft",
    engagement: "—",
    likes: 0,
    comments: 0,
    shares: 0,
    createdAt: "2024-12-26",
    scheduledFor: null,
  },
  {
    id: 4,
    title: "La stack marketing parfaite pour un SaaS",
    content: "Vous lancez un SaaS et vous ne savez pas quels outils utiliser pour votre marketing ? Voici ma stack complète 💡\n\n🎯 Acquisition...",
    channel: "linkedin",
    status: "published",
    engagement: "2.4k vues",
    likes: 156,
    comments: 42,
    shares: 28,
    createdAt: "2024-12-25",
    scheduledFor: null,
  },
  {
    id: 5,
    title: "Pourquoi votre landing page ne convertit pas",
    content: "Votre landing page a moins de 2% de conversion ? Voici probablement pourquoi 👇\n\n1. Pas de proposition de valeur claire...",
    channel: "twitter",
    status: "published",
    engagement: "892 vues",
    likes: 67,
    comments: 15,
    shares: 8,
    createdAt: "2024-12-24",
    scheduledFor: null,
  },
];

const channelIcons: Record<string, typeof Linkedin> = {
  linkedin: Linkedin,
  twitter: Twitter,
  blog: Newspaper,
};

const channelColors: Record<string, { bg: string; text: string; border: string }> = {
  linkedin: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-200" },
  twitter: { bg: "bg-sky-50", text: "text-sky-600", border: "border-sky-200" },
  blog: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-200" },
};

const statusConfig: Record<string, { label: string; icon: typeof CheckCircle2; color: string; bg: string }> = {
  published: { label: "Publié", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
  scheduled: { label: "Planifié", icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
  draft: { label: "Brouillon", icon: Clock, color: "text-slate-600", bg: "bg-slate-100" },
};

export default function ScriptsPage() {
  const [scripts, setScripts] = useState<Script[]>(initialScripts);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterChannel, setFilterChannel] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showGenerateModal, setShowGenerateModal] = useState(false);
  const [selectedScript, setSelectedScript] = useState<number | null>(null);
  const [showMenu, setShowMenu] = useState<number | null>(null);
  const [showStatusMenu, setShowStatusMenu] = useState<number | null>(null);

  const handleStatusChange = (scriptId: number, newStatus: ScriptStatus) => {
    setScripts(scripts.map(script => 
      script.id === scriptId 
        ? { ...script, status: newStatus }
        : script
    ));
    setShowMenu(null);
    setShowStatusMenu(null);
  };

  const handleDelete = (scriptId: number) => {
    setScripts(scripts.filter(script => script.id !== scriptId));
    setShowMenu(null);
  };

  const filteredScripts = scripts.filter((script) => {
    const matchesSearch = script.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      script.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesChannel = !filterChannel || script.channel === filterChannel;
    const matchesStatus = !filterStatus || script.status === filterStatus;
    return matchesSearch && matchesChannel && matchesStatus;
  });

  return (
    <>
      <Header title="Scripts" subtitle={`${scripts.length} posts générés`} />

      <main className="p-6">
        {/* Actions Bar */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6"
        >
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un script..."
              className="w-full pl-11 pr-4 py-3 bg-white border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all"
            />
          </div>

          {/* Filters */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
              showFilters || filterChannel || filterStatus
                ? "bg-[var(--brand-orange)]/10 border-[var(--brand-orange)] text-[var(--brand-orange)]"
                : "bg-white border-[var(--border-light)] text-[var(--text-secondary)] hover:border-[var(--brand-orange)]"
            }`}
          >
            <Filter className="w-4 h-4" />
            Filtres
            {(filterChannel || filterStatus) && (
              <span className="w-5 h-5 rounded-full bg-[var(--brand-orange)] text-white text-xs flex items-center justify-center">
                {(filterChannel ? 1 : 0) + (filterStatus ? 1 : 0)}
              </span>
            )}
          </button>

          {/* Generate Button */}
          <button
            onClick={() => setShowGenerateModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)] text-white rounded-xl text-sm font-medium hover:opacity-90 transition-all shadow-lg shadow-orange-500/20"
          >
            <Plus className="w-4 h-4" />
            Générer un post
          </button>
        </motion.div>

        {/* Filter Options */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 overflow-hidden"
            >
              <div className="bg-white rounded-xl border border-[var(--border-light)] p-4 flex flex-wrap gap-4">
                {/* Channel Filter */}
                <div>
                  <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Canal</p>
                  <div className="flex gap-2">
                    {["linkedin", "twitter", "blog"].map((channel) => {
                      const Icon = channelIcons[channel];
                      const isActive = filterChannel === channel;
                      return (
                        <button
                          key={channel}
                          onClick={() => setFilterChannel(isActive ? null : channel)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            isActive
                              ? `${channelColors[channel].bg} ${channelColors[channel].text}`
                              : "bg-slate-100 text-[var(--text-muted)] hover:bg-slate-200"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          {channel.charAt(0).toUpperCase() + channel.slice(1)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Status Filter */}
                <div>
                  <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Statut</p>
                  <div className="flex gap-2">
                    {Object.entries(statusConfig).map(([key, config]) => {
                      const isActive = filterStatus === key;
                      return (
                        <button
                          key={key}
                          onClick={() => setFilterStatus(isActive ? null : key)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            isActive
                              ? `${config.bg} ${config.color}`
                              : "bg-slate-100 text-[var(--text-muted)] hover:bg-slate-200"
                          }`}
                        >
                          {config.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Clear Filters */}
                {(filterChannel || filterStatus) && (
                  <button
                    onClick={() => {
                      setFilterChannel(null);
                      setFilterStatus(null);
                    }}
                    className="ml-auto text-xs text-[var(--brand-orange)] font-medium hover:underline"
                  >
                    Effacer les filtres
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scripts Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredScripts.map((script, index) => {
            const ChannelIcon = channelIcons[script.channel];
            const channelStyle = channelColors[script.channel];
            const status = statusConfig[script.status];
            const StatusIcon = status.icon;

            return (
              <motion.div
                key={script.id}
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-white rounded-2xl border border-[var(--border-light)] shadow-sm hover:shadow-md transition-all overflow-hidden"
              >
                {/* Header */}
                <div className="p-5 border-b border-[var(--border-light)]">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className={`flex items-center gap-2 px-2.5 py-1 rounded-lg ${channelStyle.bg} ${channelStyle.text}`}>
                      <ChannelIcon className="w-3.5 h-3.5" />
                      <span className="text-xs font-medium capitalize">{script.channel}</span>
                    </div>
                    <div className="relative">
                      <button
                        onClick={() => setShowMenu(showMenu === script.id ? null : script.id)}
                        className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
                      >
                        <MoreVertical className="w-4 h-4 text-[var(--text-muted)]" />
                      </button>

                      {/* Dropdown Menu */}
                      <AnimatePresence>
                        {showMenu === script.id && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => { setShowMenu(null); setShowStatusMenu(null); }} />
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95, y: -10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95, y: -10 }}
                              className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-xl shadow-slate-200/50 border border-[var(--border-light)] overflow-hidden z-50"
                            >
                              {/* Status submenu */}
                              <div className="relative">
                                <button 
                                  onClick={() => setShowStatusMenu(showStatusMenu === script.id ? null : script.id)}
                                  className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-slate-50 transition-colors"
                                >
                                  <div className="flex items-center gap-3">
                                    <Send className="w-4 h-4" />
                                    Changer le statut
                                  </div>
                                  <ChevronRight className={`w-4 h-4 transition-transform ${showStatusMenu === script.id ? "rotate-90" : ""}`} />
                                </button>
                                
                                <AnimatePresence>
                                  {showStatusMenu === script.id && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      exit={{ opacity: 0, height: 0 }}
                                      className="bg-slate-50 border-t border-b border-[var(--border-light)]"
                                    >
                                      {Object.entries(statusConfig).map(([key, config]) => {
                                        const isCurrentStatus = script.status === key;
                                        const StatusIcon = config.icon;
                                        return (
                                          <button
                                            key={key}
                                            onClick={() => handleStatusChange(script.id, key as ScriptStatus)}
                                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                                              isCurrentStatus 
                                                ? `${config.bg} ${config.color} font-medium` 
                                                : "text-[var(--text-secondary)] hover:bg-slate-100"
                                            }`}
                                          >
                                            <StatusIcon className="w-4 h-4" />
                                            {config.label}
                                            {isCurrentStatus && <CheckCircle2 className="w-4 h-4 ml-auto" />}
                                          </button>
                                        );
                                      })}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                              
                              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-slate-50 transition-colors">
                                <Eye className="w-4 h-4" />
                                Aperçu
                              </button>
                              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-slate-50 transition-colors">
                                <Copy className="w-4 h-4" />
                                Copier
                              </button>
                              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--text-secondary)] hover:bg-slate-50 transition-colors">
                                <Pencil className="w-4 h-4" />
                                Modifier
                              </button>
                              <button 
                                onClick={() => handleDelete(script.id)}
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                                Supprimer
                              </button>
                            </motion.div>
                          </>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  <h3 className="font-semibold text-[var(--text-primary)] mb-2 line-clamp-2 group-hover:text-[var(--brand-orange)] transition-colors">
                    {script.title}
                  </h3>
                  <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md ${status.bg} ${status.color}`}>
                    <StatusIcon className="w-3 h-3" />
                    <span className="text-xs font-medium">{status.label}</span>
                  </div>
                </div>

                {/* Preview */}
                <div className="p-5">
                  <p className="text-sm text-[var(--text-muted)] line-clamp-3 mb-4">
                    {script.content}
                  </p>

                  {/* Stats */}
                  {script.status === "published" && (
                    <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
                      <span>{script.likes} ❤️</span>
                      <span>{script.comments} 💬</span>
                      <span>{script.shares} 🔄</span>
                    </div>
                  )}

                  {script.status === "scheduled" && script.scheduledFor && (
                    <div className="flex items-center gap-2 text-xs text-blue-600">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Prévu le {script.scheduledFor}</span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="px-5 pb-5 flex gap-2">
                  <button className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-medium text-[var(--text-secondary)] transition-colors">
                    Voir
                  </button>
                  <button className="flex-1 py-2.5 rounded-xl bg-[var(--text-primary)] hover:bg-slate-800 text-sm font-medium text-white transition-colors">
                    {script.status === "draft" ? "Modifier" : "Copier"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredScripts.length === 0 && (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center py-16"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              <FileText className="w-8 h-8 text-[var(--text-muted)]" />
            </div>
            <h3 className="font-semibold text-[var(--text-primary)] mb-2">Aucun script trouvé</h3>
            <p className="text-[var(--text-muted)] mb-6">
              Essayez de modifier vos filtres ou générez un nouveau post.
            </p>
            <button
              onClick={() => setShowGenerateModal(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)] text-white rounded-xl text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              Générer un post
            </button>
          </motion.div>
        )}
      </main>

      {/* Generate Modal */}
      <AnimatePresence>
        {showGenerateModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
              onClick={() => setShowGenerateModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-3xl shadow-2xl shadow-slate-300/50 border border-[var(--border-light)] overflow-hidden z-50"
            >
              <div className="p-6 border-b border-[var(--border-light)] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--brand-orange)] to-[var(--brand-pink)] flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-[var(--text-primary)]">Générer un post</h2>
                    <p className="text-xs text-[var(--text-muted)]">L'IA crée du contenu optimisé pour vous</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowGenerateModal(false)}
                  className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-[var(--text-muted)]" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                {/* Topic */}
                <div>
                  <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">
                    Sujet du post
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Les tendances SEO 2025"
                    className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all"
                  />
                </div>

                {/* Channel */}
                <div>
                  <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">
                    Canal de publication
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {["linkedin", "twitter", "blog"].map((channel) => {
                      const Icon = channelIcons[channel];
                      const style = channelColors[channel];
                      return (
                        <button
                          key={channel}
                          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 ${style.border} ${style.bg} hover:opacity-80 transition-all`}
                        >
                          <Icon className={`w-5 h-5 ${style.text}`} />
                          <span className={`text-xs font-medium ${style.text} capitalize`}>{channel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tone */}
                <div>
                  <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">
                    Ton du contenu
                  </label>
                  <select className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all appearance-none">
                    <option>Professionnel & Expert</option>
                    <option>Décontracté & Accessible</option>
                    <option>Inspirant & Motivant</option>
                    <option>Éducatif & Pédagogue</option>
                  </select>
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-t border-[var(--border-light)] flex gap-3">
                <button
                  onClick={() => setShowGenerateModal(false)}
                  className="flex-1 py-3 rounded-xl border border-[var(--border-light)] text-sm font-medium text-[var(--text-secondary)] hover:bg-white transition-colors"
                >
                  Annuler
                </button>
                <button className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)] text-white text-sm font-medium hover:opacity-90 transition-all flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Générer
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

