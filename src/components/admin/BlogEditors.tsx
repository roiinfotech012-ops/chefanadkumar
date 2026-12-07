"use client";

import Link from "next/link";
import { Plus, Trash2, ExternalLink, ArrowUp, ArrowDown } from "lucide-react";
import {
  slugifyBlogTitle,
  type BlogPageData,
  type BlogPostCmsItem,
} from "@/lib/blog-types";
import ImageField from "./ImageField";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls =
  "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

export function BlogHeaderEditor({
  data,
  onChange,
}: {
  data: BlogPageData;
  onChange: (next: BlogPageData) => void;
}) {
  return (
    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
      <h3 className="text-base font-semibold text-white uppercase tracking-wider">
        Blog Page Header
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Eyebrow</label>
          <input
            className={inputCls}
            value={data.eyebrow}
            onChange={(e) => onChange({ ...data, eyebrow: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>Main Heading</label>
          <input
            className={inputCls}
            value={data.heading}
            onChange={(e) => onChange({ ...data, heading: e.target.value })}
          />
        </div>
      </div>
      <div>
        <label className={labelCls}>Subheading</label>
        <textarea
          rows={2}
          className={inputCls}
          value={data.subheading}
          onChange={(e) => onChange({ ...data, subheading: e.target.value })}
        />
      </div>
    </div>
  );
}

export function BlogPostsEditor({
  data,
  onChange,
}: {
  data: BlogPageData;
  onChange: (next: BlogPageData) => void;
}) {
  const handleAddPost = () => {
    const today = new Date().toISOString().slice(0, 10);
    const newPost: BlogPostCmsItem = {
      id: `post-${Date.now()}`,
      slug: `new-culinary-story-${Date.now().toString().slice(-4)}`,
      title: "New Culinary Story",
      date: today,
      category: "FOOD",
      featuredImage: "/images/blog/post-366-featured.jpg",
      excerpt: "A brief summary of this culinary story...",
      paragraphs: [
        "Write the opening paragraph of your article here.",
        "Add additional paragraphs separated by blank lines.",
      ],
      published: true,
    };

    onChange({
      ...data,
      posts: [newPost, ...data.posts],
    });
  };

  const updatePost = (id: string, patch: Partial<BlogPostCmsItem>) => {
    onChange({
      ...data,
      posts: data.posts.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const deletePost = (id: string, title: string) => {
    if (!window.confirm(`Delete blog post "${title}"?`)) return;
    onChange({
      ...data,
      posts: data.posts.filter((p) => p.id !== id),
    });
  };

  const movePost = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= data.posts.length) return;
    const next = [...data.posts];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    onChange({ ...data, posts: next });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-white uppercase tracking-wider">
            Blog Posts ({data.posts.length})
          </h3>
          <p className="text-xs text-white/60 mt-0.5">
            Add, edit, reorder, upload featured photos, or delete articles displayed on /blog and /blog/[slug].
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddPost}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Blog Post</span>
        </button>
      </div>

      <div className="space-y-6">
        {data.posts.map((post, idx) => (
          <div
            key={post.id}
            className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm font-semibold text-white uppercase">
                  Post #{idx + 1}: {post.title}
                </span>
                <label className="inline-flex items-center gap-1.5 text-xs text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={post.published}
                    onChange={(e) =>
                      updatePost(post.id, { published: e.target.checked })
                    }
                    className="accent-[#C8A76B]"
                  />
                  <span>{post.published ? "Published" : "Draft"}</span>
                </label>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => movePost(idx, -1)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 cursor-pointer disabled:opacity-30"
                  aria-label="Move up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === data.posts.length - 1}
                  onClick={() => movePost(idx, 1)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 cursor-pointer disabled:opacity-30"
                  aria-label="Move down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gold"
                >
                  <span>View Post</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => deletePost(post.id, post.title)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-xs text-red-300 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>

            <ImageField
              label="Featured Blog Image"
              value={post.featuredImage}
              aspectClass="aspect-[16/10]"
              onChange={(featuredImage) =>
                updatePost(post.id, { featuredImage })
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Article Title</label>
                <input
                  className={inputCls}
                  value={post.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    updatePost(post.id, {
                      title,
                      slug: slugifyBlogTitle(title),
                    });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>URL Slug (/blog/...)</label>
                <input
                  className={inputCls}
                  value={post.slug}
                  onChange={(e) =>
                    updatePost(post.id, {
                      slug: slugifyBlogTitle(e.target.value),
                    })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Category</label>
                <input
                  className={inputCls}
                  value={post.category}
                  placeholder="e.g. FOOD, CULINARY & TRAVEL, AFFECTION"
                  onChange={(e) =>
                    updatePost(post.id, { category: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Publish Date (YYYY-MM-DD)</label>
                <input
                  type="date"
                  className={inputCls}
                  value={post.date}
                  onChange={(e) =>
                    updatePost(post.id, { date: e.target.value })
                  }
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Short Excerpt / Card Summary</label>
              <textarea
                rows={2}
                className={inputCls}
                value={post.excerpt}
                onChange={(e) =>
                  updatePost(post.id, { excerpt: e.target.value })
                }
              />
            </div>

            <div>
              <label className={labelCls}>
                Full Article Body (Separate paragraphs with a blank line)
              </label>
              <textarea
                rows={8}
                className={inputCls}
                value={post.paragraphs.join("\n\n")}
                onChange={(e) => {
                  const paragraphs = e.target.value
                    .split(/\n\s*\n/)
                    .map((s) => s.trim())
                    .filter(Boolean);
                  updatePost(post.id, { paragraphs });
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
