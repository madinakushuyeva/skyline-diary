# Skyline Diary

Your sky, every day: a daily astrology forecast from your birth chart, a diary checked against the sky, the Wheel of the Year planner and a wish map.

- `index.html` — landing page (English) with pricing and the Premium waitlist.
- `app/` — the app itself. It works fully in the browser: data stays on the user's device, and it can be installed on a phone ("Add to Home Screen") and works offline.
- `img/` — icons, logo, app screenshots.
- `source/` — app source files. Run `python3 source/build.py && python3 source/build_site.py` to rebuild `app/`.

## Publishing on GitHub Pages

1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → **Save**.
4. After 1–2 minutes, the site is at `https://<your-username>.github.io/<repository-name>/`.

## Waitlist

The form on the landing page sends emails to [Formspree](https://formspree.io) (free up to 50 sign-ups a month).
Create a form there and paste its address into `index.html`, in the line `const WAITLIST_ENDPOINT = "";`.

## Not in this version yet

Accounts and cloud sync, payments, AI features (diary match, translation into other languages) and astrologer consultations need a server. They come in the next stage (Supabase, Stripe, a Claude API proxy).

City data: GeoNames, CC BY 4.0. Forecasts follow astrological tradition and are for entertainment.
