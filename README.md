# Skyline Diary

Your sky, every day: a daily astrology forecast from your birth chart, a diary checked against the sky, the Wheel of the Year planner and a wish map.

- `index.html` — the app itself, on the main page. It works fully in the browser: data stays on the user's device, and it can be installed on a phone ("Add to Home Screen") and works offline.
- `about/` — landing page (English) with features, pricing and the Premium waitlist.
- `config.js` — settings shared by both pages (waitlist address).
- `img/` — icons, logo, app screenshots.
- `source/` — app source files. Run `python3 source/build.py && python3 source/build_site.py` to rebuild the app.

## Publishing on GitHub Pages

1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → **Save**.
4. After 1–2 minutes, the site is at `https://<your-username>.github.io/<repository-name>/`.

## Waitlist

The waitlist forms (in the app's Premium box and on the About page) send emails to [Formspree](https://formspree.io) (free up to 50 sign-ups a month).
Create a form there and paste its address into `config.js`: `window.SD_WAITLIST = "https://formspree.io/f/...";`.

## Not in this version yet

Accounts and cloud sync, payments, AI features (diary match, translation into other languages) and astrologer consultations need a server. They come in the next stage (Supabase, Stripe, a Claude API proxy).

City data: GeoNames, CC BY 4.0. Forecasts follow astrological tradition and are for entertainment.

## AI features

The AI astrologer, the diary match and translation into any language need the Worker in `worker/`.
Set-up steps are in `worker/README.md`; then put its address into `window.SD_AI_URL` in `config.js`.

## License

Skyline Diary is free software under the GNU Affero General Public License v3.0 (see `LICENSE`).
Planet and house calculations use the [Swiss Ephemeris](https://www.astro.com/swisseph/) by Astrodienst AG,
used here under the AGPL-3.0 (files in `vendor/swisseph/`). City data: GeoNames, CC BY 4.0.
