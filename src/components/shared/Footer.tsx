"use client";

import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";

const footerLinks = {
  produit: [
    { label: "Comment ça marche", href: "#how-it-works" },
    { label: "Tarifs", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  ressources: [
    { label: "Blog", href: "#" },
    { label: "Guide SEO", href: "#" },
    { label: "Comparateur", href: "#" },
  ],
  entreprise: [
    { label: "À propos", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Accès client", href: "/login" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-[var(--border-light)]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Main footer content */}
        <div className="grid md:grid-cols-12 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-4">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[var(--brand-orange)] via-[var(--brand-pink)] to-[var(--brand-magenta)] flex items-center justify-center text-white text-[10px] font-bold">
                OA
              </div>
              <span className="font-semibold text-[var(--text-primary)] tracking-tight text-sm">
                OrgAnic AI
              </span>
            </Link>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs">
              Le partenaire IA qui scale l'acquisition organique des SaaS. Arrêtez de poster au hasard, exécutez une stratégie data-driven.
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-2 md:col-start-7">
            <h4 className="font-semibold text-[var(--text-primary)] text-xs uppercase tracking-wider mb-4">
              Produit
            </h4>
            <ul className="space-y-3">
              {footerLinks.produit.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold text-[var(--text-primary)] text-xs uppercase tracking-wider mb-4">
              Ressources
            </h4>
            <ul className="space-y-3">
              {footerLinks.ressources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-semibold text-[var(--text-primary)] text-xs uppercase tracking-wider mb-4">
              Entreprise
            </h4>
            <ul className="space-y-3">
              {footerLinks.entreprise.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[var(--border-light)] gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} OrgAnic AI. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </Link>
            <Link
              href="#"
              className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Mail className="w-4 h-4" />
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

