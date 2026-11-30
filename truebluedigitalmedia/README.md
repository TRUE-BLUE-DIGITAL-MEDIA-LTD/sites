# truebluedigitalmedia

Static rebuild of https://www.truebluedigitalmedia.com (previously hosted on Duda), built with Next.js and Tailwind CSS and deployed to Netlify. See the repo README for how sites in this repo are built and deployed.

```bash
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

Pages: Home (`/`), About (`/about`) and Contact (`/contact`). Any other address, including the old blog, shows the "page not found" page in `src/app/not-found.tsx`.

All text, images and lists are edited in the Oxyclick dashboard under **Site Content** (see the repo README). Their starting values are in `src/content/defaults.json`; images that ship with the site are in `public/images`.

The contact form uses Netlify Forms and is declared in `public/__forms.html`. Enable Forms on the Netlify site and add an email notification so submissions reach the owner.

The previous site loaded no analytics, cookie-consent or chat scripts, so this one loads none either.
