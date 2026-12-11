# 2026 Year in Review (Landing Page)

A shareable, Spotify-Wrapped-style "2026 Year in Review" landing page. Static HTML/CSS/JS — no build step.

## Customize
1. Open `script.js` and edit the `moments` array (date, tag, title, text, theme: lime/pink/cyan/orange).
2. Update the `closingQuote`, stats, and your name/title in `index.html`.
3. (Optional) Replace colors/fonts in `styles.css` (`:root` variables).

## Run locally
Open `index.html` in a browser, or serve the folder:
```powershell
npx serve .
# or: python -m http.server 8080
```

## Publish (free)
- **GitHub Pages:** push this folder to a repo → Settings → Pages → deploy from `main`.
- **Netlify/Vercel:** drag-and-drop the folder (or connect the repo). No build command; publish directory = this folder.

## Files
- `index.html` — structure/content
- `styles.css` — Wrapped-style theme
- `script.js` — your moments + share/copy link
