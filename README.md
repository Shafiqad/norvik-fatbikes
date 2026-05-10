# Norvik Fatbikes

Statische demo-website voor Norvik Fatbikes — drie elektrische fatbike-modellen, accessoires en een bestelflow.

## Stack

- HTML, CSS, vanilla JS (geen build-step)
- Bebas Neue + Inter via Google Fonts
- Foto's via Unsplash CDN

## Lokaal draaien

```sh
python3 -m http.server 8765
```

Open daarna http://localhost:8765/.

## Bestanden

- `index.html` — homepage met hero, modellen, accessoires, service, footer
- `bestellen.html` — bestelformulier met live prijsoverzicht
- `styles.css` — alle styling, mobile-first responsive
- `script.js` — mobile menu + bestelformulier-logica
