# Wenxing Ma 马文星 — Academic site

Bilingual (EN / 中) academic job-market site, built on a clean **Vite + React**
codebase. It reuses the panglang portfolio's look and animations (curved hero,
3D physics lanyard, magnify dock, marquees) but re-skins the structure and
content for a marketing PhD: About / Research / Teaching & Talks / Contact.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

## Pages

- **About** (`/`) — curved **RESEARCH** hero, typed bilingual greeting, role + job-market
  line, research interests, education timeline, Download CV, 3D lanyard.
- **Research** (`/research`) — Honors & Awards, Publications & Papers (tabs:
  Published / Under Review / Working Papers / In Progress) with click-through
  modals, the **Attention Waveform JMP** highlighted, Google Scholar citation
  block, technical-skills marquee.
- **Teaching & Talks** (`/teaching`) — teaching interests, TA roles, invited
  talks, service.
- **Contact** (`/contacts`) — `mailto` contact form, social links (Scholar /
  Email / LinkedIn), References.

## Bilingual

`src/i18n.jsx` holds a tiny language layer: every string is `{ en, zh }`, the
`t()` helper returns the active language, and a top-right EN｜中 toggle flips it
(persisted in localStorage). English is from `Cv/CV_EN.pdf`, Chinese from
`Cv/CV_ZH.pdf`.

## Where to edit content

Everything lives in `src/data/` — `profile.js` (name, intro, hero, socials,
scholar), `education.js`, `research.js` (papers, awards, skills), `teaching.js`,
`contact.js` (references). All bilingual.

## Still to fill in (marked `TODO` / placeholder)

- **Photo** — `public/assets/she-ulqQI8fR.png` (hero) and the lanyard card are
  still the original placeholder illustration. Drop in your own photo.
- **Links** — your Google Scholar and LinkedIn URLs in `profile.js`; per-paper
  arXiv/SSRN/PDF links in `research.js` (only the LAK '25 arXiv link is filled).
- **CV** — `public/cv.pdf` is a copy of `Cv/CV_EN.pdf`; replace if you want a
  combined or updated version.

## Notes

- Static paper background (the original looped `bg.mp4` stacked on the WebGL
  lanyard caused hangs). Flip `USE_BG_VIDEO` in `App.jsx` to restore the video.
- The full design/content plan is in `CUSTOMIZATION_PLAN.md`.
