# BISMI Tours & Travels

An unofficial, static website redesign concept. The business name and contact information are configurable in `src/config/business.js`. This project has no connection to the existing business website and does not transmit enquiries.

## Run locally

Use Node.js 22 or later and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite.

```bash
npm run lint
npm test
npm run build
npm run preview
```

The preview command serves the production build locally. No environment variables or backend services are required.

## What is included

- Responsive homepage with destination photography, quick trip planning and featured experiences.
- About, searchable tour packages, individual package pages, vehicle services and comparison, vehicle details, gallery and lightbox.
- Five-step trip planner with validation, editable review and clipboard copying.
- Contact enquiry preview, draft privacy and terms pages, custom 404 and photo credits.
- Separate `/admin-demo` preview with sample package, vehicle, enquiry, gallery, content and settings controls. Its mock changes use browser localStorage and do not update the customer-facing catalog.

Customer enquiry entries stay in React memory and disappear when the page is left or refreshed. The admin preview stores only its own sample content. Do not enter real customer information. No booking, message delivery or authentication is implemented.

## Project structure

- `src/config/business.js` contains the display name and contact details.
- `src/data/` contains packages, vehicles and gallery entries.
- `src/services/catalog.js` provides a read interface for replacing static data later.
- `src/utils/planner.js` contains validation and enquiry formatting.
- `src/components/` contains shared layout, cards, dialogs and gallery controls.
- `src/pages/` contains routed views.
- `src/styles/site.css` contains design tokens, Tailwind utilities and responsive styling.
- `asset-attribution.json` records photo sources, authors and licenses. The same information is available at `/photo-credits`.

Photography is illustrative. Vehicle configurations and availability require confirmation. In particular, the van image shows a Force Traveller as a general illustration and does not confirm seating. Replace illustrative photography with approved business assets if provided. The original logo, exact office address, confirmed itineraries, prices, vehicle configurations and business approval remain outstanding.

## Routes

`/`, `/about`, `/packages`, `/packages/:slug`, `/services`, `/services/:slug`, `/gallery`, `/contact`, `/plan-your-trip`, `/privacy-policy`, `/terms`, `/photo-credits`, and `/admin-demo`. Unknown paths show a custom 404 view.

## Assets

Images are local WebP files with smaller variants. Their Creative Commons licenses and required attribution are recorded in `asset-attribution.json` and displayed on the photo credits page. Adapted images retain their respective licenses. The optional Python scripts in `scripts/` document the original Wikimedia retrieval process and require Pillow and network access. They are unnecessary for building or running the site. Review new assets and their licenses before replacing existing files.

## Future backend

See [BACKEND-PLAN.md](BACKEND-PLAN.md) for the proposed Supabase architecture. See [DEPLOYMENT.md](DEPLOYMENT.md) for static hosting instructions.

## Demo limitations

The site is intentionally marked noindex and has no production canonical URL. Metadata is updated in the browser, so social crawlers may see the default HTML metadata. Production SEO would benefit from prerendering or server-rendered metadata after authorization. The legal pages are drafts requiring client review. Lighthouse scores have not been measured.
