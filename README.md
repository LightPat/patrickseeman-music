# Patrick Seeman Music Site

Clean, modern single-page site for Patrick Seeman — Cleveland / Akron guitarist.

Built with Next.js (App Router) + Tailwind CSS. Ready to deploy on Vercel.

## Sections

- Hero
- About
- Upcoming Shows (live from public Google Calendars)
- Latest from YouTube
- Repertoire (per band, from CSVs)
- Connect / Links
- Footer

## Updating Content

### Shows
Shows are pulled automatically from the public iCal feeds of the Bounce! and Civic Summer Google Calendars.

**Important:** Both calendars must be set to **public** and the sharing permission must allow **“See event details.”**

The site revalidates every hour. To force an update on Vercel you can redeploy or wait for the next revalidation.

### Repertoire
Band song lists live as CSV files in `data/bands/`.

- One CSV per band (e.g. `bounce.csv`, `civic-summer.csv`)
- First row is a header (`Song`)
- Each subsequent row is a song title

Band names and links are defined in `data/bands.json`.

**To add a band:**
1. Create a new CSV in `data/bands/`
2. Add an entry to `data/bands.json` with the matching filename key (without `.csv`), name, and optional link

**To remove a band:**
1. Delete the CSV
2. Remove the entry from `data/bands.json`

### Band Links
Also controlled by `data/bands.json`. The Connect section automatically lists bands that have a `link`.

### YouTube
Recent videos are pulled from the public YouTube RSS feed. Shorts and regular videos are both displayed (Shorts get a taller card when detected).

## Development

```bash
npm install
npm run dev
```

## Deploy

Push to the main branch (or connect the repo to Vercel). The site is optimized for Vercel.

## Notes

- Dark, high-contrast theme
- Fully mobile-friendly
- Minimal dependencies for easy maintenance
