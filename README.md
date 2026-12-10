# NEXORA AI Landing Page

A static landing page for NEXORA AI, a next-gen AI productivity engine. It is built with plain HTML, CSS and JavaScript, so it has no build step.

## Project structure

```
.
├── index.html               # Page markup
├── css/
│   ├── styles.css           # Main styles
│   └── bento.css            # Bento grid (features) styles
├── js/
│   ├── main.js              # Page behavior
│   └── interactive-demo.js  # Interactive demo
├── assets/screenshots/      # Generated screenshots
├── capture-screenshots.js   # Puppeteer screenshot script
├── test-console.js          # Console test helper
└── .vscode/launch.json      # Chrome debug configuration
```

## Running locally

Serve the folder with any static server. For example:

```bash
npx http-server . -p 8080 -c-1
```

Then open <http://localhost:8080>. In VS Code, you can also press F5 to use the **Launch Chrome against localhost** configuration, which targets port 8080.

## Capturing screenshots

[`capture-screenshots.js`](capture-screenshots.js) uses `puppeteer-core` to save desktop and mobile screenshots to `assets/screenshots/`.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Serve the site on **port 8000**, which is the port the script uses:
   ```bash
   npx http-server . -p 8000
   ```
3. Run the script:
   ```bash
   node capture-screenshots.js
   ```

The script expects Chrome at `C:\Program Files\Google\Chrome\Application\chrome.exe`. Edit `chromePath` in the script if yours is elsewhere.

## External dependencies (loaded from CDN)

- Google Fonts (JetBrains Mono, Plus Jakarta Sans)
- [Lucide](https://lucide.dev) icons
- [GSAP](https://gsap.com) and ScrollTrigger

An internet connection is needed for these to load.
