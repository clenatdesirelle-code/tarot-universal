# Daisy B — Tarot & Direct Energy Readings

The site is a static HTML, CSS and JavaScript experience. Serve this directory with any static host (or locally with `python3 -m http.server`) and open `index.html`. The previous HTML URL redirects to the new entry point.

Translations live in the `translations` object in `app.js`. The gallery uses the public screenshots already in the repository; to add or replace screenshots, put the files in the repository and edit the `readingImages` list in `app.js`. Static hosting cannot discover newly added files automatically.

The donation button opens the existing Stripe link. Configure and verify the payment amounts available in Stripe separately; the site cannot change the checkout's settings or guarantee a €0 checkout.
