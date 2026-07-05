# Portfolio (React + Vite)

A single-page React portfolio. No router, no CSS framework, no backend —
just components reading from one data file, so it's easy to explain and
easy to deploy.

## Project structure

```
src/
├── data/content.js       ← all your text/links/projects live here
├── components/           ← one component per section
├── App.jsx                ← composes the sections
├── index.css               ← all styling, plain CSS variables
└── main.jsx                 ← React entry point
```

To change your content (name, projects, skills, etc.), you only ever
need to edit `src/data/content.js`. You should not need to touch the
component files unless you're adding a new section.

## Run it locally

You need [Node.js](https://nodejs.org) installed (v18+ recommended).

```bash
npm install
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

## Add your résumé

Drop your résumé PDF into the `public/` folder and name it `resume.pdf`.
Delete the placeholder text file there. That's it — no code changes needed.

## Build for production

```bash
npm run build
```

This creates a `dist/` folder with plain HTML/CSS/JS — that folder is
literally your entire deployable site.

---

## Deploying (pick one — both are free and take under 5 minutes)

### Option A: Vercel (recommended, easiest)

1. Push this project to a GitHub repo (see "Getting this onto GitHub" below).
2. Go to [vercel.com](https://vercel.com), sign in with GitHub.
3. Click **Add New → Project**, select your repo.
4. Vercel auto-detects Vite. Leave all settings as default.
5. Click **Deploy**. Done — you get a live URL immediately.

Every time you push to GitHub after this, Vercel redeploys automatically.

### Option B: Netlify

1. Push this project to GitHub.
2. Go to [netlify.com](https://netlify.com), sign in with GitHub.
3. Click **Add new site → Import an existing project**, pick your repo.
4. Build command: `npm run build`
   Publish directory: `dist`
5. Click **Deploy site**.

### Option C: No GitHub, just drag-and-drop (fastest, but no auto-redeploy)

1. Run `npm run build` locally.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag the `dist` folder onto the page. Done.

## Getting this onto GitHub (if you haven't already)

```bash
git init
git add .
git commit -m "Initial portfolio"
```

Then create a new empty repo on GitHub (no README/license), and run the
two commands GitHub shows you, which look like:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

## Why this shouldn't give you deployment trouble

- `base: './'` in `vite.config.js` means the built site works regardless
  of what sub-path it's hosted on.
- No environment variables, no API keys, no backend — nothing to
  configure or forget on the hosting platform.
- No CSS framework build step (Tailwind, etc.) that could silently fail —
  it's plain CSS bundled by Vite.
- `.gitignore` excludes `node_modules` and `dist`, so you're not
  accidentally committing huge folders or stale builds.
