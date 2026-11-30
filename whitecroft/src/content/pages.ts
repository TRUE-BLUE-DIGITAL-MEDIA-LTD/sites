import { content } from "@/content";

// The practice-area pages that share one layout: a photo banner, a heading
// and a block of text. Blank lines in `body` are kept as written.
export type ServicePage = (typeof content.practiceAreas.pages)[number];

export const servicePages: ServicePage[] = content.practiceAreas.pages;
