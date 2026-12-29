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

Leave `APPROVED_SITE_URL` unset until launch. Set it to the approved HTTPS origin in the production build environment only. This enables indexing, canonical URLs, social metadata and the sitemap for the homepage, blog and six guides. Vercel previews and local development stay excluded. The privacy policy remains noindex.

## Website enquiries

Run npm install after pulling the contact form changes. Set MONGODB_URI in the server environment locally and on the deployment host. Set MONGODB_DB to override the default growfinity database. Keep both variables server-only. Allow the application to connect and upsert documents in the enquiries collection. Restrict read access to staff who handle enquiries.

The form posts to /api/enquiries. After MongoDB acknowledges the brief, Next.js runs both notifications in the background. Use a host that supports Next.js after() and allow at least 30 seconds for the function. Rate-limit this public endpoint on the host before launch.

### Email setup

- Verify a sending domain in Resend and create a sending API key.
- Set RESEND_API_KEY and ENQUIRY_FROM in the server environment, then restart or redeploy. Example sender format is Growfinity Digital Solutions <enquiries@your-verified-domain.example>. Never expose these values through NEXT_PUBLIC_ variables.
- The team inbox comes from siteConfig.contact.email. Team replies go to the customer. Customer replies go to Growfinity. Each message has a separate idempotency key.
- Test with a controlled address on staging. Check both inboxes and confirm one document in growfinity.enquiries with emailIds.team and emailIds.customer. These IDs indicate provider acceptance. Check Resend for delivery or bounces.
- If a send times out or receives a transient error, the server retries once. Missing IDs mean acceptance is unconfirmed. Check the provider logs before following up manually. There is no scheduled replay of failed emails.

## Blog

The blog lives at /blog. Edit src/content/posts.ts to revise articles and their sources. The first three items populate the editorial Trending topics section. It is curated, not a live traffic ranking. Rebuild after edits and check the production sitemap and canonical URLs before submitting sitemap.xml in Search Console.
