# Tantara Development Insights — website

Static, bilingual (English / Portuguese) website for Tantara Development Insights and its regional practices, Tantara Indian Ocean and Tantara Central Asia. It follows the *Website Design & Development Specification v1.0* (page inventory, clean URLs, colour tokens, accessibility, content model), with an Apple-inspired presentation:

- large headlines, plenty of white space, alternating white and light-grey bands
- rounded tiles, pill buttons, chevron links, sticky translucent navigation and a product-style sub-navigation
- full-bleed photography, horizontal galleries, gentle scroll reveals (switched off under reduced-motion)

No framework and no runtime dependencies: Node 18+ only.

## Quick start

```bash
npm run dev          # build + serve on http://localhost:4321
npm run build        # production build → dist/ (clean URLs)
npm run build:preview  # build with relative links (open dist/index.html from disk)
SITE_URL=https://www.your-domain.com npm run build   # sets canonical URLs, hreflang and sitemap
```

## Structure

```
content/content.mjs   All copy, EN + PT, in one content model (services, products, regions, values…)
src/build.mjs         Templates and page generator (layout, nav, footer, every page)
src/serve.mjs         Local static server
public/css/style.css  Design system
public/js/main.js     Menu, scroll reveal, galleries, form checks (progressive enhancement)
public/img/           WebP images and logos
dist/                 Generated site (deploy this folder)
```

## Routes (spec 03)

| English | Portuguese |
|---|---|
| `/` | `/pt/` |
| `/about/` | `/pt/about/` |
| `/services/` · `/services/{slug}/` | `/pt/services/…` |
| `/regions/` · `/regions/indian-ocean/` · `/regions/central-asia/` | `/pt/regions/…` |
| `/products/` · `/products/{slug}/` | `/pt/products/…` |
| `/contact/` · `/privacy/` | `/pt/…` |
| `/insights/` (noindex, not in nav or sitemap until articles exist) | |

Each page has a title, meta description, canonical URL and `hreflang` links, and `sitemap.xml` and `robots.txt` are generated.

## Editing content

Every string is `L('English', 'Português')` in `content/content.mjs`. To move to a CMS, map those objects to the content model in spec section 07 (Services, Regions, Products, Insights) and swap the import in `src/build.mjs` for a CMS fetch at build time.

## Before launch (open items)

- [ ] Verified contact details for both practices (currently marked "To be completed")
- [ ] Legal entity names and registration details, once registration is complete. Do **not** publish ownership or board arrangements (spec 01).
- [ ] Central Asia: regional proposition, sub-regional profiles, licensed photography. The Central Asia example questions are prospective and need confirming.
- [ ] Team and partner profiles (with consent)
- [ ] Privacy notice (legal review)
- [ ] Enquiry endpoint: the form posts to `/api/enquiry`. Implement server-side validation, spam protection (the hidden `website` field is a honeypot) and tested email delivery, e.g. a serverless function on Netlify or Vercel, or a form service.
- [ ] Domain, hosting and backups; set `SITE_URL`
- [ ] Downloadable regional PDFs (EN/PT)
- [ ] Test at 375, 768 and 1440 px; keyboard; contrast (spec 07)

## Deploy

Any static host works: Netlify, Vercel, Cloudflare Pages, GitHub Pages or S3. Build command: `npm run build`. Publish directory: `dist`.

## Credits

Photographs from Wikimedia Commons under free licences (see the site footer for the full list). The Inter font is licensed under the SIL Open Font Licence.
