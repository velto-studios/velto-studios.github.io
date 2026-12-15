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
