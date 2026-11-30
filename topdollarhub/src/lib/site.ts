import { content } from "@/content";

// Values that are not editable content. Everything a visitor reads lives in
// src/content/defaults.json and is edited from the Oxyclick dashboard.
export const site = {
  url: "https://topdollarhub.com",
  // Google Analytics property carried over from the previous site.
  gaId: "G-ZRT672L260",
};

// Open Graph fields every page shares. A page that sets its own `openGraph`
// replaces the layout's one instead of adding to it, so each page spreads this in.
export const sharedOpenGraph = {
  type: "website" as const,
  images: [content.site.shareImage],
};

// "Follow us" icons in the phone menu, in display order. The links come from
// content; an icon whose link is left empty is not shown.
export type SocialName = keyof typeof content.site.social;
export const socialIcons: { name: SocialName; label: string }[] = [
  { name: "email", label: "Email" },
  { name: "instagram", label: "Instagram" },
  { name: "linkedin", label: "LinkedIn" },
  { name: "whatsapp", label: "WhatsApp" },
];
