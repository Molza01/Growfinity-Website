# Growfinity Digital Solutions

Phase 1 homepage foundation built with Next.js App Router, React, TypeScript, Tailwind CSS, GSAP ScrollTrigger and HTML Canvas.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build`, then `npm run start`.

## Cinematic frames

The hero requests frames from the ImageKit base URL in `src/lib/frame-config.ts`. It loads the opening still first, then prioritises nearby frames with a three-request queue and bounded 16-frame desktop / 8-frame small-screen LRU cache. The supplied `frames/` backup and `resources/` source materials remain in the workspace and are excluded from source control and Vercel uploads. A single opening WebP is shipped for the initial paint and static fallback.

The current environment could not connect to ImageKit or the npm registry (`EACCES`), so dependencies could not be installed and the CDN/browser/build checks remain pending. Local supplied frames were checked for count, exact sequence, WebP dimensions, and the opening, midpoint, and ending visual progression. Run `npm install` in a network-enabled environment before using the commands above.

## SEO and launch

Metadata is configured in the App Router. Robots metadata and `robots.txt` currently set the site to noindex/disallow until launch approval. The sitemap remains empty until a production domain is approved. No business address, reviews, ratings, or domain has been asserted.
