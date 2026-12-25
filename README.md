# Portfolio

Personal site of Esteban Jiménez: https://esteban-jimenez.vercel.app

Next.js (App Router) + Tailwind CSS, deployed on Vercel.

- Copy and data: `src/content.ts`
- Page: `src/app/page.tsx`, styles: `src/app/v2.css`
- Components: `src/components` (header, logos, scroll reveal, product marks)
- Company logos: `public/logos`; technology icons: `public/tech` (Simple Icons)
- Search texts and public address: `src/site.ts` (metadata, sitemap, structured data)
- Site verification: `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION`, set in Vercel
- Analytics: Vercel Web Analytics and Speed Insights, no cookies; enable both in the Vercel project
- Google Analytics: `NEXT_PUBLIC_GA_ID`; loads only after the visitor accepts (`src/consent.ts`,
  `src/components/ConsentNotice.tsx`, `src/components/GoogleAnalytics.tsx`). Text at `/privacidad`
- Public CV: `public/cv-esteban-jimenez.pdf` (no phone, address or references)
- `src/app/_v1` keeps an earlier design proposal; it is not routed.

Company and product logos belong to their owners and are shown only to name the
companies and products I worked on.

```text
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build
```
