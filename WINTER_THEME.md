# Winter / Christmas theme (temporary)

Seasonal overlay for the main HellenicDev pages: falling snow, string lights, a holiday banner, countdown to 2027, and related decorations. Original page markup, Cookiebot, analytics, and project subfolders are unchanged apart from a CSS/JS include.

The theme lives in:

- [`css/winter-theme.css`](css/winter-theme.css)
- [`js/winter-theme.js`](js/winter-theme.js)

It is included on `index.html`, `404.html`, `offline.html`, and `privacy-policy.html`. Codriver, the currency converter, and other project folders are not themed.

## Auto-off

The script turns the theme on through **15 January 2027** (local time) and leaves it off from **16 January 2027**. After that date the extra CSS/JS files can stay in the repo; they no-op unless forced on.

## Toggle

| Goal | How |
| --- | --- |
| Preview after the season, or force on | Open a themed page with `?winter=on` |
| Turn off for this browser tab session | Open a themed page with `?winter=off` |
| Preview New Year fireworks | Add `?fireworks=1` |
| Disable for everyone | Remove the winter include comments/tags from the four HTML files, or delete the two theme files |

`?winter=on` and `?winter=off` are stored in `sessionStorage` for the tab session so inner pages keep the same choice.

## Restore

Delete the include blocks marked `winter-theme` in the four HTML files, then delete `css/winter-theme.css`, `js/winter-theme.js`, and this note. If `sw.js` precaches the theme files, drop those entries and bump the cache name.

`prefers-reduced-motion: reduce` keeps a still winter look and skips snow motion, the sleigh, cursor trail, and fireworks.
