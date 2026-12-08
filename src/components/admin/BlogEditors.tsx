"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Trash2,
  ExternalLink,
  ArrowUp,
  ArrowDown,
  Pencil,
  ArrowLeft,
  Calendar,
  Tag,
} from "lucide-react";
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

export function BlogAddPostEditor({
  data,
  onChange,
  onAdded,
}: {
  data: BlogPageData;
  onChange: (next: BlogPageData) => void;
  onAdded?: () => void;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("FOOD");
  const [date, setDate] = useState(today);
  const [featuredImage, setFeaturedImage] = useState("/images/blog/post-366-featured.jpg");
  const [excerpt, setExcerpt] = useState("");
  const [body, setBody] = useState("");
  const [published, setPublished] = useState(true);
  const [addedMsg, setAddedMsg] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const paragraphs = body
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);

    const newPost: BlogPostCmsItem = {
      id: `post-${Date.now()}`,
      slug: slugifyBlogTitle(slug.trim() || title.trim()),
      title: title.trim(),
      date: date || today,
      category: (category || "FOOD").trim().toUpperCase(),
      featuredImage: featuredImage.trim() || "/images/blog/post-366-featured.jpg",
      excerpt: excerpt.trim() || paragraphs[0] || "",
      paragraphs: paragraphs.length > 0 ? paragraphs : [excerpt.trim() || title.trim()],
      published,
    };

    onChange({
      ...data,
      posts: [newPost, ...data.posts],
    });
    setAddedMsg(`"${newPost.title}" added! Click "Publish Blog" in the top bar to save live.`);
    setTitle("");
    setSlug("");
    setExcerpt("");
    setBody("");
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={handleCreate} className="space-y-5">
      {addedMsg && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-xs text-emerald-200">
          {addedMsg}
        </div>
      )}

      <ImageField
        label="Featured Blog Image"
        value={featuredImage}
        aspectClass="aspect-video"
        onChange={setFeaturedImage}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Article Title *</label>
          <input
            required
            className={inputCls}
            value={title}
            placeholder="e.g. Modern Coastal Gastronomy"
            onChange={(e) => {
              setTitle(e.target.value);
              if (!slug) setSlug(slugifyBlogTitle(e.target.value));
            }}
          />
        </div>
        <div>
          <label className={labelCls}>URL Slug (/blog/...)</label>
          <input
            className={inputCls}
            value={slug}
            placeholder="modern-coastal-gastronomy"
            onChange={(e) => setSlug(slugifyBlogTitle(e.target.value))}
          />
        </div>
        <div>
          <label className={labelCls}>Category</label>
          <input
            className={inputCls}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Publish Date (YYYY-MM-DD)</label>
          <input
            type="date"
            className={inputCls}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Short Excerpt / Card Summary</label>
        <textarea
          rows={2}
          className={inputCls}
          value={excerpt}
          placeholder="Brief summary shown on the blog card..."
          onChange={(e) => setExcerpt(e.target.value)}
        />
      </div>

      <div>
        <label className={labelCls}>Full Article Body (Separate paragraphs with a blank line)</label>
        <textarea
          rows={7}
          className={inputCls}
          value={body}
          placeholder="Write your article paragraphs here..."
          onChange={(e) => setBody(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
        <label className="inline-flex items-center gap-2 text-xs text-white/80 cursor-pointer">
          <input
            type="checkbox"
            checked={published}
            onChange={(e) => setPublished(e.target.checked)}
            className="w-4 h-4 accent-[#C8A76B] cursor-pointer"
          />
          <span>Publish immediately (visible on website)</span>
        </label>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Blog Post</span>
        </button>
      </div>
    </form>
  );
}

export function BlogPostsEditor({
  data,
  onChange,
}: {
  data: BlogPageData;
  onChange: (next: BlogPageData) => void;
}) {
  const [editingPostId, setEditingPostId] = useState<string | null>(null);

  const editingPost = editingPostId
    ? data.posts.find((p) => p.id === editingPostId) || null
    : null;

  const handleAddPost = () => {
    const today = new Date().toISOString().slice(0, 10);
    const id = `post-${Date.now()}`;
    const newPost: BlogPostCmsItem = {
      id,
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
    setEditingPostId(id);
  };

  const updatePost = (id: string, patch: Partial<BlogPostCmsItem>) => {
    onChange({
      ...data,
      posts: data.posts.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
  };

  const deletePost = (id: string, title: string) => {
    if (!window.confirm(`Delete blog post "${title}"?`)) return;
    if (editingPostId === id) setEditingPostId(null);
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

  // VIEW 2: Focused Single-Blog Editor (Opened When User Clicks "Edit" or "Add New Blog Post")
  if (editingPost) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <button
            type="button"
            onClick={() => setEditingPostId(null)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold uppercase tracking-wider text-gold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Blogs</span>
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 text-xs text-white/85 cursor-pointer">
              <input
                type="checkbox"
                checked={editingPost.published}
                onChange={(e) =>
                  updatePost(editingPost.id, { published: e.target.checked })
                }
                className="accent-[#C8A76B]"
              />
              <span>{editingPost.published ? "Published" : "Draft"}</span>
            </label>

            <Link
              href={`/blog/${editingPost.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gold"
            >
              <span>View Post</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => deletePost(editingPost.id, editingPost.title)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-xs text-red-300 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-5">
          <h3 className="text-base font-semibold text-white uppercase tracking-wider">
            Editing: {editingPost.title}
          </h3>

          <ImageField
            label="Featured Blog Image"
            value={editingPost.featuredImage}
            aspectClass="aspect-[16/10]"
            onChange={(featuredImage) =>
              updatePost(editingPost.id, { featuredImage })
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Article Title</label>
              <input
                className={inputCls}
                value={editingPost.title}
                onChange={(e) => {
                  const title = e.target.value;
                  updatePost(editingPost.id, {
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
                value={editingPost.slug}
                onChange={(e) =>
                  updatePost(editingPost.id, {
                    slug: slugifyBlogTitle(e.target.value),
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Category</label>
              <input
                className={inputCls}
                value={editingPost.category}
                placeholder="e.g. FOOD, CULINARY & TRAVEL, AFFECTION"
                onChange={(e) =>
                  updatePost(editingPost.id, { category: e.target.value })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Publish Date (YYYY-MM-DD)</label>
              <input
                type="date"
                className={inputCls}
                value={editingPost.date}
                onChange={(e) =>
                  updatePost(editingPost.id, { date: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Short Excerpt / Card Summary</label>
            <textarea
              rows={2}
              className={inputCls}
              value={editingPost.excerpt}
              onChange={(e) =>
                updatePost(editingPost.id, { excerpt: e.target.value })
              }
            />
          </div>

          <div>
            <label className={labelCls}>
              Full Article Body (Separate paragraphs with a blank line)
            </label>
            <textarea
              rows={9}
              className={inputCls}
              value={editingPost.paragraphs.join("\n\n")}
              onChange={(e) => {
                const paragraphs = e.target.value
                  .split(/\n\s*\n/)
                  .map((s) => s.trim())
                  .filter(Boolean);
                updatePost(editingPost.id, { paragraphs });
              }}
            />
          </div>

          <div className="pt-2 flex items-center justify-between text-xs text-white/55">
            <span>
              Remember to click <strong className="text-gold">SAVE BLOG</strong> at the top-right to publish your edits live.
            </span>
            <button
              type="button"
              onClick={() => setEditingPostId(null)}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white font-medium cursor-pointer"
            >
              Done Editing
            </button>
          </div>
        </div>
      </div>
    );
  }

  // VIEW 1: Clean Blog Cards Overview First — Click "Edit" on Any Blog to Open Editor
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-white uppercase tracking-wider">
            All Blog Posts ({data.posts.length})
          </h3>
          <p className="text-xs text-white/60 mt-0.5">
            Select any blog below and click &ldquo;Edit&rdquo; to open its full editor, or add a new blog post.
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

      {data.posts.length === 0 ? (
        <div className="p-10 rounded-2xl bg-white/[0.03] border border-dashed border-white/15 text-center text-sm text-white/60">
          No blog posts yet. Click &ldquo;Add New Blog Post&rdquo; to create your first article.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {data.posts.map((post, idx) => (
            <div
              key={post.id}
              className="rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-gold/40 transition-all flex flex-col"
            >
              <div className="relative w-full h-48 bg-black overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.featuredImage}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/75 border border-gold/40 text-[10px] font-semibold uppercase tracking-wider text-gold">
                    <Tag className="w-3 h-3" />
                    {post.category}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                      post.published
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/35"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/35"
                    }`}
                  >
                    {post.published ? "Published" : "Draft"}
                  </span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] text-white/55 uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5 text-gold" />
                    <span>{post.date}</span>
                  </div>
                  <h4 className="text-base font-semibold text-white uppercase tracking-wide line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="text-xs text-white/65 line-clamp-2 leading-relaxed">
                    {post.excerpt || post.paragraphs[0]}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingPostId(post.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => movePost(idx, -1)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 cursor-pointer disabled:opacity-30"
                      aria-label="Move up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.posts.length - 1}
                      onClick={() => movePost(idx, 1)}
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 cursor-pointer disabled:opacity-30"
                      aria-label="Move down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gold"
                      aria-label="View live post"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => deletePost(post.id, post.title)}
                      className="p-2 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-300 cursor-pointer"
                      aria-label="Delete post"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
