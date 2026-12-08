"use client";

import { useState } from "react";
import { Plus, Trash2, Tag, Pencil, Check, X } from "lucide-react";
import type {
  PortfolioImageItem,
  PortfolioPageData,
} from "@/lib/portfolio-types";
import ImageField from "./ImageField";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls =
  "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

export function PortfolioHeaderEditor({
  data,
  onChange,
}: {
  data: PortfolioPageData;
  onChange: (next: PortfolioPageData) => void;
}) {
  return (
    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
      <h3 className="text-base font-semibold text-white uppercase tracking-wider">
        Portfolio Page Header
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className={labelCls}>Eyebrow</label>
          <input
            className={inputCls}
            value={data.eyebrow}
            onChange={(e) => onChange({ ...data, eyebrow: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>Title (White)</label>
          <input
            className={inputCls}
            value={data.titleFirst}
            onChange={(e) => onChange({ ...data, titleFirst: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>Title (Gold Italic)</label>
          <input
            className={inputCls}
            value={data.titleHighlight}
            onChange={(e) =>
              onChange({ ...data, titleHighlight: e.target.value })
            }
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

export function PortfolioCategoriesEditor({
  data,
  onChange,
}: {
  data: PortfolioPageData;
  onChange: (next: PortfolioPageData) => void;
}) {
  const [newCategory, setNewCategory] = useState("");
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [editingValue, setEditingValue] = useState("");

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newCategory.trim();
    if (!cleaned || cleaned.toLowerCase() === "all") return;
    if (
      data.categories.some((c) => c.toLowerCase() === cleaned.toLowerCase())
    ) {
      setNewCategory("");
      return;
    }
    onChange({
      ...data,
      categories: [...data.categories, cleaned],
    });
    setNewCategory("");
  };

  const handleStartRename = (idx: number) => {
    setEditingIdx(idx);
    setEditingValue(data.categories[idx]);
  };

  const handleSaveRename = (idx: number) => {
    const oldName = data.categories[idx];
    const nextName = editingValue.trim();
    if (!nextName || nextName.toLowerCase() === "all") {
      setEditingIdx(null);
      return;
    }

    const categories = [...data.categories];
    categories[idx] = nextName;

    // Automatically update all items that belonged to the renamed category
    const items = data.items.map((item) =>
      item.category.toLowerCase() === oldName.toLowerCase()
        ? { ...item, category: nextName }
        : item
    );

    onChange({ ...data, categories, items });
    setEditingIdx(null);
  };

  const handleDeleteCategory = (idx: number) => {
    const catName = data.categories[idx];
    const count = data.items.filter(
      (i) => i.category.toLowerCase() === catName.toLowerCase()
    ).length;

    const ok = window.confirm(
      count > 0
        ? `Delete category "${catName}"? Its ${count} image(s) will also be removed from this category.`
        : `Delete category "${catName}"?`
    );
    if (!ok) return;

    const categories = data.categories.filter((_, i) => i !== idx);
    const items = data.items.filter(
      (i) => i.category.toLowerCase() !== catName.toLowerCase()
    );
    onChange({ ...data, categories, items });
  };

  return (
    <div className="space-y-6">
      {/* Add New Category Form */}
      <form
        onSubmit={handleAddCategory}
        className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
      >
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Add New Portfolio Category
        </h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="e.g. Desserts, Brunch, Events, Patisserie..."
            className={inputCls}
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>
      </form>

      {/* Existing Categories List */}
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white uppercase tracking-wider">
            Active Categories ({data.categories.length})
          </h3>
          <span className="text-xs text-white/50">
            &ldquo;All&rdquo; is always included automatically
          </span>
        </div>

        <div className="space-y-2.5">
          {data.categories.map((cat, idx) => {
            const itemCount = data.items.filter(
              (i) => i.category.toLowerCase() === cat.toLowerCase()
            ).length;
            const isEditing = editingIdx === idx;

            return (
              <div
                key={`${cat}-${idx}`}
                className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-black/40 border border-white/10"
              >
                <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                  <Tag className="w-4 h-4 text-gold shrink-0" />
                  {isEditing ? (
                    <input
                      className={inputCls}
                      value={editingValue}
                      onChange={(e) => setEditingValue(e.target.value)}
                      autoFocus
                    />
                  ) : (
                    <div>
                      <span className="text-sm font-medium text-white">
                        {cat}
                      </span>
                      <span className="ml-2.5 px-2 py-0.5 rounded-full text-[11px] bg-gold/15 text-gold">
                        {itemCount} images
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {isEditing ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleSaveRename(idx)}
                        className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 cursor-pointer"
                        aria-label="Save category rename"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingIdx(null)}
                        className="p-2 rounded-lg bg-white/10 text-white/70 hover:bg-white/20 cursor-pointer"
                        aria-label="Cancel rename"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStartRename(idx)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-white/80 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Rename</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(idx)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-xs text-red-300 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function PortfolioImagesEditor({
  data,
  onChange,
  viewMode = "all",
  onAdded,
}: {
  data: PortfolioPageData;
  onChange: (next: PortfolioPageData) => void;
  viewMode?: "add" | "list" | "all";
  onAdded?: () => void;
}) {
  const [filterCat, setFilterCat] = useState<string>("All");
  const [newSrc, setNewSrc] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState(
    data.categories[0] || "Signature dishes"
  );

  const handleAddImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSrc.trim()) return;
    const item: PortfolioImageItem = {
      id: `item-${Date.now()}`,
      src: newSrc.trim(),
      title: newTitle.trim() || `${newCategory} Creation`,
      category: newCategory || data.categories[0] || "Food",
    };
    onChange({
      ...data,
      items: [item, ...data.items],
    });
    setNewSrc("");
    setNewTitle("");
    if (onAdded) onAdded();
  };

  const filteredItems =
    filterCat === "All"
      ? data.items
      : data.items.filter(
          (i) => i.category.toLowerCase() === filterCat.toLowerCase()
        );

  const updateItem = (id: string, patch: Partial<PortfolioImageItem>) => {
    onChange({
      ...data,
      items: data.items.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const deleteItem = (id: string) => {
    onChange({
      ...data,
      items: data.items.filter((item) => item.id !== id),
    });
  };

  return (
    <div className="space-y-6">
      {/* Add New Portfolio Image */}
      {viewMode !== "list" && (
      <form
        onSubmit={handleAddImage}
        className="p-5 rounded-2xl bg-white/[0.03] border border-gold/25 space-y-4"
      >
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Add New Portfolio Image
        </h3>

        <ImageField
          label="Upload or Paste Image URL"
          value={newSrc}
          aspectClass="aspect-square"
          onChange={setNewSrc}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Category</label>
            <select
              className={inputCls}
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            >
              {data.categories.map((cat) => (
                <option key={cat} value={cat} className="bg-[#141413]">
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Image Alt / Reference Title</label>
            <input
              className={inputCls}
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Smoked Salmon Creation"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!newSrc.trim()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-40"
        >
          <Plus className="w-4 h-4" />
          <span>Add Image to Portfolio</span>
        </button>
      </form>
      )}

      {viewMode !== "add" && (
      <>
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {["All", ...data.categories].map((cat) => {
          const isActive = filterCat.toLowerCase() === cat.toLowerCase();
          const count =
            cat === "All"
              ? data.items.length
              : data.items.filter(
                  (i) => i.category.toLowerCase() === cat.toLowerCase()
                ).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? "bg-gold text-[#0B0B0A] font-semibold"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Existing Portfolio Images Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-gold uppercase truncate">
                {item.category}
              </span>
              <button
                type="button"
                onClick={() => deleteItem(item.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-xs text-red-300 cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>

            <ImageField
              label="Photo"
              value={item.src}
              aspectClass="aspect-[4/3]"
              onChange={(src) => updateItem(item.id, { src })}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Category</label>
                <select
                  className={inputCls}
                  value={item.category}
                  onChange={(e) =>
                    updateItem(item.id, { category: e.target.value })
                  }
                >
                  {data.categories.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#141413]">
                      {cat}
                    </option>
                  ))}
                  {!data.categories.some(
                    (c) => c.toLowerCase() === item.category.toLowerCase()
                  ) && (
                    <option value={item.category} className="bg-[#141413]">
                      {item.category}
                    </option>
                  )}
                </select>
              </div>
              <div>
                <label className={labelCls}>Title / Alt Text</label>
                <input
                  className={inputCls}
                  value={item.title}
                  onChange={(e) =>
                    updateItem(item.id, { title: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      </>
      )}
    </div>
  );
}
