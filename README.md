# Growfinity Digital Solutions

Growfinity’s multi-page marketing site, built with Next.js App Router, React, TypeScript, Tailwind CSS and GSAP.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build, run `npm run build`, then `npm run start`.

## SEO and launch

Set `APPROVED_SITE_URL` to the verified public HTTPS origin in the production build and runtime environment. Use the same origin in your hosting redirects. Local development, Vercel previews, and builds with this variable unset stay out of search. The Privacy Policy stays `noindex`.

After deploying, check that `/robots.txt` allows the public pages and points to `/sitemap.xml`. Check a homepage, service page and article for self-referencing canonical URLs. Verify the domain in Google Search Console, submit the sitemap, and use URL Inspection on key pages. Run mobile PageSpeed Insights against the live origin after deployment to measure hosting and device performance.

The service directory (`/services`) links to individual service pages and still contains the interactive examples. Edit the service page copy in `src/config/service-pages.ts`. The site serves the existing Mulish and Poppins fonts locally and uses Next.js for responsive image delivery. Keep the two SIL Open Font License notices with the font files in `public/fonts`.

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
