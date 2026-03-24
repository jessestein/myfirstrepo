# V71 Sound Lab

A simple responsive website that helps drummers understand the Roland V-Drums V71 module and generate practical starting settings for ideal sound shaping.

## Features

- Interactive V71 sound tweaker (style, room, output target, intensity)
- Suggested starting values for attack, ambience, EQ, and compression
- Quick reference for V71 signal flow and common sound fixes
- Mobile-friendly single-page layout

## Open locally

Because this is a static site, you can open `index.html` directly in your browser.

If you prefer a local server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Project files

- `index.html`: page structure and content
- `styles.css`: visual design and responsive layout
- `script.js`: interactive settings recommendation logic

## Publish with GitHub Pages

1. Push this repository to GitHub.
2. In GitHub, open repository settings.
3. Go to **Pages**.
4. Under **Build and deployment**, set:
	- **Source**: Deploy from a branch
	- **Branch**: `main`
	- **Folder**: `/ (root)`
5. Save and wait 1-2 minutes for deployment.

Your site URL should be:

`https://jessestein.github.io/myfirstrepo/`
