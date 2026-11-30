# sites

Marketing sites and landing pages, moved off Duda and hosted on Netlify. Each folder is one independent site with its own dependencies, so a change to one site never affects another.

| Folder | Live URL |
| --- | --- |
| `home-oxyclick` | https://home.oxyclick.com |
| `topdollarhub` | https://www.topdollarhub.com |
| `truebluedigitalmedia` | https://www.truebluedigitalmedia.com |
| `whitecroft` | https://www.whitecroft.co.th |

## How a site is built

Every site is a Next.js + Tailwind CSS project exported as plain static files:

- `next.config.ts` sets `output: "export"`, so `npm run build` writes the site to `out/`.
- `netlify.toml` tells Netlify the build command and publish folder.
- `scripts/flatten-segments.mjs` runs after each build. Without it, link prefetches return 404 on a static host.

## Editing content

Admins edit each site's text, images and lists in the Oxyclick dashboard under **Site Content**. Layout and design stay in this repo.

- `src/content/defaults.json` holds every editable field with its starting value. Pages read it through `import { content } from "@/content"`.
- Saving in the dashboard stores the content in the site's Netlify Blobs store (`site-content`) and triggers a rebuild. The edit is live when that build finishes.
- `scripts/content.mjs` runs before every dev run and build. It downloads the saved content to `src/content/published.json` and copies the defaults to `public/content-defaults.json`, which the dashboard reads from the live site to build its form. Both files are generated and git-ignored.
- Each Netlify site needs the environment variable `NETLIFY_BLOBS_TOKEN` (a Netlify personal access token). Without it the build still succeeds but shows the defaults, ignoring dashboard edits.

Rules for `defaults.json`, because the dashboard builds its form from it:

- The top-level keys are the editor's tabs: `site` for shared things, then one per page.
- Every value is text. Lists must have at least one item, and all items of a list have the same fields.
- A field whose default ends in an image extension gets an image picker. Editors may replace it with an uploaded image's full URL, so keep image sizes and crops in code with a fallback.
- Text shown through `<Rich>` supports `*highlight*`, `**bold**` and line breaks.

To make a field editable, add it to `defaults.json` and read it in the page. It appears in the dashboard after the site's next deploy.

## Add a site

```bash
node scripts/new-site.mjs <site-name>     # e.g. shop-oxyclick
```

This creates the folder with the same Next.js version and deploy setup as `home-oxyclick`. Then:

1. Build the pages in `<site-name>/src/app`, and put images in `<site-name>/public/images`.
2. If the site has forms, copy `src/lib/netlify-form.ts` and `public/__forms.html` from `home-oxyclick` and declare the site's own forms and field names in `__forms.html`.
3. To make the site editable in the dashboard, copy `scripts/content.mjs`, `src/content/index.ts` and `src/components/Rich.tsx` from `home-oxyclick`, write the site's `src/content/defaults.json`, add `"predev"` and `"prebuild": "node scripts/content.mjs"` to `package.json`, install `@netlify/blobs` as a dev dependency, git-ignore the two generated files, and add the site to `src/site-content/site-content.sites.ts` in `server-dashboard`.
4. Add the site to the table above.

## Deploy a site to Netlify

Create one Netlify site per folder, all connected to this repo:

1. Add new site → Import an existing project → pick this repo.
2. Set **Base directory** to the site's folder (for example `home-oxyclick`). The build command and publish directory come from that folder's `netlify.toml`.
3. If the site has forms, enable **Forms** and add an email notification.
4. Point the domain at the Netlify site.

With a base directory set, Netlify by default skips a build when nothing in that folder changed.

## Work on a site

```bash
cd <site-name>
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

Use Node 22 or newer.
