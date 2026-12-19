# home_menu

A QR code guests scan to see the menu of "house drinks" when visiting my home.

## Updating the menu

Edit `site/menu.js` and commit. The site republishes automatically (about a minute).
Add `ingredients: [...]` or `note: "..."` to a drink and guests can tap it to see more.

## How it's published

GitHub Pages serves the `site/` folder through `.github/workflows/pages.yml`.
In the repo settings, Pages > Source must be set to **GitHub Actions**.

## Old starter app

`client/` is an unused Vue starter from earlier. It isn't part of the published site.

## QR code

`qr/frahnkjuice-qr.png` (print-ready, white background) and `qr/frahnkjuice-qr.svg` (scales to any size) both point to https://frahnkjuice.com.
Print at 1 inch (2.5 cm) or larger. Keep the white border around it.
