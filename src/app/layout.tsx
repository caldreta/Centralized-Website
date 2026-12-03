import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree, Geist_Mono } from "next/font/google";

import { Assistant } from "@/components/assistant";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isDatabaseConfigured } from "@/lib/pharmalink/source";

import "./globals.css";

const figtree = Figtree({ variable: "--font-sans", subsets: ["latin"] });
const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "PharmaLink: find medicines near you",
    template: "%s · PharmaLink",
  },
  description:
    "Check which participating pharmacies in Trece Martires, Tanza and General Trias have your medicine in stock before you travel.",
};

export const viewport: Viewport = {
  themeColor: "#2f50c8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const demo = !isDatabaseConfigured();
  return (
    <html lang="en" className={`${figtree.variable} ${display.variable} ${geistMono.variable} h-full antialiased`}>
      {/* pb-16 keeps content clear of the phone tab bar */}
      <body className="flex min-h-full flex-col pb-16 sm:pb-0">
        {demo && (
          <div className="border-b border-amber-200/70 bg-amber-50 px-4 py-1.5 text-center text-xs text-amber-900">
            <strong>Demo data.</strong> Stock levels are samples until the site is connected to
            the PharmaLink database.
          </div>
        )}
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {children}
        </main>
        <SiteFooter />
        <Assistant />
      </body>
    </html>
  );
}
