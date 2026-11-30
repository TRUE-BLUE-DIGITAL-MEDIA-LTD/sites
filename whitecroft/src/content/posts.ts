import { content } from "@/content";

// News posts, newest first. `excerpt` is the text shown in the post lists;
// `body` is the article, one entry per paragraph.
export type Post = (typeof content.news.posts)[number];

export const posts: Post[] = content.news.posts;
