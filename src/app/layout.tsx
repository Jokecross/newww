import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OrgAnic AI - Votre partenaire IA marketing organique",
  description: "L'IA qui analyse votre SaaS et génère une stratégie de marketing organique personnalisée. Scalez votre acquisition en pilote automatique.",
  keywords: ["marketing organique", "SaaS", "IA", "growth", "acquisition", "contenu"],
  authors: [{ name: "OrgAnic AI" }],
  openGraph: {
    title: "OrgAnic AI - Votre partenaire IA marketing organique",
    description: "Scalez votre SaaS avec une stratégie de marketing organique générée par IA.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
