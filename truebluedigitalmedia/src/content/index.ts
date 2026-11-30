// The site's editable content.
//
// `defaults.json` is the content written in this repo. `published.json` holds
// the edits saved from the Oxyclick dashboard; `scripts/content.mjs` downloads
// it before every dev run and build (it is `{}` when nothing has been saved).
// Saved values win, and anything missing from them falls back to the defaults,
// so a field added in code shows up before anyone has edited it.
import defaults from "./defaults.json";
import published from "./published.json";

// The same shape with every text and list emptied.
function blank(shape: unknown): unknown {
  if (typeof shape === "string") return "";
  if (Array.isArray(shape)) return [];
  if (shape && typeof shape === "object") {
    return Object.fromEntries(
      Object.entries(shape).map(([key, value]) => [key, blank(value)]),
    );
  }
  return shape;
}

// Every item of a saved list is shaped like the first default item of that
// list; a field the item lacks renders empty instead of breaking the page.
function merge(shape: unknown, saved: unknown, inList = false): unknown {
  const fallback = inList ? blank(shape) : shape;
  if (typeof shape === "string") {
    return typeof saved === "string" ? saved : fallback;
  }
  if (Array.isArray(shape)) {
    if (!Array.isArray(saved) || shape.length === 0) return fallback;
    return saved.map((item) => merge(shape[0], item, true));
  }
  if (shape && typeof shape === "object") {
    const savedObject =
      saved && typeof saved === "object" && !Array.isArray(saved)
        ? (saved as Record<string, unknown>)
        : {};
    return Object.fromEntries(
      Object.entries(shape).map(([key, value]) => [
        key,
        merge(value, savedObject[key], inList),
      ]),
    );
  }
  return fallback;
}

export const content = merge(defaults, published) as typeof defaults;
