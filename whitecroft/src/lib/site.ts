import { content } from "@/content";

// Values that are not edited from the dashboard. Everything else a visitor
// reads comes from src/content (see src/content/index.ts).
export const site = {
  url: "https://www.whitecroft.co.th",
  gaId: "G-QRBBBQ69DM",
  // Marker position of the map on the contact page.
  map: { lat: 16.57301, lng: 104.71125, zoom: 13 },
};

export type NavLink = { label: string; href: string; children?: NavLink[] };

// The menu is stored as a flat list; an entry with a `parentHref` sits in the
// drop-down of the entry that has that address.
const entries = content.site.nav;
export const navLinks: NavLink[] = entries
  .filter((entry) => !entry.parentHref)
  .map(({ label, href }) => {
    const children = entries
      .filter((entry) => entry.parentHref === href)
      .map((child) => ({ label: child.label, href: child.href }));
    return children.length ? { label, href, children } : { label, href };
  });

// Pages that open with a photo: the header sits on top of it and stays
// see-through until the page is scrolled. Every other page gets a dark header.
export const overlayHeaderPaths = [
  "/",
  "/practiceareas",
  "/legal-document-library",
  "/about",
  ...content.practiceAreas.pages.map((page) => `/${page.slug}`),
];

// Sizes of the photos shipped with the site, so the browser can reserve their
// space. A photo swapped in from the dashboard uses `fallback`.
const imageSizes: Record<string, { width: number; height: number }> = {
  "/images/post-wills-estates.jpg": { width: 1920, height: 1270 },
  "/images/post-legal-advice.png": { width: 823, height: 821 },
  "/images/team-tidarat.jpg": { width: 1920, height: 2880 },
};

export function imageSize(src: string, fallback: { width: number; height: number }) {
  return imageSizes[src] ?? fallback;
}
