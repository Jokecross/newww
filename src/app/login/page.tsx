"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Lock, Eye, ArrowRight, Fingerprint, Check, Shield, Sparkles } from "lucide-react";
import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex relative">
      {/* Background Gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-orange-50/50 via-pink-50/30 to-transparent pointer-events-none" />
      
      {/* Grid pattern with radial fade */}
      <div className="fixed inset-0 bg-grid-fade pointer-events-none" />

      {/* Left side - Value prop */}
      <div className="hidden lg:flex lg:w-1/2 relative p-12 flex-col justify-between">
        <div className="relative z-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 mb-16">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--brand-orange)] via-[var(--brand-pink)] to-[var(--brand-magenta)] flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-[var(--brand-orange)]/20">
              OA
            </div>
            <span className="font-semibold text-[var(--text-primary)] tracking-tight">
              OrgAnic AI
            </span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[var(--border-light)] shadow-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Plateforme IA
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-semibold text-[var(--text-primary)] leading-tight mb-6">
              Reprenez le contrôle de votre acquisition organique.
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-md leading-relaxed mb-10">
              Connectez-vous pour piloter vos stratégies IA, suivre vos KPIs et publier les assets générés par OrgAnic AI.
            </p>

            {/* Stats cards */}
            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                { value: "6h/sem", label: "Temps gagné", sublabel: "Automatisation" },
                { value: "+127%", label: "Leads", sublabel: "ICP ciblée" },
                { value: "1 200+", label: "Confiance", sublabel: "founders & makers" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="bg-white border border-[var(--border-light)] rounded-2xl p-4 shadow-sm"
                >
                  <p className="label text-[var(--text-muted)] mb-1">{stat.label}</p>
                  <p className="text-xl font-bold text-[var(--text-primary)]">{stat.value}</p>
                  <p className="text-xs text-[var(--text-muted)]">{stat.sublabel}</p>
                </motion.div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Check, label: "Auth sécurisée", color: "text-emerald-500" },
                { icon: Shield, label: "Données chiffrées", color: "text-blue-500" },
                { icon: Sparkles, label: "Assets prêts", color: "text-amber-500" },
              ].map((badge, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 bg-white border border-[var(--border-light)] rounded-full px-3 py-1.5 text-xs text-[var(--text-secondary)]"
                >
                  <badge.icon className={`w-3.5 h-3.5 ${badge.color}`} />
                  {badge.label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <Link href="/" className="flex lg:hidden items-center gap-2.5 mb-8 justify-center">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--brand-orange)] via-[var(--brand-pink)] to-[var(--brand-magenta)] flex items-center justify-center text-white text-xs font-bold">
              OA
            </div>
            <span className="font-semibold text-[var(--text-primary)] tracking-tight">
              OrgAnic AI
            </span>
          </Link>

          {/* Form card */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl shadow-slate-300/40 border border-[var(--border-light)] relative z-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="label text-[var(--brand-orange)] mb-1">Connexion</p>
                <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                  Accédez à votre espace
                </h2>
              </div>
              <span className="text-xs text-[var(--text-muted)]">Support 24/7</span>
            </div>

            <form className="space-y-5">
              {/* Email */}
              <div>
                <label className="label text-[var(--text-secondary)] mb-2 block">
                  Email pro
                </label>
                <div className="flex items-center gap-3 bg-[var(--bg-primary)] border border-[var(--border-light)] rounded-xl px-4 py-3.5 focus-within:border-[var(--brand-orange)] focus-within:ring-4 focus-within:ring-orange-100 transition-all">
                  <Mail className="w-4 h-4 text-[var(--text-muted)]" />
                  <input
                    type="email"
                    placeholder="vous@startup.com"
                    className="w-full bg-transparent outline-none text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="label text-[var(--text-secondary)]">Mot de passe</label>
                  <Link href="#" className="text-xs text-[var(--brand-orange)] hover:underline">
                    Mot de passe oublié ?
                  </Link>
                </div>
                <div className="flex items-center gap-3 bg-[var(--bg-primary)] border border-[var(--border-light)] rounded-xl px-4 py-3.5 focus-within:border-[var(--brand-orange)] focus-within:ring-4 focus-within:ring-orange-100 transition-all">
                  <Lock className="w-4 h-4 text-[var(--text-muted)]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="w-full bg-transparent outline-none text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-[var(--text-muted)]">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-[var(--border-light)] text-[var(--brand-orange)] focus:ring-[var(--brand-orange)]"
                  />
                  Se souvenir de moi
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full btn btn-primary flex items-center justify-center gap-2 !py-4 !rounded-xl"
              >
                Se connecter
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="h-px flex-1 bg-[var(--border-light)]" />
              <span className="text-xs text-[var(--text-muted)]">ou</span>
              <div className="h-px flex-1 bg-[var(--border-light)]" />
            </div>

            {/* Social login */}
            <div className="grid grid-cols-2 gap-3">
              <button className="w-full bg-white border border-[var(--border-light)] hover:border-slate-300 text-[var(--text-secondary)] font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2.5 text-sm">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </button>
              <button className="w-full bg-[var(--text-primary)] text-white border border-[var(--text-primary)] hover:bg-slate-800 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-sm">
                <Fingerprint className="w-4 h-4" />
                SSO
              </button>
            </div>

            {/* Sign up link */}
            <p className="text-center text-sm text-[var(--text-muted)] mt-6">
              Nouveau ?{" "}
              <Link href="/signup" className="text-[var(--brand-orange)] font-semibold hover:underline">
                Créer un compte
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

