// Prepares the site's editable content. Runs before `npm run dev` and
// `npm run build`.
//
// 1. Downloads the content saved from the Oxyclick dashboard (Netlify Blobs,
//    store "site-content", key "current") into src/content/published.json.
//    Without credentials it writes `{}`, so the site shows the defaults.
// 2. Copies src/content/defaults.json to public/content-defaults.json. The
//    dashboard reads that file from the live site to know which fields exist.
//
// Netlify sets SITE_ID during a build. NETLIFY_BLOBS_TOKEN (a Netlify personal
// access token) has to be added to the site's environment variables. To see
// saved content locally, put NETLIFY_SITE_ID and NETLIFY_BLOBS_TOKEN in
// .env.local.
//
// When the dashboard server runs locally with SITE_CONTENT_LOCAL_DIR, it saves
// to .content-local/current.json instead of Netlify; without credentials that
// file is used, so local edits survive a restart.
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { getStore } from "@netlify/blobs";

const STORE = "site-content";
const KEY = "current";
const PUBLISHED = "src/content/published.json";

try {
  process.loadEnvFile(".env.local");
} catch {
  // No .env.local: use the environment as it is.
}

const siteID = process.env.SITE_ID || process.env.NETLIFY_SITE_ID;
const token = process.env.NETLIFY_BLOBS_TOKEN;

let published = {};
if (siteID && token) {
  // A failure here stops the build on purpose: publishing the defaults over
  // saved edits would be worse than keeping the previous deploy live.
  const store = getStore({ name: STORE, siteID, token, consistency: "strong" });
  const saved = await store.get(KEY, { type: "json" });
  if (saved?.content && typeof saved.content === "object") {
    published = saved.content;
    console.log(`content: using content saved ${saved.updatedAt ?? "earlier"}`);
  } else {
    console.log("content: nothing saved yet, using the defaults");
  }
} else if (await readLocal()) {
  published = (await readLocal()).content;
  console.log("content: using content saved locally (.content-local)");
} else {
  const missing = token ? "SITE_ID" : "NETLIFY_BLOBS_TOKEN";
  const log = process.env.NETLIFY ? console.warn : console.log;
  log(`content: ${missing} is not set, using the defaults (dashboard edits are NOT applied)`);
}

async function readLocal() {
  try {
    const saved = JSON.parse(await readFile(".content-local/current.json", "utf8"));
    return saved?.content && typeof saved.content === "object" ? saved : null;
  } catch {
    return null;
  }
}

await writeFile(PUBLISHED, JSON.stringify(published, null, 2) + "\n");
await mkdir("public", { recursive: true });
await copyFile("src/content/defaults.json", "public/content-defaults.json");
