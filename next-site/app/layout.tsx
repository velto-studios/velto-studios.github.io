import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import FloatCta from "@/components/FloatCta";
import Pointer from "@/components/Pointer";
import ScrollFx from "@/components/ScrollFx";
import { COMPANY_EMAIL, WHATSAPP_URL } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://velto-studios.github.io"),
  title: {
    default: "Velto Studios LLP — we find where you lose customers, then build the fix",
    template: "%s — Velto Studios LLP",
  },
  description:
    "Velto Studios LLP is a growth studio that ships: we find where your business loses customers, then build the working fix in one fixed-price sprint. Web apps, AI assistants and automations for businesses in the US, UK, EU, Canada, Australia, UAE and Singapore.",
  openGraph: {
    title: "Velto Studios LLP — we find where you lose customers, then build the fix",
    description: "Launch weeks earlier than hiring. You approve the written scope, and we hand you a tested milestone.",
    type: "website",
    url: "https://velto-studios.github.io/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Velto Studios LLP" }],
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Velto Studios LLP",
  url: "https://velto-studios.github.io/",
  email: COMPANY_EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kanpur",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <header className="site-header">
          <div className="container">
            <Link className="brand" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/velto-mark.svg" alt="" width={38} height={38} />
              <span className="brand-name">
                Velto <span>Studios</span>
              </span>
            </Link>
            <nav className="site-nav" aria-label="Main">
              <Link href="/#services">Services</Link>
              <Link href="/#offer">Launch Sprint</Link>
              <Link href="/#how">How it works</Link>
              <Link href="/#work">Work</Link>
              <Link href="/#faq">FAQ</Link>
              <Link className="nav-cta" href="/contact">Start a project</Link>
            </nav>
          </div>
        </header>

        <main>{children}</main>
        <Pointer />
        <FloatCta />
        <ScrollFx />

        <a className="wa-float" href={WHATSAPP_URL} aria-label="Message Velto Studios LLP on WhatsApp">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
            <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.42 1.27 4.86L2 22l5.32-1.32a9.9 9.9 0 0 0 4.72 1.2h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm5.8 14.06c-.24.68-1.4 1.3-1.93 1.35-.5.05-.96.22-3.2-.7-2.7-1.1-4.4-3.9-4.53-4.08-.13-.18-1.08-1.45-1.08-2.77 0-1.31.69-1.96.93-2.23.24-.27.53-.33.7-.33.18 0 .35 0 .5.01.16.01.38-.06.59.45.21.51.72 1.77.78 1.9.06.13.1.28.02.45-.09.18-.13.28-.26.44-.13.15-.28.34-.4.46-.13.13-.27.28-.12.54.15.26.66 1.09 1.42 1.76.98.87 1.8 1.14 2.06 1.27.26.13.41.11.56-.07.15-.18.65-.76.82-1.02.18-.26.35-.21.59-.13.24.09 1.5.71 1.76.84.26.13.43.2.5.31.06.11.06.66-.18 1.34Z" />
          </svg>
          <span>WhatsApp</span>
        </a>

        <footer className="site-footer">
          <div className="container">
            <div className="footer-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/velto-mark.svg" alt="" width={32} height={32} />
              <span>
                Velto <span style={{ color: "#57c4c2" }}>Studios</span>
              </span>
            </div>
            <p>
              Velto Studios LLP · Kanpur, India ·{" "}
              <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
            </p>
            <p>
              <a href={WHATSAPP_URL}>Message Velto Studios on WhatsApp</a> ·{" "}
              <a href={`mailto:${COMPANY_EMAIL}`}>Email Velto Studios</a>
            </p>
            <p>
              <Link href="/privacy">Privacy</Link> · <Link href="/contact">Contact</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
