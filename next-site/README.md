# Velto website — Next.js source

This folder is the source for https://velto-studios.github.io/. The repo root
holds the built static export that GitHub Pages serves; do not edit the root
HTML by hand.

## Rebuild and publish

```powershell
cd next-site
npm install        # first time only
npm run build:site # builds, then copies out/ to the repo root
```

Then commit both the source change and the regenerated root export, and push.
`/contact.html`, `/privacy.html` and `/checklist.pdf` URLs stay unchanged.

## Layout

- `app/page.tsx` — homepage (offer, process, services, work, opt-in, founder, FAQ)
- `app/contact/page.tsx` — scored intake form (same Supabase `submit_lead` RPC as before)
- `app/privacy/page.tsx` — privacy page
- `components/OptInForm.tsx` — checklist opt-in (same endpoint, `source=optin`)
- `lib/site-config.ts` — intake endpoint constants and the booking URL slot
- `public/` — logo assets, icons, og-image, checklist PDF, manifest

## Notes for editors

- Prices: the hourly rate appears once, in the offer section. Do not add a
  fixed sprint numeral anywhere until the admins approve it on the dashboard
  (ops repo, Owner Queue / approvals table).
- `BOOKING_URL` in `lib/site-config.ts` stays empty until the owner creates
  the booking page; the form then shows the button to qualified leads only.
