# Sava Eco Retreat (savabali.com)

Next.js redesign of savabali.com. It keeps the original photos, fonts and colours.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # all 7 pages prerender as static
```

- **Content:** shared copy, prices, testimonials and nav are in `lib/content.ts`. Page-specific copy is in each `app/<route>/page.tsx`.
- **Images:** `public/images/<page>/`, downloaded from the old site with `node scripts/fetch-assets.mjs`. When you add an image, regenerate `lib/image-dims.json`, which the galleries use for layout.
- **Fonts:**
  - Mate SC (headings), Tangerine (script), Montserrat (nav) and Raleway (buttons) load through `next/font/google`.
  - Gentium Basic (body) is self-hosted in `app/fonts/`.
- **Theme:** the colour tokens and the single section spacing value (`--section-y`) are in `app/globals.css`.
- **Bookings:** every button opens an email to savaecoretreat@gmail.com.
- **Old URLs:** old Weebly URLs (`/food.html` etc.) redirect to the new routes via `next.config.ts`.
