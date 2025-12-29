"use client";

import { motion } from "framer-motion";
import Header from "@/components/dashboard/Header";
import {
  User,
  Building2,
  CreditCard,
  Users,
  Bell,
  Shield,
  Plug,
  ChevronRight,
  Camera,
  Check,
  Crown,
  Sparkles,
  ExternalLink,
  Linkedin,
  Twitter,
  Globe,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const tabs = [
  { id: "profile", label: "Profil", icon: User },
  { id: "company", label: "Entreprise", icon: Building2 },
  { id: "subscription", label: "Abonnement", icon: CreditCard },
  { id: "team", label: "Équipe", icon: Users },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Sécurité", icon: Shield },
  { id: "integrations", label: "Intégrations", icon: Plug },
];

const teamMembers = [
  { name: "Martin Chevalier", email: "martin@example.com", role: "Admin", avatar: "MC", status: "active" },
  { name: "Sophie Martin", email: "sophie@example.com", role: "Éditeur", avatar: "SM", status: "active" },
  { name: "Thomas Dubois", email: "thomas@example.com", role: "Lecteur", avatar: "TD", status: "pending" },
];

const integrations = [
  { name: "LinkedIn", icon: Linkedin, status: "connected", color: "bg-blue-500" },
  { name: "Twitter/X", icon: Twitter, status: "connected", color: "bg-sky-500" },
  { name: "Google Analytics", icon: Globe, status: "disconnected", color: "bg-amber-500" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <>
      <Header title="Paramètres" subtitle="Gérez votre compte et vos préférences" />

      <main className="p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Tabs Sidebar */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="lg:w-64 shrink-0"
          >
            <nav className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm p-2 space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-[var(--brand-orange)]/10 text-[var(--brand-orange)]"
                        : "text-[var(--text-secondary)] hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </motion.div>

          {/* Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ delay: 0.1 }}
            className="flex-1"
          >
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[var(--border-light)]">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">Informations personnelles</h2>
                  <p className="text-sm text-[var(--text-muted)]">Mettez à jour vos informations de profil</p>
                </div>
                <div className="p-6 space-y-6">
                  {/* Avatar */}
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-white text-2xl font-bold">
                        MC
                      </div>
                      <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-[var(--text-primary)] text-white flex items-center justify-center hover:bg-slate-700 transition-colors">
                        <Camera className="w-4 h-4" />
                      </button>
                    </div>
                    <div>
                      <h3 className="font-medium text-[var(--text-primary)]">Photo de profil</h3>
                      <p className="text-sm text-[var(--text-muted)]">JPG, PNG ou GIF. Max 2MB.</p>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Prénom</label>
                      <input
                        type="text"
                        defaultValue="Martin"
                        className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Nom</label>
                      <input
                        type="text"
                        defaultValue="Chevalier"
                        className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Email</label>
                      <input
                        type="email"
                        defaultValue="martin@example.com"
                        className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Bio</label>
                      <textarea
                        rows={3}
                        defaultValue="Founder & CEO de mon SaaS. Passionné par le growth marketing et l'IA."
                        className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border-t border-[var(--border-light)] flex justify-end gap-3">
                  <button className="px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                    Annuler
                  </button>
                  <button className="px-6 py-2 bg-[var(--text-primary)] text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors">
                    Enregistrer
                  </button>
                </div>
              </div>
            )}

            {/* Company Tab */}
            {activeTab === "company" && (
              <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[var(--border-light)]">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">Informations de l'entreprise</h2>
                  <p className="text-sm text-[var(--text-muted)]">Détails de votre SaaS et de votre marché</p>
                </div>
                <div className="p-6 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Nom du SaaS</label>
                      <input
                        type="text"
                        defaultValue="Mon Super SaaS"
                        className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">URL du site</label>
                      <input
                        type="text"
                        defaultValue="https://monsupersaas.com"
                        className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Secteur</label>
                      <select className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all appearance-none">
                        <option>SaaS B2B</option>
                        <option>SaaS B2C</option>
                        <option>E-commerce</option>
                        <option>Marketplace</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Taille d'équipe</label>
                      <select className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all appearance-none">
                        <option>Solo founder</option>
                        <option>2-5 personnes</option>
                        <option>6-20 personnes</option>
                        <option>20+ personnes</option>
                      </select>
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Client idéal (ICP)</label>
                      <textarea
                        rows={3}
                        defaultValue="Founders de SaaS early-stage, PME tech qui veulent scaler leur acquisition organique"
                        className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-slate-50 border-t border-[var(--border-light)] flex justify-end gap-3">
                  <button className="px-4 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                    Annuler
                  </button>
                  <button className="px-6 py-2 bg-[var(--text-primary)] text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors">
                    Enregistrer
                  </button>
                </div>
              </div>
            )}

            {/* Subscription Tab */}
            {activeTab === "subscription" && (
              <div className="space-y-6">
                {/* Current Plan */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Crown className="w-5 h-5 text-amber-400" />
                        <span className="text-sm font-medium text-amber-400">Plan actuel</span>
                      </div>
                      <h2 className="text-2xl font-bold mb-1">Growth</h2>
                      <p className="text-slate-400 text-sm">Renouvelé le 15 janvier 2025</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold">99€<span className="text-lg text-slate-400">/mois</span></p>
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-4 mb-6">
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-2xl font-bold">∞</p>
                      <p className="text-xs text-slate-400">Scripts/mois</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-2xl font-bold">3</p>
                      <p className="text-xs text-slate-400">Canaux actifs</p>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4">
                      <p className="text-2xl font-bold">1</p>
                      <p className="text-xs text-slate-400">Membre d'équipe</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Link
                      href="/pricing"
                      className="flex-1 py-3 bg-white text-slate-900 rounded-xl text-sm font-medium text-center hover:bg-slate-100 transition-colors"
                    >
                      Passer à Scale
                    </Link>
                    <button className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-colors">
                      Gérer l'abonnement
                    </button>
                  </div>
                </div>

                {/* Billing History */}
                <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-[var(--border-light)]">
                    <h2 className="text-lg font-semibold text-[var(--text-primary)]">Historique de facturation</h2>
                  </div>
                  <div className="divide-y divide-[var(--border-light)]">
                    {[
                      { date: "15 déc. 2024", amount: "99.00€", status: "Payé" },
                      { date: "15 nov. 2024", amount: "99.00€", status: "Payé" },
                      { date: "15 oct. 2024", amount: "99.00€", status: "Payé" },
                    ].map((invoice, i) => (
                      <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div>
                          <p className="font-medium text-[var(--text-primary)]">{invoice.date}</p>
                          <p className="text-sm text-[var(--text-muted)]">Plan Growth</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-xs font-medium rounded-full">
                            {invoice.status}
                          </span>
                          <span className="font-medium text-[var(--text-primary)]">{invoice.amount}</span>
                          <button className="text-[var(--brand-orange)] hover:underline text-sm">
                            Télécharger
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Team Tab */}
            {activeTab === "team" && (
              <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[var(--border-light)] flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-[var(--text-primary)]">Membres de l'équipe</h2>
                    <p className="text-sm text-[var(--text-muted)]">Gérez l'accès de votre équipe</p>
                  </div>
                  <button className="px-4 py-2 bg-[var(--text-primary)] text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Inviter
                  </button>
                </div>
                <div className="divide-y divide-[var(--border-light)]">
                  {teamMembers.map((member, i) => (
                    <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center text-white text-sm font-bold">
                          {member.avatar}
                        </div>
                        <div>
                          <p className="font-medium text-[var(--text-primary)]">{member.name}</p>
                          <p className="text-sm text-[var(--text-muted)]">{member.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {member.status === "pending" && (
                          <span className="px-2 py-1 bg-amber-50 text-amber-600 text-xs font-medium rounded-full">
                            En attente
                          </span>
                        )}
                        <select className="px-3 py-1.5 bg-slate-50 border border-[var(--border-light)] rounded-lg text-sm">
                          <option>{member.role}</option>
                          <option>Admin</option>
                          <option>Éditeur</option>
                          <option>Lecteur</option>
                        </select>
                        <button className="text-red-500 hover:text-red-600 text-sm font-medium">
                          Retirer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[var(--border-light)]">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">Préférences de notification</h2>
                  <p className="text-sm text-[var(--text-muted)]">Configurez vos alertes</p>
                </div>
                <div className="p-6 space-y-6">
                  {[
                    { title: "Nouveaux scripts générés", description: "Recevez une alerte quand un script est prêt" },
                    { title: "Rappels de publication", description: "Notifications pour les posts planifiés" },
                    { title: "Rapports hebdomadaires", description: "Résumé des performances chaque semaine" },
                    { title: "Alertes de performance", description: "Quand un post dépasse vos objectifs" },
                    { title: "Emails marketing", description: "Nouveautés et tips d'OrgAnic AI" },
                  ].map((notif, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-[var(--text-primary)]">{notif.title}</p>
                        <p className="text-sm text-[var(--text-muted)]">{notif.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={i < 4} className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand-orange)]"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-[var(--border-light)]">
                    <h2 className="text-lg font-semibold text-[var(--text-primary)]">Changer le mot de passe</h2>
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Mot de passe actuel</label>
                      <input
                        type="password"
                        className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Nouveau mot de passe</label>
                      <input
                        type="password"
                        className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--text-secondary)] mb-2 block">Confirmer le mot de passe</label>
                      <input
                        type="password"
                        className="w-full px-4 py-3 bg-slate-50 border border-[var(--border-light)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange)]/20 focus:border-[var(--brand-orange)] transition-all"
                      />
                    </div>
                  </div>
                  <div className="p-6 bg-slate-50 border-t border-[var(--border-light)] flex justify-end">
                    <button className="px-6 py-2 bg-[var(--text-primary)] text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors">
                      Mettre à jour
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-[var(--border-light)]">
                    <h2 className="text-lg font-semibold text-[var(--text-primary)]">Authentification à deux facteurs</h2>
                  </div>
                  <div className="p-6 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">Protection 2FA</p>
                      <p className="text-sm text-[var(--text-muted)]">Ajoutez une couche de sécurité supplémentaire</p>
                    </div>
                    <button className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-sm font-medium hover:bg-emerald-100 transition-colors flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Activer
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Integrations Tab */}
            {activeTab === "integrations" && (
              <div className="bg-white rounded-2xl border border-[var(--border-light)] shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[var(--border-light)]">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">Intégrations</h2>
                  <p className="text-sm text-[var(--text-muted)]">Connectez vos outils préférés</p>
                </div>
                <div className="divide-y divide-[var(--border-light)]">
                  {integrations.map((integration, i) => {
                    const Icon = integration.icon;
                    return (
                      <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-xl ${integration.color} flex items-center justify-center`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-medium text-[var(--text-primary)]">{integration.name}</p>
                            <p className="text-sm text-[var(--text-muted)]">
                              {integration.status === "connected" ? "Connecté" : "Non connecté"}
                            </p>
                          </div>
                        </div>
                        {integration.status === "connected" ? (
                          <button className="px-4 py-2 text-red-500 hover:bg-red-50 rounded-xl text-sm font-medium transition-colors">
                            Déconnecter
                          </button>
                        ) : (
                          <button className="px-4 py-2 bg-[var(--text-primary)] text-white rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
                            Connecter
                            <ExternalLink className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </>
  );
}

