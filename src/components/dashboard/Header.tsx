"use client";

import { Bell, Search, Sparkles, Command } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [notifications] = useState([
    { id: 1, text: "Nouveau script disponible", time: "Il y a 2h" },
    { id: 2, text: "Votre post LinkedIn a atteint 1k vues", time: "Il y a 5h" },
  ]);
  const [showNotifs, setShowNotifs] = useState(false);

  return (
    <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-[var(--border-light)] px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Title */}
      <div>
        <h1 className="text-lg font-semibold text-[var(--text-primary)]">{title}</h1>
        {subtitle && (
          <p className="text-sm text-[var(--text-muted)]">{subtitle}</p>
        )}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <button
          onClick={() => setShowSearch(true)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-sm text-[var(--text-muted)] transition-colors"
        >
          <Search className="w-4 h-4" />
          <span className="hidden sm:inline">Rechercher...</span>
          <kbd className="hidden md:flex items-center gap-0.5 ml-2 px-1.5 py-0.5 bg-white rounded text-[10px] font-medium text-slate-400 border border-slate-200">
            <Command className="w-2.5 h-2.5" />K
          </kbd>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
          >
            <Bell className="w-5 h-5 text-[var(--text-secondary)]" />
            {notifications.length > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-[var(--brand-orange)] rounded-full" />
            )}
          </button>

          {/* Notifications dropdown */}
          <AnimatePresence>
            {showNotifs && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowNotifs(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-[var(--border-light)] overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-[var(--border-light)] flex items-center justify-between">
                    <h3 className="font-semibold text-[var(--text-primary)]">Notifications</h3>
                    <span className="text-xs text-[var(--text-muted)]">{notifications.length} nouvelles</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className="p-4 hover:bg-slate-50 transition-colors cursor-pointer border-b border-[var(--border-light)] last:border-0"
                      >
                        <p className="text-sm text-[var(--text-primary)] mb-1">{notif.text}</p>
                        <p className="text-xs text-[var(--text-muted)]">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 bg-slate-50 border-t border-[var(--border-light)]">
                    <button className="w-full text-sm text-[var(--brand-orange)] font-medium hover:underline">
                      Voir toutes les notifications
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Quick generate */}
        <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--brand-orange)] to-[var(--brand-pink)] text-white rounded-xl text-sm font-medium hover:opacity-90 transition-all shadow-lg shadow-orange-500/20">
          <Sparkles className="w-4 h-4" />
          Générer
        </button>
      </div>

      {/* Search Modal */}
      <AnimatePresence>
        {showSearch && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50"
              onClick={() => setShowSearch(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-xl bg-white rounded-2xl shadow-2xl shadow-slate-300/50 border border-[var(--border-light)] overflow-hidden z-50"
            >
              <div className="flex items-center gap-3 p-4 border-b border-[var(--border-light)]">
                <Search className="w-5 h-5 text-[var(--text-muted)]" />
                <input
                  type="text"
                  placeholder="Rechercher des posts, scripts, analytics..."
                  className="flex-1 bg-transparent outline-none text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                  autoFocus
                />
                <kbd className="px-2 py-1 bg-slate-100 rounded text-xs font-medium text-slate-400">
                  ESC
                </kbd>
              </div>
              <div className="p-4">
                <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-3">Suggestions</p>
                <div className="space-y-2">
                  {["Scripts LinkedIn récents", "Performance du mois", "Calendrier cette semaine"].map((item) => (
                    <button
                      key={item}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors text-left"
                    >
                      <Search className="w-4 h-4 text-[var(--text-muted)]" />
                      <span className="text-sm text-[var(--text-secondary)]">{item}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

