"use client";

import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Linkedin,
  Twitter,
  Newspaper,
  Clock,
  CheckCircle2,
  Target,
  TrendingUp,
  Zap,
  MoreHorizontal,
} from "lucide-react";
import { useState } from "react";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const channelIcons: Record<string, typeof Linkedin> = {
  linkedin: Linkedin,
  twitter: Twitter,
  blog: Newspaper,
};

const channelColors: Record<string, string> = {
  linkedin: "bg-blue-500",
  twitter: "bg-sky-500",
  blog: "bg-purple-500",
};

// Generate calendar days
const generateCalendarDays = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startPadding = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
  
  const days: { date: Date; isCurrentMonth: boolean }[] = [];
  
  // Previous month padding
  for (let i = startPadding - 1; i >= 0; i--) {
    const date = new Date(year, month, -i);
    days.push({ date, isCurrentMonth: false });
  }
  
  // Current month
  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push({ date: new Date(year, month, i), isCurrentMonth: true });
  }
  
  // Next month padding
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    days.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
  }
  
  return days;
};

// Sample scheduled posts
const scheduledPosts: Record<string, { id: number; title: string; channel: string; time: string; status: string }[]> = {
  "2024-12-29": [
    { id: 1, title: "Comment j'ai multiplié mon trafic par 3", channel: "twitter", time: "10:00", status: "scheduled" },
  ],
  "2024-12-30": [
    { id: 2, title: "Les 5 métriques qui comptent vraiment", channel: "linkedin", time: "09:00", status: "scheduled" },
    { id: 3, title: "Thread: L'art du storytelling B2B", channel: "twitter", time: "14:00", status: "scheduled" },
  ],
  "2024-12-31": [
    { id: 4, title: "Bilan 2024 et objectifs 2025", channel: "linkedin", time: "11:00", status: "scheduled" },
  ],
  "2025-01-02": [
    { id: 5, title: "Le guide SEO pour bien démarrer 2025", channel: "blog", time: "08:00", status: "scheduled" },
  ],
  "2025-01-03": [
    { id: 6, title: "Comment optimiser votre profil LinkedIn", channel: "linkedin", time: "10:00", status: "scheduled" },
  ],
};

const weeklyGoals = [
  { label: "Posts à publier", current: 3, target: 5, icon: Target },
  { label: "Engagement visé", current: 2400, target: 5000, icon: TrendingUp },
  { label: "Leads estimés", current: 8, target: 15, icon: Zap },
];

export default function StrategyPage() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(today);
  const [view, setView] = useState<"month" | "week">("month");

  const calendarDays = generateCalendarDays(currentDate.getFullYear(), currentDate.getMonth());
  
  const monthNames = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];
  
  const dayNames = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + direction, 1));
  };

  const formatDateKey = (date: Date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  const isToday = (date: Date) => {
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return selectedDate && date.toDateString() === selectedDate.toDateString();
  };

  const selectedDatePosts = selectedDate ? scheduledPosts[formatDateKey(selectedDate)] || [] : [];

  return (
    <>
      <Header title="Stratégie" subtitle="Calendrier éditorial" />

      <main className="p-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="lg:col-span-2 bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden"
          >
            {/* Calendar Header */}
            <div className="p-5 border-b border-[var(--border-light)] flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <div className="flex gap-1">
                  <button
                    onClick={() => navigateMonth(-1)}
                    className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4 text-[var(--text-muted)]" />
                  </button>
                  <button
                    onClick={() => navigateMonth(1)}
                    className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1))}
                  className="px-3 py-1.5 text-xs font-medium text-[var(--brand-orange)] hover:bg-orange-50 rounded-lg transition-colors"
                >
                  Aujourd'hui
                </button>
                <div className="flex bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => setView("week")}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                      view === "week" ? "bg-white text-[var(--text-primary)] shadow-sm" : "text-[var(--text-muted)]"
                    }`}
                  >
                    Semaine
                  </button>
                  <button
                    onClick={() => setView("month")}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                      view === "month" ? "bg-white text-[var(--text-primary)] shadow-sm" : "text-[var(--text-muted)]"
                    }`}
                  >
                    Mois
                  </button>
                </div>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="p-4">
              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map((day) => (
                  <div key={day} className="text-center text-xs font-semibold text-[var(--text-muted)] py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-1">
                {calendarDays.map((day, index) => {
                  const dateKey = formatDateKey(day.date);
                  const posts = scheduledPosts[dateKey] || [];
                  const hasEvents = posts.length > 0;

                  return (
                    <button
                      key={index}
                      onClick={() => setSelectedDate(day.date)}
                      className={`relative min-h-[80px] p-2 rounded-xl text-left transition-all ${
                        !day.isCurrentMonth
                          ? "text-[var(--text-muted)]/50"
                          : isSelected(day.date)
                          ? "bg-[var(--brand-orange)]/10 border-2 border-[var(--brand-orange)]"
                          : isToday(day.date)
                          ? "bg-slate-100"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <span className={`text-sm font-medium ${
                        isToday(day.date) 
                          ? "w-7 h-7 rounded-full bg-[var(--brand-orange)] text-white flex items-center justify-center" 
                          : ""
                      }`}>
                        {day.date.getDate()}
                      </span>
                      
                      {/* Event Indicators */}
                      {hasEvents && (
                        <div className="mt-1 space-y-1">
                          {posts.slice(0, 2).map((post) => {
                            const Icon = channelIcons[post.channel];
                            return (
                              <div
                                key={post.id}
                                className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] ${channelColors[post.channel]} text-white truncate`}
                              >
                                <Icon className="w-2.5 h-2.5 shrink-0" />
                                <span className="truncate">{post.time}</span>
                              </div>
                            );
                          })}
                          {posts.length > 2 && (
                            <span className="text-[10px] text-[var(--text-muted)]">
                              +{posts.length - 2} more
                            </span>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Selected Day Details */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden"
            >
              <div className="p-5 border-b border-[var(--border-light)] flex items-center justify-between">
                <div>
                  <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
                    {selectedDate ? dayNames[(selectedDate.getDay() + 6) % 7] : "—"}
                  </p>
                  <h3 className="font-semibold text-[var(--text-primary)]">
                    {selectedDate ? `${selectedDate.getDate()} ${monthNames[selectedDate.getMonth()]}` : "Sélectionnez un jour"}
                  </h3>
                </div>
                <button className="w-8 h-8 rounded-lg bg-[var(--brand-orange)] hover:bg-orange-600 flex items-center justify-center transition-colors">
                  <Plus className="w-4 h-4 text-white" />
                </button>
              </div>

              <div className="p-5">
                {selectedDatePosts.length > 0 ? (
                  <div className="space-y-3">
                    {selectedDatePosts.map((post) => {
                      const Icon = channelIcons[post.channel];
                      return (
                        <div
                          key={post.id}
                          className="p-4 rounded-xl bg-slate-50 border border-[var(--border-light)] hover:border-[var(--brand-orange)] transition-colors group"
                        >
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div className={`w-8 h-8 rounded-lg ${channelColors[post.channel]} flex items-center justify-center`}>
                              <Icon className="w-4 h-4 text-white" />
                            </div>
                            <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                              <MoreHorizontal className="w-4 h-4 text-[var(--text-muted)]" />
                            </button>
                          </div>
                          <h4 className="font-medium text-sm text-[var(--text-primary)] mb-2 line-clamp-2">
                            {post.title}
                          </h4>
                          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{post.time}</span>
                            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-600 font-medium">
                              Planifié
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-slate-100 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-[var(--text-muted)]" />
                    </div>
                    <p className="text-sm text-[var(--text-muted)]">
                      Aucun post prévu ce jour
                    </p>
                    <button className="mt-3 text-sm text-[var(--brand-orange)] font-medium hover:underline">
                      + Ajouter un post
                    </button>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Weekly Goals */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm p-5"
            >
              <h3 className="font-semibold text-[var(--text-primary)] mb-4">Objectifs de la semaine</h3>
              <div className="space-y-4">
                {weeklyGoals.map((goal) => {
                  const Icon = goal.icon;
                  const progress = (goal.current / goal.target) * 100;
                  return (
                    <div key={goal.label}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-[var(--text-muted)]" />
                          <span className="text-sm text-[var(--text-secondary)]">{goal.label}</span>
                        </div>
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {goal.current}/{goal.target}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(progress, 100)}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={`h-full rounded-full ${
                            progress >= 100 
                              ? "bg-emerald-500" 
                              : progress >= 60 
                              ? "bg-[var(--brand-orange)]" 
                              : "bg-amber-500"
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-5 text-white"
            >
              <h3 className="font-semibold mb-3">Ce mois-ci</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-xs text-slate-400">Posts publiés</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">8.4K</p>
                  <p className="text-xs text-slate-400">Vues totales</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">24</p>
                  <p className="text-xs text-slate-400">Leads générés</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-emerald-400">+18%</p>
                  <p className="text-xs text-slate-400">vs mois dernier</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}

