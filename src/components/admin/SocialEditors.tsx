"use client";

import { useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown, ArrowLeft } from "lucide-react";
import type {
  SocialIconShape,
  SocialIconSize,
  SocialIconStyle,
  SocialLinkItem,
  SocialMediaData,
  SocialPlatform,
} from "@/lib/social-types";
import SocialIconsBar from "../layout/SocialIconsBar";
import AdminDataTable from "./AdminDataTable";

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
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newPlatform, setNewPlatform] = useState<SocialPlatform>("instagram");
  const [newUrl, setNewUrl] = useState("");
  const editingItem = editingId
    ? data.links.find((l) => l.id === editingId) || null
    : null;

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
        editingItem ? (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setEditingId(null)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-gold" />
              <span>Back to Social Links</span>
            </button>
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-4">
                <label className={labelCls}>Platform</label>
                <select
                  className={inputCls}
                  value={editingItem.platform}
                  onChange={(e) => {
                    const platform = e.target.value as SocialPlatform;
                    const label =
                      PLATFORM_OPTIONS.find((p) => p.value === platform)?.label ||
                      platform;
                    updateLink(editingItem.id, { platform, label });
                  }}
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
                  className={inputCls}
                  value={editingItem.url}
                  onChange={(e) => updateLink(editingItem.id, { url: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2 pb-2">
                <label className="inline-flex items-center gap-2 text-xs text-white/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingItem.enabled}
                    onChange={(e) =>
                      updateLink(editingItem.id, { enabled: e.target.checked })
                    }
                    className="accent-[#C8A76B]"
                  />
                  <span>{editingItem.enabled ? "Visible" : "Hidden"}</span>
                </label>
              </div>
            </div>
          </div>
        ) : (
          <AdminDataTable
            rows={data.links.map((item) => ({
              id: item.id,
              title: item.label,
              subtitle: item.url,
              meta: item.platform.toUpperCase(),
              statusLabel: item.enabled ? "Visible" : "Hidden",
              statusTone: item.enabled ? "green" : "muted",
              filterValue: item.enabled ? "Visible" : "Hidden",
              viewHref: item.url,
            }))}
            titleHeader="PLATFORM & LINK"
            metaHeader="NETWORK"
            searchPlaceholder="Search social links..."
            filterOptions={["Visible", "Hidden"]}
            filterAllLabel="All statuses"
            onEdit={(id) => setEditingId(id)}
            onDelete={(id) => {
              if (window.confirm("Remove this social link?")) deleteLink(id);
            }}
            onMove={(id, delta) => {
              const idx = data.links.findIndex((x) => x.id === id);
              if (idx !== -1) moveLink(idx, delta);
            }}
            emptyText="No social media links added."
          />
        )
      )}
    </div>
  );
}
