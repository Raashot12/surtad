# SURTAD Furniture & Interiors website

Marketing site for SURTAD Multi Tech Services: custom furniture plus aluminium
windows, doors, partitions and glass work in Lagos. Built from the approved SURTAD
design canvas.

## Business details

| | |
|---|---|
| Founded | 2017 |
| Projects completed | 8 |
| Warranty | 5 years on workmanship |
| CAC registration | Not registered yet (hidden on the site until there is an RC number) |

These show in the "One team for the furniture and the frames" section and the
Aftercare step. Edit them in `src/lib/content.ts` (`facts` and `steps`).

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) and React 19, TypeScript
- Tailwind CSS 4, with design tokens in `src/app/globals.css` (`@theme`)
- Redux Toolkit and React Redux for UI state
- GSAP with ScrollTrigger and `@gsap/react` for animation
- Lenis for smooth scrolling, driven by GSAP's ticker
- Tabler Icons (`@tabler/icons-react`)
- Figtree, self-hosted through `next/font/local`

## Getting started

Requires Node 20 or later.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, includes the type check
npm run start      # serve the production build
npm run typecheck  # types only
```

## Pages

| Route | What it is |
|---|---|
| `/` | Home: hero, what we make, window studio, recent projects, process, team, FAQ, contact |
| `/projects` | All projects, filtered by trade and space, with a detail drawer |
| `/quote` | Two-step quote request form, with a summary that can be sent on WhatsApp |

## Project structure

```
src/
  app/                 routes, root layout, global styles, favicon (icon.svg)
  components/
    home/              home page sections
    projects/          project filters, grid and drawer
    quote/             quote form
    layout/            header with mobile menu, footer, floating WhatsApp button
    motion/            SmoothScroll: Lenis, ScrollTrigger sync, section reveals
    ui/                shared pieces: ButtonLink, Chip, Segmented, PhotoFrame, TradeTag
  lib/
    content.ts         all copy and data (edit content here)
    gsap.ts            GSAP plugin setup and shared motion media queries
  store/               Redux store, typed hooks and slices
  fonts/               Figtree woff2 files
public/
  images/work/         photos of SURTAD's own finished jobs
  images/examples/     illustrative photos, labelled "Example image" on the site
  brand/               horizontal logo, normal and reversed
docs/BRIEF.md          scroll and motion brief
```

## Editing content

Nearly all text, photos and data live in `src/lib/content.ts`: services, projects,
FAQs, process steps, contact details, navigation and quote-form options.

- **Add a project:** add an entry to `projects` and put the photo in `public/images/work/`.
  Set `example: true` only for illustrative images that aren't SURTAD's own job.
- **Contact numbers:** change `WHATSAPP_NUMBER`, `PHONE_HREF` and `EMAIL_HREF` at the top of the file.

### Placeholders still to fill

Text in square brackets is a placeholder from the design:

- WhatsApp number (`234XXXXXXXXXX`), phone number, email address
- Workshop address, opening hours, areas covered
- Reply time and quote turnaround (quote page)
- Site visit terms, lead times, installation and payment terms (FAQ)
- Client testimonial, name and project
- Area and year for each project
- Catalogue PDF link (services section)
- Google Maps pin (quote page)
- RC number, once the business is registered with CAC

## State (Redux)

| Slice | Holds |
|---|---|
| `ui` | mobile menu open, open project in the drawer |
| `home` | selected trade (hero doors and services tab share it), project filter, open FAQ |
| `studio` | window type, frame finish, glass, insect net |
| `projects` | trade and space filters |
| `quote` | quote form fields, current step, validation flags |

## Motion

- **Hero:** the headline words rise on load. As you scroll, the photo, card and headline move at different rates for depth.
- **Window studio:** on desktop the section pins while the window opens with your scroll, whichever window type is selected. On phones it opens without pinning.
- **Elsewhere:** sections reveal below the fold, the process rules draw in, cards slide in when filters change, and the contact card settles at the end.
- **Reduced motion:** with `prefers-reduced-motion`, smooth scrolling, pinning, parallax and reveals are all switched off and the page is static.

Shared media queries are in `src/lib/gsap.ts` (`MOTION`). Motion reasoning is in `docs/BRIEF.md`.

## Notes

- On phones, card grids become swipeable rails (`.rail` in `globals.css`).
- `AGENTS.md` is written by `next dev`. It points to the bundled Next.js docs in `node_modules/next/dist/docs/`.
