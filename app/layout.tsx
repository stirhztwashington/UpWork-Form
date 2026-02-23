import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import { CookieNotice } from "@/components/cookie-notice";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com");

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Multi-Step Lead Form Demo | Native ClickFunnels Opt-in",
    template: "%s | Multi-Step Lead Demo",
  },
  description:
    "Next.js 14 demo for a premium multi-step lead form with native ClickFunnels opt-in integration.",
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "/",
    title: "Multi-Step Lead Form Demo",
    description:
      "Premium UX + ClickFunnels native submit integration for contacts, tags, and workflows.",
    siteName: "Multi-Step Lead Demo",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" data-theme="a">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        <div className="app-frame">
          <SiteHeader />
          <main className="app-main">{children}</main>
          <SiteFooter />
        </div>
        <CookieNotice />
      </body>
    </html>
  );
}
