# Mountain Top Majestic Coffee — website concept

Static GitHub Pages website for Mountain Top Majestic Coffee with dedicated coffee catalog, menu, quiz, events, visit/hours, reviews, story and contact pages.

## Deployment
Publish the main branch's root folder with GitHub Pages. The project site uses the /mountain-top-coffee/ path.

## Live hours and reviews
GitHub Pages serves static files and cannot run the original Cloudflare Worker or store secret API credentials. The storefront currently uses honest fallbacks and Google Maps links. Set GOOGLE_PLACES_ENDPOINT in app.js only after deploying a separately configured, secured Google Places Worker. The backend must return the expected JSON schema and allow this site's origin via CORS. Keep the Places API key server-side; never add it to client code or this repository. Confirm the exact business listing and Google API billing/restrictions first.

The actual cafe menu board prices should be confirmed with the owner. Email inquiries prepare an email; checkout/payment and automatic subscriptions are not implemented.

The original prospect website remains untouched. This is a redesign concept, not the official shop's live website.

An optional independently deployed Worker is provided at backend/worker.js. Configure its secret Google credentials and ALLOWED_ORIGIN=https://jack11111.github.io. Set usage quotas/rate limiting before enabling it publicly (CORS is not an authentication or rate-limiting mechanism).
