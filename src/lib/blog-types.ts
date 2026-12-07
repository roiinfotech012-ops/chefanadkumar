import { blogData } from "./content";

export interface BlogPostCmsItem {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  featuredImage: string;
  excerpt: string;
  paragraphs: string[];
  published: boolean;
}

export interface BlogPageData {
  eyebrow: string;
  heading: string;
  subheading: string;
  posts: BlogPostCmsItem[];
}

export function slugifyBlogTitle(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || `post-${Date.now()}`
  );
}

export const DEFAULT_BLOG_DATA: BlogPageData = {
  eyebrow: "CULINARY & TRAVEL CHRONICLES",
  heading: "PERSONAL BLOG",
  subheading:
    "Reflections on global gastronomy, luxury hospitality journeys, cultural traditions, and signature dining experiences by Executive Chef Anand Kumar.",
  posts: blogData.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    date: p.date,
    category: p.category,
    featuredImage: p.featuredImage,
    excerpt: p.excerpt,
    paragraphs: p.paragraphs,
    published: true,
  })),
};
