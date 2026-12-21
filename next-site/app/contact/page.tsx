"use client";

import { useState } from "react";
import Link from "next/link";
import { ANON_KEY, BOOKING_URL, COMPANY_EMAIL, INTAKE_TOKEN, NOTIFY_URL, SUPABASE_URL } from "@/lib/site-config";

const BUDGET_BANDS = ["Under $600", "$600-$1,500", "$1,500-$5,000", "$5,000+"] as const;
const TIMELINES = ["Within 2 weeks", "2-4 weeks", "1-3 months", "Just exploring"] as const;
const ROLES = [
  "I own the budget",
  "I decide with a partner or team",
  "I recommend, someone else decides",
  "Just researching",
] as const;
const SERVICES = [
  "Web app",
  "Mobile app",
  "AI assistant / automation",
  "API integration",
  "Data / dashboard",
  "Social media marketing",
  "Video editing",
  "Maintenance",
  "Not sure yet",
] as const;

// Fire-and-forget enquiry notification. Runs after a successful Supabase insert,
// is never awaited, and swallows every failure: the visitor's confirmation must
// not depend on the mail web app being reachable.
function notifyEnquiry(payload: {
  name: string;
  email: string;
  company: string;
  message: string;
  ts: string;
}) {
  try {
    if (!NOTIFY_URL.startsWith("https://")) return;
    void fetch(NOTIFY_URL, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
    }).catch(() => {});
  } catch {
    /* a notification failure must never break the form */
  }
}

export default function ContactPage() {
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [country, setCountry] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [serviceFit, setServiceFit] = useState<string>(SERVICES[0]);
  const [budgetBand, setBudgetBand] = useState<string>(BUDGET_BANDS[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [decisionRole, setDecisionRole] = useState<string>(ROLES[0]);
  const [problem, setProblem] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [showBooking, setShowBooking] = useState(false);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setOk("");
    setShowBooking(false);
    setSending(true);
    const body = {
      p_token: INTAKE_TOKEN,
      p_company: company.trim(),
      p_contact_name: contactName.trim() || null,
      p_contact_email: contactEmail.trim() || null,
      p_country: country.trim() || null,
      p_currency: currency,
      p_budget_band: budgetBand,
      p_timeline: timeline,
      p_decision_role: decisionRole,
      p_problem: problem.trim(),
      p_service_fit: serviceFit,
      p_source: "website",
      p_honeypot: honeypot || null,
    };
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/submit_lead`, {
        method: "POST",
        headers: { apikey: ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!r.ok) throw new Error(`Submission failed (${r.status}). Please email us instead.`);
      notifyEnquiry({
        name: contactName.trim() || "(not given)",
        email: contactEmail.trim() || "(not given)",
        company: company.trim() || "(not given)",
        message: [
          problem.trim(),
          "",
          `Service: ${serviceFit}`,
          `Budget: ${budgetBand}`,
          `Timeline: ${timeline}`,
          `Decision role: ${decisionRole}`,
          `Country: ${country.trim() || "(not given)"}`,
        ].join("\n"),
        ts: new Date().toISOString(),
      });
      if (budgetBand.startsWith("Under")) {
        setOk(
          "Thank you. Your budget band is below the smallest project we take on, so we are not the right fit this time — we wish you well with your project."
        );
      } else {
        setOk("Thank you — we received your enquiry and will reply within one working day.");
        if (BOOKING_URL.startsWith("http")) setShowBooking(true);
      }
      setCompany("");
      setContactName("");
      setContactEmail("");
      setCountry("");
      setProblem("");
      setConsent(false);
    } catch {
      // Never surface the browser's or the API's own error text: "Failed to fetch"
      // tells a visitor nothing and gives them no next step.
      setError(`We could not send that just now. Please try again, or email ${COMPANY_EMAIL}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="container">
      <div className="page-head">
        <p className="eyebrow dark">Start a project</p>
        <h1>Tell us what you are building.</h1>
        <p>
          You answer eight questions in about a minute. We score every enquiry for fit, and we reply
          within one working day with the next step.
        </p>
      </div>

      <div className="form-card">
        <form onSubmit={onSubmit} noValidate={false}>
          <label className="field" htmlFor="company">
            Company *
          </label>
          <input
            id="company"
            type="text"
            required
            maxLength={200}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <div className="form-row">
            <div>
              <label className="field" htmlFor="contact_name">
                Your name
              </label>
              <input id="contact_name" type="text" value={contactName} onChange={(e) => setContactName(e.target.value)} />
            </div>
            <div>
              <label className="field" htmlFor="contact_email">
                Work email *
              </label>
              <input
                id="contact_email"
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div>
              <label className="field" htmlFor="country">
                Country
              </label>
              <input
                id="country"
                type="text"
                placeholder="e.g. United States"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
            </div>
            <div>
              <label className="field" htmlFor="currency">
                Budget currency
              </label>
              <select id="currency" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                <option>USD</option>
                <option>EUR</option>
              </select>
            </div>
          </div>

          <label className="field" htmlFor="service_fit">
            Service needed *
          </label>
          <select id="service_fit" required value={serviceFit} onChange={(e) => setServiceFit(e.target.value)}>
            {SERVICES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <div className="form-row">
            <div>
              <label className="field" htmlFor="budget_band">
                Budget for this first project *
              </label>
              <select id="budget_band" required value={budgetBand} onChange={(e) => setBudgetBand(e.target.value)}>
                <option value="Under $600">Under $600</option>
                <option value="$600-$1,500">$600 – $1,500</option>
                <option value="$1,500-$5,000">$1,500 – $5,000</option>
                <option value="$5,000+">$5,000+</option>
              </select>
            </div>
            <div>
              <label className="field" htmlFor="timeline">
                Timeline *
              </label>
              <select id="timeline" required value={timeline} onChange={(e) => setTimeline(e.target.value)}>
                {TIMELINES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <label className="field" htmlFor="decision_role">
            Your role in the decision *
          </label>
          <select id="decision_role" required value={decisionRole} onChange={(e) => setDecisionRole(e.target.value)}>
            {ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>

          <label className="field" htmlFor="problem">
            The problem, in your words *
          </label>
          <textarea
            id="problem"
            rows={4}
            required
            minLength={20}
            placeholder="What manual work eats your week, or what do you need launched? (20+ characters)"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
          />

          <label className="consent" htmlFor="consent">
            <input
              id="consent"
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>
              I agree that Velto Studios may contact me about this enquiry and store these details in
              its CRM. *
            </span>
          </label>

          <input
            id="hp_website"
            className="hp"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />

          <div className="form-error" role="alert">
            {error}
          </div>
          {ok ? (
            <div className="form-ok" role="status">
              {ok}
            </div>
          ) : null}
          {showBooking ? (
            <div>
              <a className="bookbtn" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a short discovery call
              </a>
            </div>
          ) : null}

          <button className="btn" type="submit" disabled={sending} style={{ marginTop: 18 }}>
            {sending ? "Sending…" : "Send enquiry"}
          </button>
        </form>
        <p style={{ marginTop: 22 }}>
          <Link href="/">Back to Velto Studios home</Link> · <Link href="/privacy">Privacy</Link>
        </p>
      </div>
    </div>
  );
}
