import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_BLOG_DATA,
  slugifyBlogTitle,
  type BlogPageData,
  type BlogPostCmsItem,
} from "./blog-types";
import { getSiteSetting, setSiteSetting } from "./db";

const BLOG_CMS_PATH = path.join(process.cwd(), "content", "blog-cms.json");
const SETTING_KEY = "blog";

function normalizeBlog(
  partial: Partial<BlogPageData> | null | undefined
): BlogPageData {
  if (!partial) return DEFAULT_BLOG_DATA;

  const usedSlugs = new Set<string>();
  const posts: BlogPostCmsItem[] = Array.isArray(partial.posts)
    ? partial.posts
        .filter((p) => p && typeof p.title === "string" && p.title.trim().length > 0)
        .map((p, idx) => {
          const baseSlug = slugifyBlogTitle(p.slug || p.title);
          let slug = baseSlug;
          let counter = 2;
          while (usedSlugs.has(slug)) {
            slug = `${baseSlug}-${counter++}`;
          }
          usedSlugs.add(slug);

          const paragraphs = Array.isArray(p.paragraphs)
            ? p.paragraphs.map((s) => String(s).trim()).filter(Boolean)
            : [];

          return {
            id: p.id || `post-${idx + 1}`,
            slug,
            title: p.title.trim(),
            date: (p.date || new Date().toISOString().slice(0, 10)).trim(),
            category: (p.category || "FOOD").trim().toUpperCase(),
            featuredImage:
              (p.featuredImage || "").trim() ||
              "/images/blog/post-366-featured.jpg",
            excerpt: (p.excerpt || paragraphs[0] || "").trim(),
            paragraphs,
            published: p.published !== false,
          };
        })
    : DEFAULT_BLOG_DATA.posts;

  return {
    eyebrow: partial.eyebrow || DEFAULT_BLOG_DATA.eyebrow,
    heading: partial.heading || DEFAULT_BLOG_DATA.heading,
    subheading: partial.subheading || DEFAULT_BLOG_DATA.subheading,
    posts,
  };
}

function readLocalBlogJson(): Partial<BlogPageData> | null {
  try {
    if (!fs.existsSync(BLOG_CMS_PATH)) return null;
    const raw = fs.readFileSync(BLOG_CMS_PATH, "utf8");
    return JSON.parse(raw) as Partial<BlogPageData>;
  } catch {
    return null;
  }
}

function writeLocalBlogJson(data: BlogPageData): boolean {
  try {
    const dir = path.dirname(BLOG_CMS_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(BLOG_CMS_PATH, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("[BlogStore] Failed writing local JSON:", err);
    return false;
  }
}

export async function getBlogData(): Promise<BlogPageData> {
  const fromDb = await getSiteSetting<Partial<BlogPageData>>(SETTING_KEY);
  if (fromDb) {
    return normalizeBlog(fromDb);
  }

  const fromJson = readLocalBlogJson();
  if (fromJson) {
    return normalizeBlog(fromJson);
  }

  return DEFAULT_BLOG_DATA;
}

export async function saveBlogData(
  incoming: Partial<BlogPageData>
): Promise<{
  data: BlogPageData;
  dbSaved: boolean;
  fileSaved: boolean;
  dbError?: string;
}> {
  const normalized = normalizeBlog(incoming);
  const fileSaved = writeLocalBlogJson(normalized);
  const dbResult = await setSiteSetting<BlogPageData>(SETTING_KEY, normalized);

  return {
    data: normalized,
    dbSaved: dbResult.saved,
    fileSaved,
    dbError: dbResult.error,
  };
}

export async function resetBlogData(): Promise<{
  data: BlogPageData;
  dbSaved: boolean;
  fileSaved: boolean;
}> {
  return saveBlogData(DEFAULT_BLOG_DATA);
}
