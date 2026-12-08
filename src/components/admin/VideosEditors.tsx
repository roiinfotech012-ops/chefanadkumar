"use client";

import { useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown, ExternalLink } from "lucide-react";
import {
  extractYouTubeVideoId,
  type ArchiveVideoItem,
  type VideoArchivePageData,
} from "@/lib/videos-types";
import ImageField from "./ImageField";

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
  const [newUrl, setNewUrl] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const previewId = newUrl.trim() ? extractYouTubeVideoId(newUrl) : "";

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
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
          Stored Videos ({data.videos.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.videos.map((vid, idx) => (
            <div
              key={vid.uid}
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-gold uppercase">
                  Video #{idx + 1}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveVideo(idx, -1)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 cursor-pointer disabled:opacity-30"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === data.videos.length - 1}
                    onClick={() => moveVideo(idx, 1)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white/75 cursor-pointer disabled:opacity-30"
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${vid.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gold"
                    aria-label="Open on YouTube"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => deleteVideo(vid.uid, vid.title)}
                    className="p-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-300 cursor-pointer"
                    aria-label="Delete video"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className={labelCls}>Title</label>
                  <input
                    className={inputCls}
                    value={vid.title}
                    onChange={(e) =>
                      updateVideo(vid.uid, { title: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>YouTube URL or Video ID</label>
                  <input
                    className={inputCls}
                    value={vid.youtubeId}
                    onChange={(e) => {
                      const youtubeId = extractYouTubeVideoId(e.target.value);
                      updateVideo(vid.uid, {
                        youtubeId,
                        thumbnail: `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
                      });
                    }}
                  />
                </div>
              </div>

              <ImageField
                label="Thumbnail (Auto from YouTube or Upload Custom)"
                value={vid.thumbnail}
                onChange={(thumbnail) => updateVideo(vid.uid, { thumbnail })}
              />
            </div>
          ))}
        </div>
      </div>
      )}
    </div>
  );
}
