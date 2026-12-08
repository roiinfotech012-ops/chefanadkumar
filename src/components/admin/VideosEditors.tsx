"use client";

import { useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown, ExternalLink, ArrowLeft } from "lucide-react";
import {
  extractYouTubeVideoId,
  type ArchiveVideoItem,
  type VideoArchivePageData,
} from "@/lib/videos-types";
import ImageField from "./ImageField";
import AdminDataTable from "./AdminDataTable";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls =
  "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

export function VideosHeaderEditor({
  data,
  onChange,
}: {
  data: VideoArchivePageData;
  onChange: (next: VideoArchivePageData) => void;
}) {
  return (
    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
      <h3 className="text-base font-semibold text-white uppercase tracking-wider">
        Video Archive Page Header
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

export function VideosListEditor({
  data,
  onChange,
  viewMode = "all",
  onAdded,
}: {
  data: VideoArchivePageData;
  onChange: (next: VideoArchivePageData) => void;
  viewMode?: "add" | "list" | "all";
  onAdded?: () => void;
}) {
  const [editingUid, setEditingUid] = useState<string | null>(null);
  const [newUrl, setNewUrl] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const previewId = newUrl.trim() ? extractYouTubeVideoId(newUrl) : "";
  const editingVideo = editingUid
    ? data.videos.find((v) => v.uid === editingUid) || null
    : null;

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewId) return;

    const nextVideo: ArchiveVideoItem = {
      uid: `vid-${previewId}-${Date.now()}`,
      youtubeId: previewId,
      title:
        newTitle.trim() || `Culinary Demonstration #${data.videos.length + 1}`,
      thumbnail: `https://img.youtube.com/vi/${previewId}/hqdefault.jpg`,
      order: 1,
    };

    const reordered = [nextVideo, ...data.videos].map((v, i) => ({
      ...v,
      order: i + 1,
    }));

    onChange({
      ...data,
      videos: reordered,
    });
    setNewUrl("");
    setNewTitle("");
    if (onAdded) onAdded();
  };

  const updateVideo = (uid: string, patch: Partial<ArchiveVideoItem>) => {
    onChange({
      ...data,
      videos: data.videos.map((v) => (v.uid === uid ? { ...v, ...patch } : v)),
    });
  };

  const deleteVideo = (uid: string, title: string) => {
    if (!window.confirm(`Remove video "${title}"?`)) return;
    const remaining = data.videos
      .filter((v) => v.uid !== uid)
      .map((v, i) => ({ ...v, order: i + 1 }));
    onChange({ ...data, videos: remaining });
  };

  const moveVideo = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= data.videos.length) return;
    const next = [...data.videos];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    onChange({
      ...data,
      videos: next.map((v, i) => ({ ...v, order: i + 1 })),
    });
  };

  return (
    <div className="space-y-6">
      {/* Add New YouTube Video Form */}
      {viewMode !== "list" && (
      <form
        onSubmit={handleAddVideo}
        className="p-5 rounded-2xl bg-white/[0.03] border border-gold/25 space-y-4"
      >
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Add New YouTube Video
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>
              YouTube Video URL or Video ID
            </label>
            <input
              type="text"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=... or youtu.be/..."
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Video Title (Optional)</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Live Masterclass — Dubai"
              className={inputCls}
            />
          </div>
        </div>

        {previewId && (
          <div className="flex items-center gap-4 p-3 rounded-xl bg-black/50 border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://img.youtube.com/vi/${previewId}/hqdefault.jpg`}
              alt="YouTube preview"
              className="w-28 aspect-video rounded-lg object-cover border border-white/15"
            />
            <div className="text-xs text-white/75 space-y-1">
              <p className="font-semibold text-gold">Detected YouTube ID: {previewId}</p>
              <p>Thumbnail will be fetched automatically from YouTube.</p>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={!previewId}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-40"
        >
          <Plus className="w-4 h-4" />
          <span>Add Video to Archive</span>
        </button>
      </form>
      )}

      {/* All Stored Videos */}
      {viewMode !== "add" && (
        editingVideo ? (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setEditingUid(null)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-gold" />
              <span>Back to All Videos</span>
            </button>
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Title</label>
                  <input
                    className={inputCls}
                    value={editingVideo.title}
                    onChange={(e) =>
                      updateVideo(editingVideo.uid, { title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>YouTube URL or Video ID</label>
                  <input
                    className={inputCls}
                    value={editingVideo.youtubeId}
                    onChange={(e) => {
                      const youtubeId = extractYouTubeVideoId(e.target.value);
                      updateVideo(editingVideo.uid, {
                        youtubeId,
                        thumbnail: `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
                      });
                    }}
                  />
                </div>
              </div>
              <ImageField
                label="Thumbnail (Auto from YouTube or Upload Custom)"
                value={editingVideo.thumbnail}
                onChange={(thumbnail) => updateVideo(editingVideo.uid, { thumbnail })}
              />
            </div>
          </div>
        ) : (
          <AdminDataTable
            rows={data.videos.map((vid, idx) => ({
              id: vid.uid,
              image: vid.thumbnail,
              title: vid.title,
              subtitle: `youtube.com/watch?v=${vid.youtubeId}`,
              meta: `Order #${idx + 1}`,
              statusLabel: "Published",
              statusTone: "green",
              viewHref: `https://www.youtube.com/watch?v=${vid.youtubeId}`,
            }))}
            metaHeader="ORDER"
            searchPlaceholder="Search videos by title or ID..."
            onEdit={(id) => setEditingUid(id)}
            onDelete={(id) => {
              const v = data.videos.find((x) => x.uid === id);
              if (v) deleteVideo(v.uid, v.title);
            }}
            onMove={(id, delta) => {
              const idx = data.videos.findIndex((x) => x.uid === id);
              if (idx !== -1) moveVideo(idx, delta);
            }}
            emptyText="No videos found."
          />
        )
      )}
    </div>
  );
}
