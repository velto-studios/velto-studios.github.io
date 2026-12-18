import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { COMPANY_EMAIL, WHATSAPP_URL } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://velto-studios.github.io"),
  title: {
    default: "Velto Studios — Software, AI and social media builds that launch faster",
    template: "%s — Velto Studios",
  },
  description:
    "Velto Studios builds web apps, mobile apps, AI assistants, automations and social media programmes in fixed-price sprints for businesses in the US, UK, EU, Canada, Australia, UAE and Singapore.",
  openGraph: {
    title: "Velto Studios — Software, AI and social media, built in fixed-price sprints",
    description: "Launch weeks earlier than hiring. You approve the written scope, and we hand you a tested milestone.",
    type: "website",
    url: "https://velto-studios.github.io/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Velto Studios" }],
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
