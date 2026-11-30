import type { Metadata } from "next";
import { content } from "@/content";

// Builds a page's title, description, canonical link and social-sharing tags.
// Pages that pass no title or description (or an empty one) get the site-wide
// ones.
export function pageMetadata(path: string, pageTitle?: string, pageDescription?: string): Metadata {
  const title = pageTitle || content.site.seoTitle;
  const description = pageDescription || content.site.seoDescription;
  const images = [content.site.logoDark];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title, description, images },
    twitter: { card: "summary", title, description, images },
  };
}
