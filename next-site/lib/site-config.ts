// Single source for the intake endpoint used by the contact form and the
// checklist opt-in. The anon key and intake token are public by design:
// they ship in the old static pages too, and the submit_lead RPC checks the
// token server-side. Never put a service-role key here.
export const SUPABASE_URL = "https://xwrppyejkdfodtvpjwva.supabase.co";
export const ANON_KEY = "sb_publishable_U32LlG621XrUFhYtrP_MOw_XoyyxsVh";
export const INTAKE_TOKEN = "velto_intake__MjZiQaIHOa57RXdQvp1pSTHWdiSFgAXeXxA9yWn-fM";

// Empty until the owner creates the booking page (Owner Queue Q-16 in the
// ops repo). The contact form shows a booking button only when this is set.
export const BOOKING_URL = "";

export const COMPANY_EMAIL = "sparkstudios763@gmail.com";

// Apps Script web app (deployed "execute as me", access "Anyone") that emails
// sparkstudios763@gmail.com a notification for every enquiry. Public by design:
// it can only send a fixed-format email to the owner. The contact form calls it
// fire-and-forget AFTER the Supabase insert succeeds, so a notification failure
// never affects the visitor.
export const NOTIFY_URL =
  "https://script.google.com/macros/s/AKfycbyl7VA4xtcEqiO9wR0_sAIue-xrFWBzyQmzhr1KincxQZ2t08awG_i2_BESrimjxQgs/exec";


// Owner-confirmed full mobile 2026-12-18 (+91, 10 digits).
export const WHATSAPP_URL =
  "https://wa.me/918840274337?text=Hello%20Velto%20Studios%2C%20I%20want%20to%20discuss%20a%20project.";
