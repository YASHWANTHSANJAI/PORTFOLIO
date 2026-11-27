# Yashwanth Sanjai S — Portfolio

Personal portfolio of **Yashwanth Sanjai S**, B.Tech Electronics & Communication Engineering student (Class of 2029) focused on embedded systems, VLSI and hardware.

Built with **React + Vite** and deployed on **Vercel**. Stark-lab HUD design: arc-reactor hero, holographic skill ring, project "suit diagnostics" and a targeting-reticle cursor.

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

All text lives in **`src/data.js`** — projects, skills, learning topics, about-me and contact links. Change it there and the whole site updates.

| File | What it controls |
| --- | --- |
| `src/data.js` | All content |
| `src/index.css` | Theme, colours, fonts, layout |
| `src/components/` | One file per section |
| `public/` | Static files (add `resume.pdf` here to show the résumé buttons) |

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com). Vercel detects Vite automatically and redeploys on every push.
