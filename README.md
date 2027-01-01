# For Shiny · A Little Surprise

A warm cream, burgundy, and coral-rose birthday surprise built with gentle thread-tied photo galleries, rolling memory strips, a scroll-triggered ambient melody, and an interactive 3D birthday cake with sound.

## Run locally

```bash
npm start
```

Then open http://localhost:3000.

## Deploy on Vercel

Configured with `vercel.json`:
- Serves `index.html`, `style.css`, `app.js`, `photos.js`, and `/photos/*` directly from Vercel's CDN with immutable caching for images.
- Rewrites all routes (`/first-birthday`, `/little-years`, `/wild-and-sweet`, `/golden-glow`, `/now-and-always`, `/a-note`, `/make-a-wish`) cleanly to `/index.html`.
