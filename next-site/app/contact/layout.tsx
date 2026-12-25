import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell Velto Studios what you are building. Eight questions, about a minute, and a reply within one working day.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Start a project — Velto Studios LLP",
    description:
      "Tell Velto Studios what you are building. Eight questions, about a minute, and a reply within one working day.",
    url: "/contact",
    siteName: "Velto Studios LLP",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Velto Studios" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Start a project — Velto Studios LLP",
    description:
      "Tell Velto Studios what you are building. Eight questions, about a minute, and a reply within one working day.",
    images: ["/og-image.png"],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
