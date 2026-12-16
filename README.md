# Ma'din Tricennium — Legacy 30 Event Campaign Website

Official event web experience preceding the **30th Anniversary Conference of Ma'din Academy (1997–2027)**.

> **"30 years of Legacy, one digital experience."**

---

## Brand & Campaign Architecture

- **Parent Brand:** MA'DIN TRICENNIUM (`30th Anniversary | 1997–2027`)
- **Configurable Campaign Name:** `Legacy 30` — *The Tricennium Journey: 30-Day Mega Campaign*
- **Original Campaign Wordmark:** Custom inline SVG dual-arc beacon wordmark complementing the official Ma'din Tricennium crest (which is preserved unmodified in `public/assets/madin-tricennium-logo.png`).
- **Visual System:** Derived directly from the official crest — Deep Navy (`#171064`), Azure Blue (`#009DE0`), Teal (`#00ADA9`), Golden Amber (`#FFBC00`), paired with warm editorial ivory (`#FAF9F5`) and crisp white surfaces.
- **Typography:** `Cormorant Garamond` (editorial display), `Plus Jakarta Sans` + `Noto Sans Malayalam` (body & bilingual UI), `JetBrains Mono` (indices, dates, and reference numbers).

---

## Key Features Implemented

1. **Asymmetric Editorial Hero (`HeroSection`)** — Showcases the official aerial photograph of Ma'din Academy campus (`public/assets/campus-aerial.webp`), official crest, configurable campaign title, exact tagline, Explore & Register CTAs, scroll indicator, and live countdown to the anniversary conference.
2. **Campaign Introduction (`AboutSection`)** — Monumental `"30"` typographic lockup, seven enduring commitments, and a 5-movement 30-day campaign arc.
3. **Campaign Projects (`ProjectsSection`)** — All 9 thematic categories with category filters, detailed modal views, objectives, indicative dates/venues, and direct programme pre-selection for registration.
4. **30-Day Programme Schedule (`ScheduleSection`)** — Interactive 30-day campaign calendar grid, weekly navigation, search, category & status filters, automatic status calculation (`Completed`, `Ongoing`, `Upcoming`) with a toggleable Reference Clock, `.ics` calendar export, and programme sharing.
5. **Online Registration System (`RegistrationSection`)** — Full validation across all required fields, unique reference number generation (`MT30-2027-...`), local demonstration storage (`localStorage`), printable digital confirmation pass (`window.print()`), and receipt download.
6. **Live Updates (`LiveUpdatesSection`)** — Chronological editorial dispatch feed clearly marked as simulated demonstration updates, synced live with the Admin Console.
7. **Photo Gallery (`GallerySection`)** — Responsive editorial grid combining real Ma'din campus photography and clearly labelled concept artwork plates, with category filters, keyboard navigation, and mobile swipe lightbox.
8. **Posters & Media Centre (`MediaCentreSection`)** — Three original HTML5 Canvas high-resolution downloadable PNG posters (`Poster 01 — Campaign Announcement`, `Poster 02 — 30 Days of Programmes`, `Poster 03 — Anniversary Conference`) plus a **real 5-page A4 vector PDF brochure** generated dynamically via `jsPDF`.
9. **Campaign Admin Console (`AdminDashboardModal`)** — Passkey-gated (`TRICENNIUM30` demo passkey) local console to edit Campaign Name/Tagline/Dates, export registration CSVs, publish live announcements, and add schedule sessions.
10. **Bilingual EN / ML UI Switcher** — English and Malayalam navigation/section labels.

---

## Central Configuration

All campaign metadata, dates, projects, schedule sessions, announcements, and gallery entries live in a single central file:

- `src/config/campaignConfig.ts`

You can edit `DEFAULT_CAMPAIGN_SETTINGS` directly in code or update Campaign Name, Subtitle, Tagline, and Dates live inside the **Admin Console** (which immediately updates the website, generated PNG posters, and PDF brochure).

---

## Local Setup & Build

### Prerequisites
- Node.js 20+ and npm

### Install & Run
```bash
npm install
npm run dev
```

### Type-Check & Production Build
```bash
npm run build
npm run preview
```

---

## Deployment

### Vercel
```bash
npm run build
vercel --prod
```

### GitHub Pages (Automated via `.github/workflows/deploy.yml`)
1. Push to `main` on `https://github.com/salimkrd/Campaignwebsite.git`.
2. In GitHub repo **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included workflow builds and publishes `./dist` automatically to `https://salimkrd.github.io/Campaignwebsite/`.

### Vercel / Netlify
Deploy the generated `dist/` directory after running `npm run build`.

---

## Demonstration Notice

Proposed campaign dates, venues, project descriptions, schedule sessions, announcements, and local browser registrations are demonstration content configured for the Ma'din Tricennium Event Web Creation competition. No unverified institutional statistics or external contact claims are invented.
