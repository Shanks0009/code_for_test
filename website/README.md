# Acme — Minimal Responsive Website Starter

A clean, fast static site scaffold with semantic HTML, accessible navigation, and responsive styles.

## Quick start

Open `index.html` in your browser. If you have a dev server (e.g. VS Code Live Server), serve the folder for best results.

- Entry: `index.html`
- Styles: `assets/css/styles.css`
- Script: `assets/js/main.js`
- Images: `assets/img/`

## Features

- Responsive layout with CSS Grid and flexbox
- Accessible mobile navigation (keyboard and aria attributes)
- Smooth scrolling for in-page links
- Lightweight, no framework

## Customize

- Edit colors and spacing in `:root` CSS variables in `assets/css/styles.css`.
- Replace the hero copy and sections in `index.html`.
- Add images to `assets/img/` and reference them in `index.html`.
- Hook up the contact form to a backend by replacing the simulated submit in `assets/js/main.js` with a real `fetch` call.

## Deploy

You can host this on any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages).

- Ensure your site root serves `index.html`.
- Adjust asset paths if your host serves from a subpath.