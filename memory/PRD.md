# PRD — Simmone & Kaamil Wedding Invitation Site

## Original Problem Statement
Cinematic, luxury, minimal-with-desi-soul digital wedding invitation for Simmone & Kaamil. Single-page emotional film flow from interactive envelope through reception hero, story, events, countdown, dress code, timeline, venue illustration, RSVP, and closing.

## Architecture
- **Frontend**: React 19 + Tailwind + framer-motion + lucide-react + sonner.
- **Backend**: FastAPI + Motor (MongoDB) + Resend SDK (async via to_thread). All routes prefixed /api.
- **Integrations**: Resend (RSVP email → Simmonenad@gmail.com). EMERGENT_LLM_KEY → Gemini Nano Banana for the watercolor venue illustration + couple illustration.

## Personas
- **Bride/Groom** — share the invitation, collect RSVPs.
- **Guest** — receive a link (optionally with per-guest events filter), experience the invitation, RSVP.

## Implemented
### v1 (initial MVP)
- Envelope opening → Hero → couple illustration → 3 event cards → countdown → dress code → Our Story → RSVP → footer.

### v3 (current — sky hero + reception day arch)
- **Audio replaced** with Kevin MacLeod's *Aurea Carmina* (CC BY 4.0) — soft cinematic instrumental, 8 MB, auto loops with fade-in after envelope tap.
- **Hero redesigned**: golden-hour sky with drifting clouds + small elegant overlay text (Urdu accent, names, "are getting married", date, venue) + watercolor Royal Ambassador venue floating at the bottom of the viewport. Mobile-first.
- **New ReceptionDay section** — Mughal arch SVG (hand-drawn line art with hanging vines, rosettes, crowning star) framing the new maroon-lehnga couple illustration. Arabic verse "وَخَلَقْنَاكُمْ أَزْوَاجًا" + translation. Names, date, venue, and Google Maps / Add-to-Calendar / RSVP CTAs.
- **New couple illustration** (AI-generated via Nano Banana) — South Asian bride in deep maroon and gold embroidered lehnga with long flowing train, groom in fitted black tuxedo, walking from behind hand in hand.
- Removed standalone CoupleIllustration & VenueIllustration sections — both are now integrated into Hero + ReceptionDay.

### v2 (earlier — cinematic redesign)
- Realistic 4-flap envelope + watercolor venue + per-guest event filtering via `?events=` URL param + 6-palette dress code + Timeline + closing.

### v1 (initial MVP)
- **Realistic 4-flap envelope** with diamond fold + gold "S & K" wax seal + golden-hour lake backdrop, candle-glow vignette, drifting gold dust.
- **Cinematic ReceptionHero** with Royal Ambassador parallax + scroll blur + Urdu accent calligraphy.
- **Our Story** editorial layout.
- **Couple Illustration** (Ghibli-style Pakistani bride + tux groom, AI-generated).
- **Events Before Forever** — 3 cards (Mehendi, Nikkah, Reception) with Urdu words & mehendi-line dividers. **Per-guest filtering via `?events=mehndi,nikkah,reception` URL param** (any combination); cached in localStorage so a guest only sees the events they're invited to.
- **Countdown** to 03/09/2026 — minimal 4 columns divided by hairlines (not boxes).
- **Dress Code palette** — 6 fashion-editorial palettes (Champagne, Blush, Sage, Rose Gold, Ivory, Dusk Mauve), each as stacked diagonal swatches.
- **Timeline** — Welcome/Ceremony/Dinner/Dancing/Farewell, vertical hairline with bullets, lucide icons, Urdu accents.
- **Venue Illustration** — AI-generated watercolor of Royal Ambassador in a Mughal-corner ornament frame + Google Maps link + Add to Calendar (.ics download) + RSVP anchor.
- **RSVP** — luxe inputs (underline only), event chips driven by per-guest invite, "Joining/Attending · {Event}" chip states, thank-you confirmation.
- **Closing** — Urdu verse "وَخَلَقْنَاكُمْ أَزْوَاجًا" with translation, "With love, SIMMONE & KAAMIL".
- Ambient floating gold/petal particles, film grain overlay, fade-in audio with mute/unmute floating toggle.

## Backend Endpoints
- `GET /api/health` — service status.
- `POST /api/rsvp` — persist + send email via Resend.
- `GET /api/rsvps` — list all RSVPs (admin).

## Per-Guest Invitation Links
Send the appropriate URL to each guest:
- All 3 events: `https://golden-union.preview.emergentagent.com/`
- Mehendi only: `?events=mehndi`
- Nikkah only: `?events=nikkah`
- Reception only: `?events=reception`
- Any combination: `?events=mehndi,reception` etc.

## Backlog
### P0
- Verify a sending domain on Resend → real deliverability of RSVP emails.
- Replace `/app/frontend/public/audio/ambient.mp3` with the user's preferred soft instrumental track ("Ordinary"-style).

### P1
- Private `/admin` page to view RSVPs.
- Email-confirmation back to the guest's email after they RSVP.
- Photo gallery section.

### P2
- English / Urdu language toggle.
- Tablet-specific layout polish.

## Known Notes
- Resend free/test mode → emails only deliver to the account owner email until a domain is verified.
- Countdown is hardcoded to `2026-09-03T17:00-04:00`; update in `Countdown.jsx` if date changes.
- useInvitedEvents caches selection in localStorage — clear `sk_invited_events` if a guest is later upgraded to more events.
