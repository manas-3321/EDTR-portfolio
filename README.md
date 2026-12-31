# Manas Kumar — Video Editing Portfolio

A mobile-first dark cyber-themed video editing portfolio built with **React + Vite + CSS** (no backend or database required).

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Edit Your Info & Add New Videos

Everything lives in one file: **`src/data/portfolioData.js`**.

- **Add a new video**: Upload it to Google Drive with sharing set to *"Anyone with the link can view"*, copy its `FILE_ID` from `https://drive.google.com/file/d/FILE_ID/view`, and add an entry to the `VIDEOS` array with its `title`, `category` (`Anime` | `Movie` | `Reels/Shorts` | `Client Work`), `aspectRatio` (`16 / 9`, `9 / 16`, `4 / 3`, or `1 / 1`), `description`, and `driveId`.
- **Add your WhatsApp number**: Set `SITE_CONFIG.contact.whatsappNumber` (digits only with country code, e.g. `'919876543210'`).
- **Add a Hero background showreel**: Put a short, compressed `.mp4` inside `public/showreel.mp4` and set `SITE_CONFIG.heroShowreelUrl = './showreel.mp4'`.
- **Change accent colour**: Update `SITE_CONFIG.accent`.

## Deploy Free

### Option 1: Vercel (Easiest)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your repo.
3. Vercel auto-detects Vite (`npm run build`, output `dist`). Click **Deploy**.

### Option 2: GitHub Pages
1. Push this folder to a GitHub repository.
2. Install `gh-pages`: `npm install --save-dev gh-pages`
3. Add `"deploy": "gh-pages -d dist"` to `scripts` in `package.json`.
4. Run `npm run build && npm run deploy`.
5. In your repo **Settings → Pages**, select the `gh-pages` branch.
