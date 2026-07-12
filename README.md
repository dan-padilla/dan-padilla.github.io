# Daniel Padilla — Resume

A fast, static, single-page resume site. No build step, no framework —
just HTML, CSS, and a small bit of vanilla JS.

**Live site:** not deployed yet — see "Deploying with GitHub Pages"
below, then swap this line for your live URL once it's up.

## Features

- **Bilingual** — a switch in the header toggles the entire page between
  English and Spanish, remembers your choice on return visits, and
  updates `<html lang>` for accessibility.
- **Print-friendly** — dedicated print styles strip the UI chrome so it
  comes out clean if exported or printed to PDF.
- **No dependencies** — everything renders from three files
  (`index.html`, `style.css`, `script.js`). Nothing to install, nothing
  to build.
- **Responsive** — down to mobile screen widths.

## Project structure

```
.
├── index.html            # page content and structure
├── style.css              # all styling, colors, layout
├── script.js               # language toggle + footer date
├── favicon.svg              # site icon (source)
├── favicon.png               # site icon (PNG fallback)
├── apple-touch-icon.png       # icon used on iOS home screens
└── README.md
```

## Editing the content

Open `index.html` — English copy sits directly in the markup, and each
translatable element carries a `data-i18n="key"` attribute. The
Spanish translation for that key lives in the `translations` object
near the top of `script.js`. Update both places when you change a line
so the two languages stay in sync.

Colors, fonts, and spacing are controlled from the `:root` block at
the top of `style.css` — change a value there and it updates
everywhere it's used.

## Running it locally

No server required — just open `index.html` in a browser. For
live-reload while editing, the VSCodium/VS Code **Live Server**
extension works well: right-click `index.html` → "Open with Live
Server".

## Deploying with GitHub Pages

1. Push this repo to GitHub.
2. Go to the repo's **Settings → Pages**.
3. Under "Build and deployment", set **Source** to `Deploy from a
   branch`, branch to `main`, folder to `/ (root)`, then **Save**.
4. Your site goes live in about a minute at:
   `https://<your-username>.github.io/<repo-name>/`

   (Name the repo `<your-username>.github.io` instead if you want the
   shorter URL with no repo name in the path.)

## License

Personal resume content — not for reuse. The code structure itself is
free to adapt for your own resume site.