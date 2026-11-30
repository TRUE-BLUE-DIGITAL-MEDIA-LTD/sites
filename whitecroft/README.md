# whitecroft

Static rebuild of https://www.whitecroft.co.th (previously hosted on Duda), built with Next.js and Tailwind CSS and deployed to Netlify. See the repo README for how sites in this repo are built and deployed.

```bash
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

All text, images and lists are edited in the Oxyclick dashboard under **Site Content** (see the repo README). Their starting values are in `src/content/defaults.json`; images that ship with the site are in `public/images`. Adding a practice area or a news post there adds its page on the next build. Downloadable documents are in `public/files`.

Page addresses match the original site, including the capital letters in `/Litigation` and `/News`.

The "Free Evaluation" form at the bottom of every page uses Netlify Forms and is declared in `public/__forms.html`. The Google Analytics ID is set in `src/lib/site.ts`. The map on the contact page is a Google Maps embed, positioned from `site.map`.
