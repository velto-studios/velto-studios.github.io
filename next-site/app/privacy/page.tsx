import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Velto Studios collects through this website's contact form, why, and how to reach us about your data.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy — Velto Studios LLP",
    description:
      "What Velto Studios collects through this website's contact form, why, and how to reach us about your data.",
    url: "/privacy",
    siteName: "Velto Studios LLP",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <div className="container legal">
      <div className="page-head">
        <h1>Privacy</h1>
        <p>Velto Studios LLP (Kanpur, India) respects your privacy. This page explains what this website collects.</p>
      </div>
      <h2>What we collect</h2>
      <p>
        Only what you type into the project form: company, your name and work email, country, budget
        band, timeline, your decision role, the service you need, and your project description. This
        site sets no advertising cookies and runs no tracking pixels.
      </p>
      <h2>Why we collect it</h2>
      <p>
        To reply to your enquiry, score whether we are the right fit, and — if you become a client —
        deliver the work. We store enquiries in our own CRM (hosted on Supabase, region South Asia).
        We do not sell personal data, and we do not share it with marketers.
      </p>
      <h2>How long we keep it</h2>
      <p>
        Enquiry data is kept while we work with you and for the record periods our contracts require.
        You may ask us to delete your enquiry data at any time.
      </p>
      <h2>Your choices</h2>
      <p>
        Email sparkstudios763@gmail.com to access, correct, or delete your data, or to withdraw
        consent. We reply within one working week.
      </p>
      <p style={{ margin: "26px 0 60px" }}>
        <Link href="/">Back to home</Link> · <Link href="/contact">Start a project</Link>
      </p>
    </div>
  );
}
