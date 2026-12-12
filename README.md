# Yashwanth Sanjai S — Portfolio

Personal portfolio of **Yashwanth Sanjai S**, a B.Tech Electronics & Communication Engineering student (Class of 2029) focused on **embedded systems, VLSI and hardware**.

**Live:** [yashwanthsanjai.vercel.app](https://yashwanthsanjai.vercel.app)

## Highlights

- **Nano-core hero** — around 1,400 particles that flow between a sphere, the YS monogram, a microchip and a signal wave, and scatter when you move the cursor over them.
- **Layer stack** — an interactive 3D stack (Physics → Circuits → Logic → Silicon → Systems) with tabbed areas of study.
- **Case studies** — each project has its own animated product demo: a blind-spot radar, a toilet-cleaning cycle, a voice assistant, a scam checker, a textbook exchange, a mentorship board, a notes library with OCR and a complaint tracker with a live days-pending counter.
- **Filterable learning list**, a contact form that opens your email app, and a moving particle background.
- Responsive, keyboard accessible, and respects *reduced motion* settings.

## Tech

React 18 · Vite 5 · plain CSS · Canvas 2D · deployed on Vercel.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Editing content

All text lives in **`src/data.js`**: projects, skills, learning topics, about and contact links.

| Path | What it controls |
| --- | --- |
| `src/data.js` | All content |
| `src/index.css` | Theme, colours, typography, layout |
| `src/components/` | One file per section |
| `public/` | Static files (add `resume.pdf` here to show the résumé link) |

## Deploy

Push to GitHub. Vercel redeploys automatically on every push to `main`.

---

© Yashwanth Sanjai S
