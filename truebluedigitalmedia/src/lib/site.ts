// Everything an editor can change lives in src/content/defaults.json. This
// file holds the values that stay in code.
export const siteUrl = "https://www.truebluedigitalmedia.com";

// CSS background-position of each photo's crop, keyed by image path. An image
// that is not listed (one uploaded from the dashboard) is centred.
const imagePositions: Record<string, string> = {
  "/images/service-global.jpg": "0 50%",
  "/images/team-will.jpg": "50% 0",
};

export function imagePosition(image: string) {
  return imagePositions[image] ?? "50% 50%";
}
