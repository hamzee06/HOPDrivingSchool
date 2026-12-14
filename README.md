# HOP Driving School — website

React 19 + Vite + TypeScript + Tailwind v4 + React Router + Framer Motion + Lucide.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # regenerates sitemap.xml/robots.txt, type-checks, builds to dist/
```

## Where to change things
| What | File |
|---|---|
| Name, tagline, phone, WhatsApp, email, address, hours, social, announcement bar, reviews link, **course confirmation / price / duration** | `src/config/siteConfig.ts` |
| Production URL (canonicals, sitemap, Open Graph) | `siteConfig.url` |
| Courses copy | `src/data/courses.ts` |
| Service areas (set `confirmed: true` per area) | `src/data/locations.ts` |
| Instructors, testimonials, FAQs, blog posts | `src/data/*.ts` |
| Gallery & success stories | `src/pages/Gallery.tsx`, `src/pages/SuccessStories.tsx` |
| Legal text (drafts!) | `src/pages/Legal.tsx` |

Nothing is invented: empty config values are hidden, prices show "Price on request", unconfirmed courses/areas are labelled and set `noindex`, and structured data only includes verified fields.

## Booking form delivery (NOT connected yet)
The form posts JSON to `VITE_ENQUIRY_ENDPOINT`. Until that is set, submitting shows an explicit
"your request has NOT been sent" notice with email/WhatsApp fallbacks.

`api/enquiry.ts` is a ready Vercel serverless function (Resend email). To enable:
1. Deploy to Vercel; set server env vars `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` (see `.env.example`). Never prefix secrets with `VITE_`.
2. Set `VITE_ENQUIRY_ENDPOINT=/api/enquiry`.
3. Optional: Cloudflare Turnstile (`VITE_TURNSTILE_SITE_KEY` + server `TURNSTILE_SECRET_KEY`).
4. Send a real test enquiry and confirm it arrives. This path has not been tested against a live provider.

Built-in spam protection: hidden honeypot field, minimum fill time, server validation, optional Turnstile.

## Before launch checklist
- Replace stock photos in `public/images` (they are generic stand-ins, not HOP's) with real HOP photos.
- Fill real contact details, hours, areas, instructor details (with consent) and genuine reviews; set `reviews.useSamples = false`.
- Set `siteConfig.url`, rerun `npm run build`.
- Have the Privacy Policy and Terms reviewed.
- This is a client-rendered SPA. For best local SEO consider pre-rendering (e.g. `vite-react-ssg`) or hosting with a prerender service; `vercel.json` / `public/_redirects` provide SPA fallbacks.
