import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import FloatCta from "@/components/FloatCta";
import Pointer from "@/components/Pointer";
import ScrollFx from "@/components/ScrollFx";
import ScrollProgress from "@/components/ScrollProgress";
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
    "Velto Studios is a growth studio that ships: we find where your business loses customers, then build the working fix in one fixed-price sprint. Web apps, AI assistants and automations for businesses in the US, UK, EU, Canada, Australia, UAE and Singapore.",
  alternates: { canonical: "https://velto-studios.github.io/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Velto Studios LLP — we find where you lose customers, then build the fix",
    description: "Launch weeks earlier than hiring. You approve the written scope, and we hand you a tested milestone.",
    type: "website",
    url: "https://velto-studios.github.io/",
    siteName: "Velto Studios LLP",
    locale: "en_GB",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Velto Studios" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Velto Studios LLP — we find where you lose customers, then build the fix",
    description: "Launch weeks earlier than hiring. You approve the written scope, and we hand you a tested milestone.",
    images: ["/og-image.png"],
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

const SITE = "https://velto-studios.github.io";

// One graph, referenced by @id so the FAQ and page nodes can point at it.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "Velto Studios LLP",
      alternateName: "Velto Studios",
      url: `${SITE}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: `${SITE}/og-image.png`,
      email: COMPANY_EMAIL,
      description:
        "A growth studio that finds where a business loses customers and builds the working fix in one fixed-price sprint: web apps, AI assistants, automations and integrations.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kanpur",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      areaServed: ["US", "GB", "EU", "CA", "AU", "AE", "SG"],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: COMPANY_EMAIL,
        url: `${SITE}/contact`,
        availableLanguage: ["en"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "Velto Studios LLP",
      inLanguage: "en",
      publisher: { "@id": `${SITE}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#service`,
      name: "Velto Studios LLP",
      url: `${SITE}/`,
      parentOrganization: { "@id": `${SITE}/#organization` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Velto Studios services",
        itemListElement: [
          "AI assistants & automation",
          "Websites & web apps",
          "Mobile apps",
          "Integrations & dashboards",
          "Social media marketing",
          "Video editing",
          "Maintenance",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
            provider: { "@id": `${SITE}/#organization` },
          },
        })),
      },
    },
  ],
};

const SERVICE_LINKS = [
  "AI assistants & automation",
  "Websites & web apps",
  "Mobile apps",
  "Integrations & dashboards",
  "Social media marketing",
  "Video editing",
  "Maintenance",
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <header className="site-header">
          <div className="container">
            <Link className="brand" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/velto-mark.svg" alt="" width={32} height={32} />
              <span className="brand-name">
                Velto <span>Studios</span> <em>LLP</em>
              </span>
            </Link>
            <nav className="site-nav" aria-label="Main">
              <Link className="nav-hide-sm" href="/#services">Services</Link>
              <Link className="nav-hide-sm" href="/#offer">Launch Sprint</Link>
              <Link className="nav-hide-sm" href="/#how">How it works</Link>
              <Link href="/#work">Work</Link>
              <Link href="/#faq">FAQ</Link>
              <Link className="nav-cta" href="/contact">Start a project</Link>
            </nav>
          </div>
          <div className="scroll-progress" aria-hidden="true" />
        </header>

        <main>{children}</main>
        <Pointer />
        <FloatCta />
        <ScrollFx />
        <ScrollProgress />

        <a className="wa-float" href={WHATSAPP_URL} aria-label="Message Velto Studios on WhatsApp">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
            <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.42 1.27 4.86L2 22l5.32-1.32a9.9 9.9 0 0 0 4.72 1.2h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm5.8 14.06c-.24.68-1.4 1.3-1.93 1.35-.5.05-.96.22-3.2-.7-2.7-1.1-4.4-3.9-4.53-4.08-.13-.18-1.08-1.45-1.08-2.77 0-1.31.69-1.96.93-2.23.24-.27.53-.33.7-.33.18 0 .35 0 .5.01.16.01.38-.06.59.45.21.51.72 1.77.78 1.9.06.13.1.28.02.45-.09.18-.13.28-.26.44-.13.15-.28.34-.4.46-.13.13-.27.28-.12.54.15.26.66 1.09 1.42 1.76.98.87 1.8 1.14 2.06 1.27.26.13.41.11.56-.07.15-.18.65-.76.82-1.02.18-.26.35-.21.59-.13.24.09 1.5.71 1.76.84.26.13.43.2.5.31.06.11.06.66-.18 1.34Z" />
          </svg>
          <span>WhatsApp</span>
        </a>

        <footer className="site-footer">
          <div className="container">
            <div className="footer-top">
              <div>
                <div className="footer-brand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/velto-mark.svg" alt="" width={30} height={30} />
                  <span>
                    Velto <span>Studios</span> <em>LLP</em>
                  </span>
                </div>
                <p className="footer-about">
                  A growth studio in Kanpur, India. We find where a business loses customers, then
                  build the fix in one fixed-price sprint.
                </p>
                <div className="footer-social">
                  <a
                    href="https://www.instagram.com/velto_studios/"
                    aria-label="Velto Studios on Instagram"
                    rel="me noopener"
                    target="_blank"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
                      <circle cx="12" cy="12" r="4.1" />
                      <circle cx="17.3" cy="6.8" r="1.15" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a
                    href="https://github.com/velto-studios"
                    aria-label="Velto Studios on GitHub"
                    rel="me noopener"
                    target="_blank"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
                      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.11-.75.41-1.27.74-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.42.36.79 1.08.79 2.18v3.23c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="footer-col">
                <h4>Services</h4>
                {SERVICE_LINKS.map((s) => (
                  <Link key={s} href="/#services">
                    {s}
                  </Link>
                ))}
              </div>
              <div className="footer-col">
                <h4>Studio</h4>
                <Link href="/#work">Work</Link>
                <Link href="/#how">How it works</Link>
                <Link href="/#offer">Launch Sprint</Link>
                <Link href="/#founder">About the founder</Link>
                <Link href="/#faq">FAQ</Link>
              </div>
              <div className="footer-col">
                <h4>Contact</h4>
                <a href={`mailto:${COMPANY_EMAIL}`}>{COMPANY_EMAIL}</a>
                <a href={WHATSAPP_URL}>WhatsApp</a>
                <a href="https://www.instagram.com/velto_studios/" rel="me noopener" target="_blank">
                  Instagram
                </a>
                <a href="https://github.com/velto-studios" rel="me noopener" target="_blank">
                  GitHub
                </a>
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} Velto Studios LLP · Kanpur, India</span>
              <span>
                <Link href="/privacy">Privacy</Link> · <Link href="/contact">Contact</Link>
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
