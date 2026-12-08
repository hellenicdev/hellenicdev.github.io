# Festive logo (temporary)

Holiday swap of the HellenicDev brand mark for the Christmas artwork (Santa hat, snowflakes, holly, blue swooshes). Originals are in [`assets/logo-original/`](assets/logo-original/). Nothing in that folder is linked from the site.

`promotional-image.webp` is the "1 year of innovation" poster, not the brand mark, and was left as-is. Project screenshots under `kiosk/` were left as-is.

## Restore

Revert this commit (or the merge commit of the PR). That puts every original back at the site root, removes `assets/logo-original/`, and restores the markup, CSS, and service worker.

```bash
git revert <commit-sha>
```

To restore by hand instead:

1. Copy each file in `assets/logo-original/` back to the site root, overwriting the festive file of the same name.
2. Restore the reference edits in the table below (`index.html`, `style.css`, `style.min.css`, `sw.js`). Copying the images alone is not enough: the homepage points at `logo-header.webp` / `logo-header.png` and sizes them 720×418. `/logo.webp` and `/logo.png` are a 512×512 circle with transparent corners (Gmail strips CSS `border-radius`; the signature embeds `https://hellenicdev.eu/logo.webp`).
3. Delete `assets/logo-original/` if you do not want to keep the archive.

## What changed on screen

- Homepage header uses `logo-header.webp` (PNG fallback `logo-header.png`): a wide crop with the navy field keyed to `#111`, so it sits on the page background instead of a navy rectangle. Display size is `min(440px, 100%)`, with `width`/`height` set to 720×418.
- `/logo.webp` and `/logo.png` are a circular crop of that square, 512×512, with fully transparent corners. The mark stays centered. Gmail loads `https://hellenicdev.eu/logo.webp`.
- Favicons, the Apple touch icon, and the manifest icons are tight crops of the hat, wordmark, swooshes, and holly on the artwork's own navy, so they stay opaque and readable as small badges. Maskable icons keep the mark inside the center safe zone. `favicon.ico` contains 16, 32, and 48.
- Nav logos on Codriver and Currency Converter still use the 40×40 square (`logo-300`), now the festive badge, so light and dark headers both keep a solid chip.
- Social images stay 1200×630. `og-image.webp` is the page preview; `og-image.png` is a 192-color PNG for clients that do not take WebP.

## Files

Originals moved to `assets/logo-original/` (same filename). Festive replacements are at the old public paths.

| Public file | Was | Festive file |
| --- | --- | --- |
| `logo.webp` | 1152×1152 WebP master, 25 KB | 512×512 circular festive WebP, transparent corners (~14 KB). Signature URL. |
| `logo.png` | 300×300 PNG, duplicate of `logo-300.png` | 512×512 circular festive PNG, transparent corners (~80 KB) |
| `logo-header.webp` | (did not exist; header was briefly `logo.webp`) | 720×418 header WebP, navy keyed to `#111` |
| `logo-header.png` | (did not exist) | 720×418 header PNG fallback |
| `logo-300.webp` | 300×300 WebP | 300×300 festive square |
| `logo-300.png` | 300×300 PNG | 300×300 festive square |
| `og-image.webp` | 1200×630 WebP | 1200×630 festive card |
| `og-image.png` | 1200×630 PNG | 1200×630 festive card, 192-color PNG |
| `apple-touch-icon.png` | 180×180 PNG | 180×180 tight festive crop |
| `apple-touch-icon.webp` | 180×180 WebP (not linked) | 180×180 tight festive crop |
| `favicon-96x96.png` | 96×96 PNG | 96×96 tight festive crop |
| `favicon.ico` | single 48×48 icon | 16, 32, and 48 tight festive crops |
| `favicon.svg` | navy "HD" monogram | SVG wrapping the 96×96 festive PNG |
| `web-app-manifest-192x192.png` | 192×192 maskable | 192×192 festive mark inside the safe zone |
| `web-app-manifest-512x512.png` | 512×512 maskable | 512×512 festive mark inside the safe zone |

## References

| Location | Before | After |
| --- | --- | --- |
| `index.html` preload | `/logo-300.webp` | `/logo-header.webp` |
| `index.html` `<picture>` source | `/logo-300.webp` | `/logo-header.webp` |
| `index.html` `<img class="logo">` | `src="/logo-300.webp"`, 150×150 | `src="/logo-header.png"` (WebP via `<source>`), 720×418. Alt text stays `HellenicDev logo`. |
| `index.html` inline `.logo` | 150px, radius, shadow | `min(440px, 100%)`, no radius or shadow |
| `style.css` `.logo` | 150px, radius, shadow | `min(440px, 100%)`, no radius or shadow |
| `style.min.css` `.logo` | 150px, radius, shadow | `min(440px, 100%)`, no radius or shadow |
| `index.html` JSON-LD `Person.image` | `https://hellenicdev.eu/logo-300.webp` | same URL; file is now the festive square |
| `index.html` `og:image` / `twitter:image` | `https://hellenicdev.eu/og-image.webp` | same URL; file is now the festive card (1200×630) |
| `index.html` favicon, `favicon.ico`, apple-touch links | `/favicon-96x96.png`, `/favicon.ico`, `/apple-touch-icon.png` | same URLs; files replaced |
| `manifest.json` icons | `/web-app-manifest-192x192.png`, `/web-app-manifest-512x512.png`, `/logo-300.png`, `/favicon.svg` | same URLs; files replaced |
| `sw.js` precache | cache `hellenicdev-v7`, precaches `/logo-300.webp` | cache `hellenicdev-v10`, precaches `/logo-header.webp` and `/logo-300.webp` |
| `codriver/frontend/index.html` nav logo | `/logo-300.webp` + `/logo-300.png`, alt `HellenicDev Logo`, 40×40 | same URLs and attributes; files replaced |
| `currency-converter/templates/index.html` nav logo | `https://hellenicdev.eu/logo-300.webp` + `logo-300.png`, alt `HellenicDev Logo`, 40×40 | same URLs and attributes; files replaced |
| `currency-converter/templates/index.html` `og:image` | `https://hellenicdev.eu/og-image.png` | same URL; file replaced |

`404.html`, `offline.html`, and `privacy-policy.html` do not embed the brand image. Browsers still request `/favicon.ico` for them, which is now the festive icon. The privacy policy only mentions the logo as a trademark; that sentence is unchanged.
