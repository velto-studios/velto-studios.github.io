"use client";

import { useState } from "react";
import { ANON_KEY, INTAKE_TOKEN, SUPABASE_URL } from "@/lib/site-config";

// Checklist opt-in. Same intake endpoint and payload as the previous static
// site, so opt-ins keep landing in the same CRM leads table (source=optin).
export default function OptInForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<React.ReactNode>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setMessage(null);
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/submit_lead`, {
        method: "POST",
        headers: { apikey: ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          p_token: INTAKE_TOKEN,
          p_company: "Opt-in subscriber",
          p_contact_email: email.trim(),
          p_source: "optin",
          p_service_fit: "Lead magnet opt-in (checklist)",
          p_notes: "Requested the AI automation readiness checklist.",
        }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setMessage(
        <>
          Thank you — <a href="/checklist.pdf">download your checklist (PDF)</a>.
        </>
      );
      setEmail("");
    } catch {
      setMessage("Something went wrong; please email us instead.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="optin-row">
        <label className="hp" htmlFor="optin-email">
          Work email
        </label>
        <input
          id="optin-email"
          type="email"
          required
          placeholder="Work email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Send me the checklist"}
        </button>
      </div>
      {message ? (
        <div className="form-ok" role="status">
          {message}
        </div>
      ) : null}
    </form>
  );
}
