"use client";

import { useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown } from "lucide-react";
import type {
  SocialIconShape,
  SocialIconSize,
  SocialIconStyle,
  SocialLinkItem,
  SocialMediaData,
  SocialPlatform,
} from "@/lib/social-types";
import SocialIconsBar from "../layout/SocialIconsBar";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls =
  "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

const PLATFORM_OPTIONS: { value: SocialPlatform; label: string }[] = [
  { value: "instagram", label: "Instagram" },
  { value: "facebook", label: "Facebook" },
  { value: "youtube", label: "YouTube" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "twitter", label: "X (Twitter)" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "tiktok", label: "TikTok" },
  { value: "pinterest", label: "Pinterest" },
  { value: "website", label: "Website / Other" },
];

const SHAPE_OPTIONS: { value: SocialIconShape; label: string }[] = [
  { value: "circle", label: "Circle (Round)" },
  { value: "rounded", label: "Rounded Square" },
  { value: "square", label: "Sharp Square" },
];

const STYLE_OPTIONS: { value: SocialIconStyle; label: string }[] = [
  { value: "gold-outline", label: "Luxury Gold Outline" },
  { value: "gold-solid", label: "Solid Metallic Gold" },
  { value: "glass-dark", label: "Frosted Glass Dark" },
  { value: "minimal-outline", label: "Minimal White Outline" },
  { value: "brand-color", label: "Official Brand Colors" },
];

const SIZE_OPTIONS: { value: SocialIconSize; label: string }[] = [
  { value: "sm", label: "Small" },
  { value: "md", label: "Medium" },
  { value: "lg", label: "Large" },
];

export function SocialMediaEditor({
  data,
  onChange,
  viewMode = "all",
  onAdded,
}: {
  data: SocialMediaData;
  onChange: (next: SocialMediaData) => void;
  viewMode?: "add" | "list" | "all";
  onAdded?: () => void;
}) {
  const [newPlatform, setNewPlatform] = useState<SocialPlatform>("instagram");
  const [newUrl, setNewUrl] = useState("");

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl.trim()) return;
    const label =
      PLATFORM_OPTIONS.find((p) => p.value === newPlatform)?.label ||
      newPlatform;

    const item: SocialLinkItem = {
      id: `soc-${newPlatform}-${Date.now()}`,
      platform: newPlatform,
      label,
      url: newUrl.trim(),
      enabled: true,
    };

    onChange({
      ...data,
      links: [...data.links, item],
    });
    setNewUrl("");
    if (onAdded) onAdded();
  };

  const updateLink = (id: string, patch: Partial<SocialLinkItem>) => {
    onChange({
      ...data,
      links: data.links.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    });
  };

  const deleteLink = (id: string) => {
    onChange({
      ...data,
      links: data.links.filter((l) => l.id !== id),
    });
  };

  const moveLink = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= data.links.length) return;
    const next = [...data.links];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    onChange({ ...data, links: next });
  };

  return (
    <div className="space-y-6">
      {/* Live Icon Style Preview & Style Controls */}
      {viewMode !== "add" && (
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/25 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-white uppercase tracking-wider">
              Social Icon Style &amp; Live Preview
            </h3>
            <p className="text-xs text-white/60 mt-0.5">
              Applies to both the Full-Screen Menu and Website Footer.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#0B0B0A] border border-white/10 social-preview-dark">
            <SocialIconsBar previewData={data} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-white/10">
          {/* Shape Selector */}
          <div>
            <label className={labelCls}>Icon Shape</label>
            <div className="flex flex-wrap gap-2">
              {SHAPE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChange({ ...data, shape: opt.value })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    data.shape === opt.value
                      ? "bg-gold text-[#0B0B0A] font-semibold"
                      : "bg-white/5 text-white/75 hover:bg-white/10"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Style Selector */}
          <div>
            <label className={labelCls}>Color / Visual Theme</label>
            <select
              className={inputCls}
              value={data.style}
              onChange={(e) =>
                onChange({ ...data, style: e.target.value as SocialIconStyle })
              }
            >
              {STYLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-[#141413]">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Size Selector */}
          <div>
            <label className={labelCls}>Icon Size</label>
            <div className="flex flex-wrap gap-2">
              {SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChange({ ...data, size: opt.value })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    data.size === opt.value
                      ? "bg-gold text-[#0B0B0A] font-semibold"
                      : "bg-white/5 text-white/75 hover:bg-white/10"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Add New Social Media Link */}
      {viewMode !== "list" && (
      <form
        onSubmit={handleAddLink}
        className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4"
      >
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Add New Social Media Link
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-4">
            <label className={labelCls}>Platform</label>
            <select
              className={inputCls}
              value={newPlatform}
              onChange={(e) => setNewPlatform(e.target.value as SocialPlatform)}
            >
              {PLATFORM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-[#141413]">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-6">
            <label className={labelCls}>Profile URL</label>
            <input
              type="url"
              required
              className={inputCls}
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="https://instagram.com/chefanandkumar"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </form>
      )}

      {/* Manage Existing Social Links */}
      {viewMode !== "add" && (
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Active Social Media Links ({data.links.length})
        </h3>

        <div className="space-y-3">
          {data.links.map((item, idx) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-black/40 border border-white/10 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
            >
              <div className="sm:col-span-3">
                <label className={labelCls}>Platform</label>
                <select
                  className={inputCls}
                  value={item.platform}
                  onChange={(e) => {
                    const platform = e.target.value as SocialPlatform;
                    const label =
                      PLATFORM_OPTIONS.find((p) => p.value === platform)?.label ||
                      platform;
                    updateLink(item.id, { platform, label });
                  }}
                >
                  {PLATFORM_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value} className="bg-[#141413]">
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-5">
                <label className={labelCls}>Link URL</label>
                <input
                  className={inputCls}
                  value={item.url}
                  onChange={(e) => updateLink(item.id, { url: e.target.value })}
                />
              </div>

              <div className="sm:col-span-4 flex flex-wrap items-center justify-end gap-2 pt-4 sm:pt-5">
                <label className="inline-flex items-center gap-1.5 text-xs text-white/80 cursor-pointer mr-1">
                  <input
                    type="checkbox"
                    checked={item.enabled}
                    onChange={(e) =>
                      updateLink(item.id, { enabled: e.target.checked })
                    }
                    className="accent-[#C8A76B]"
                  />
                  <span>{item.enabled ? "Show" : "Hide"}</span>
                </label>

                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveLink(idx, -1)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 cursor-pointer disabled:opacity-30"
                  aria-label="Move up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === data.links.length - 1}
                  onClick={() => moveLink(idx, 1)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 cursor-pointer disabled:opacity-30"
                  aria-label="Move down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteLink(item.id)}
                  className="p-2 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-300 cursor-pointer"
                  aria-label="Delete link"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      )}
    </div>
  );
}
