# GOOD START website

Bilingual (English / Arabic, LTR / RTL) React + Vite website for GOOD START and its START MALL project. Frontend-only: no backend, database or paid service.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Where to edit
| What | File |
|---|---|
| Phone numbers, WhatsApp number, logo, map coordinates | `src/config/site.js` |
| All text (English + Arabic), project facts, payment plan, features | `src/data/content.js` |
| Project list (add future projects here) | `src/data/projects.js` |
| Styles / colors | `src/styles/main.css` (variables at the top) |

## Replace the logo
The header and footer show a text placeholder. Put your PNG/SVG in `src/assets/` and in `src/config/site.js`:
```js
import logo from '../assets/logo.svg'
export const site = { ..., logo: logo, ... }
```
Also replace `public/favicon.svg` and `public/og.jpg` (1200x630, used for social sharing).

## Add or replace 3D renders
Drop JPG files into `src/assets/renders/`. The prefix sets the gallery category:
`exterior-XX.jpg`, `interior-XX.jpg`, `architectural-XX.jpg`. They appear in the gallery automatically (sorted by file name). Keep images around 1600-1900 px wide and under ~400 KB.
Floor plans live in `src/assets/plans/` as `<order>-<key>.jpg`; labels for each key are in `content.js` (`mall.plans`).
`exterior-01.jpg` is used as the home hero. `exterior-02.jpg` is the START MALL page banner.

## Contact numbers and WhatsApp
- Displayed numbers: `site.phones` in `src/config/site.js`.
- Number that receives the form: `site.whatsappNumber` (international format, digits only, e.g. `201041649492`). It is set to the first listed number. Change it to the number that should receive inquiries.

## About the contact form
It is **not** database-backed. On submit, the form validates the fields and opens WhatsApp (`wa.me`) with a prefilled message. Nothing is saved on the website or sent to a server. The visitor must press Send in WhatsApp.

## Language
English is the default. The switcher keeps the current page. The choice is remembered in the browser.

## Deploy for free
**Vercel:** push to GitHub, import the repo at vercel.com, framework "Vite", deploy. (`vercel.json` handles page refreshes.)
**Netlify:** import the repo, build command `npm run build`, publish directory `dist`. (`netlify.toml` and `public/_redirects` handle routing.)

Note: page titles and descriptions update per page in the browser. Social-share previews use the static tags in `index.html`.

## Content rules followed
Company founded 2025 (founders: 20+ years combined experience); START MALL shown as pre-construction; no prices, addresses, emails or statistics invented; all images labelled as 3D renders; no escalators mentioned.
