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
- **Teaching & Talks** (`/teaching`) — teaching philosophy, six expandable
  course modules, TA roles, invited talks, service, and the full teaching statement.
- **Contact** (`/contacts`) — `mailto` contact form, social links, and references.

## Bilingual

`src/i18n.jsx` holds a tiny language layer: every string is `{ en, zh }`, the
`t()` helper returns the active language, and a top-right EN｜中 toggle flips it
(persisted in localStorage). English is from `Cv/CV_EN.pdf`, Chinese from
`Cv/CV_ZH.pdf`.

## Where to edit content

Everything lives in `src/data/` — `profile.js` (name, intro, hero, socials,
scholar), `education.js`, `research.js` (papers, awards, skills), `teaching.js`,
`contact.js` (references). All bilingual.

## Materials and remaining customization

- **Photo** — `public/assets/she-ulqQI8fR.png` (hero) and the lanyard card are
  still the original placeholder illustration. Drop in your own photo.
- **Links** — the current Scholar button opens an author search. Replace it with
  the exact profile URL in `profile.js` when available.
- **PDFs** — CV, research statement, teaching statement, and three paper PDFs
  live under `public/materials/`. Keep the filenames when updating them so the
  existing links continue to work.

## Notes

- Static paper background (the original looped `bg.mp4` stacked on the WebGL
  lanyard caused hangs). Flip `USE_BG_VIDEO` in `App.jsx` to restore the video.
- The full design/content plan is in `CUSTOMIZATION_PLAN.md`.
