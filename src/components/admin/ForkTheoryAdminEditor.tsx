"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Plus,
  Upload,
} from "lucide-react";
import { adminFetch } from "@/lib/admin-client-auth";
import type {
  ForkTheoryBookData,
  ForkTheoryPageItem,
} from "@/lib/fork-theory-types";
import AdminDataTable, { type AdminTableRow } from "./AdminDataTable";
import ImageField from "./ImageField";

function CardBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-[#141413] border border-white/10 p-5 sm:p-6 space-y-4">
      <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        {title}
      </h3>
      {children}
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none"
      />
    </div>
  );
}

interface ForkTheoryAdminEditorProps {
  data: ForkTheoryBookData;
  setData: React.Dispatch<React.SetStateAction<ForkTheoryBookData>>;
  mode: "upload" | "view";
  onSwitchToUpload?: () => void;
  onDocumentUploaded?: (nextData: ForkTheoryBookData, message: string) => void;
}

export function ForkTheoryAdminEditor({
  data,
  setData,
  mode,
  onSwitchToUpload,
  onDocumentUploaded,
}: ForkTheoryAdminEditorProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [newPageLabel, setNewPageLabel] = useState("");
  const [newPageSrc, setNewPageSrc] = useState("");

  const handleDocumentUpload = async (file: File) => {
    setUploadingDoc(true);
    setUploadStatus(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await adminFetch("/api/admin/fork-theory/upload", {
        method: "POST",
        body: formData,
      });
      const rawText = await res.text();
      let json: {
        success?: boolean;
        data?: ForkTheoryBookData;
        message?: string;
      } = {};
      try {
        json = JSON.parse(rawText);
      } catch {
        throw new Error(
          res.status === 413
            ? "Document is too large for the web server upload limit (HTTP 413)."
            : `Upload endpoint returned HTTP ${res.status} (non-JSON).`
        );
      }
      if (!res.ok || !json.success || !json.data) {
        throw new Error(json.message || `Document upload failed (HTTP ${res.status}).`);
      }
      setData(json.data);
      const msg =
        json.message || "Fork Theory document uploaded and published live!";
      setUploadStatus({ type: "success", text: msg });
      onDocumentUploaded?.(json.data, msg);
    } catch (err: unknown) {
      setUploadStatus({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to upload document.",
      });
    } finally {
      setUploadingDoc(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAddSinglePage = () => {
    if (!newPageSrc.trim()) return;
    const nextNum = data.pages.length + 1;
    const nextPage: ForkTheoryPageItem = {
      id: `ft-custom-${Date.now()}`,
      number: nextNum,
      label: newPageLabel.trim() || `Page ${String(nextNum).padStart(2, "0")}`,
      src: newPageSrc.trim(),
    };
    setData((prev) => ({
      ...prev,
      pages: [...prev.pages, nextPage],
    }));
    setNewPageLabel("");
    setNewPageSrc("");
  };

  if (mode === "upload") {
    return (
      <div className="space-y-6">
        {/* Current Active Document Summary */}
        <CardBlock title="Current Fork Theory Book">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  {data.documentName || "Fork_Theory.pdf"}
                </p>
                <p className="text-xs text-white/55">
                  {data.pages.length} interactive book pages • Type:{" "}
                  {(data.documentType || "pdf").toUpperCase()}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {data.documentUrl ? (
                <a
                  href={data.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-medium text-white/85 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-gold" />
                  <span>Download File</span>
                </a>
              ) : null}
              <a
                href="/fork-theory"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gold/15 hover:bg-gold/25 border border-gold/40 text-xs font-semibold text-gold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View Live Book</span>
              </a>
            </div>
          </div>
        </CardBlock>

        {/* Upload New PDF or PPT / PPTX */}
        <CardBlock title="Upload New PDF or PowerPoint (PPT / PPTX)">
          <p className="text-xs text-white/60 leading-relaxed">
            Upload a new <strong className="text-white">.PDF</strong> or{" "}
            <strong className="text-white">.PPT / .PPTX</strong> presentation to
            replace the existing Fork Theory menu book. PDF pages are
            automatically converted into crisp HD 3D flip-book pages and
            published live immediately.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.ppt,.pptx,application/pdf,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleDocumentUpload(f);
            }}
          />

          <div
            onClick={() => !uploadingDoc && fileInputRef.current?.click()}
            className="rounded-2xl border-2 border-dashed border-gold/35 hover:border-gold bg-black/35 hover:bg-gold/5 transition-colors p-8 sm:p-10 flex flex-col items-center justify-center text-center gap-3 cursor-pointer"
          >
            <div className="w-14 h-14 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold">
              {uploadingDoc ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <Upload className="w-6 h-6" />
              )}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {uploadingDoc
                  ? "Uploading & Converting Book Pages..."
                  : "Click to Upload New PDF or PPT / PPTX"}
              </p>
              <p className="text-xs text-white/50 mt-1">
                Supports .PDF, .PPT, .PPTX up to 50 MB
              </p>
            </div>
            <span className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gold text-obsidian text-xs font-bold uppercase tracking-wider">
              <FileText className="w-3.5 h-3.5" />
              <span>{uploadingDoc ? "Processing..." : "Choose Document"}</span>
            </span>
          </div>

          {uploadStatus && (
            <div
              className={`rounded-xl px-4 py-3 text-xs font-medium border ${
                uploadStatus.type === "success"
                  ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
                  : "bg-red-500/15 border-red-500/35 text-red-300"
              }`}
            >
              {uploadStatus.text}
            </div>
          )}
        </CardBlock>

        {/* Add Individual Page Image */}
        <CardBlock title="Or Append a Single Slide / Page Image">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              label="Page Title / Chapter Label"
              value={newPageLabel}
              onChange={setNewPageLabel}
              placeholder="e.g. New Menu Concept"
            />
            <div className="flex items-end">
              <button
                type="button"
                disabled={!newPageSrc.trim()}
                onClick={handleAddSinglePage}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-gold hover:bg-gold-light text-obsidian text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-40"
              >
                <Plus className="w-4 h-4" />
                <span>Add Page to Book (Click Save After)</span>
              </button>
            </div>
          </div>
          <ImageField
            label="Slide / Page Image"
            value={newPageSrc}
            onChange={setNewPageSrc}
          />
        </CardBlock>

        {/* Page Heading Settings */}
        <CardBlock title="Fork Theory Page Header">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TextField
              label="Eyebrow Tagline"
              value={data.eyebrow}
              onChange={(v) => setData((p) => ({ ...p, eyebrow: v }))}
            />
            <TextField
              label="Title (White)"
              value={data.titleFirst}
              onChange={(v) => setData((p) => ({ ...p, titleFirst: v }))}
            />
            <TextField
              label="Title (Gold Italic)"
              value={data.titleHighlight}
              onChange={(v) => setData((p) => ({ ...p, titleHighlight: v }))}
            />
          </div>
        </CardBlock>
      </div>
    );
  }

  // mode === "view" — Single-Page Editor or Searchable Table View of Existing Pages
  if (editingIndex !== null && data.pages[editingIndex]) {
    const page = data.pages[editingIndex];
    const updatePage = (patch: Partial<ForkTheoryPageItem>) => {
      setData((prev) => ({
        ...prev,
        pages: prev.pages.map((p, i) =>
          i === editingIndex ? { ...p, ...patch } : p
        ),
      }));
    };

    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setEditingIndex(null)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white/80 hover:text-gold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Fork Theory Pages</span>
        </button>

        <CardBlock
          title={`Editing Page ${String(page.number).padStart(2, "0")} — ${page.label}`}
        >
          <TextField
            label="Page Label"
            value={page.label}
            onChange={(v) => updatePage({ label: v })}
          />
          <ImageField
            label="Page Image (Replace Slide)"
            value={page.src}
            onChange={(v) => updatePage({ src: v })}
          />
        </CardBlock>
      </div>
    );
  }

  const rows: AdminTableRow[] = data.pages.map((p, idx) => ({
    id: p.id || `ft-${idx}`,
    image: p.src,
    title: `Page ${String(p.number).padStart(2, "0")} — ${p.label}`,
    subtitle: p.src,
    meta: `Sheet #${idx + 1}`,
    statusLabel: "Published",
    statusTone: "green",
    viewHref: "/fork-theory",
    externalView: true,
  }));

  const handleEditById = (id: string) => {
    const idx = data.pages.findIndex((p, i) => (p.id || `ft-${i}`) === id);
    if (idx !== -1) setEditingIndex(idx);
  };

  const handleDeleteById = (id: string) => {
    if (data.pages.length <= 1) return;
    const idx = data.pages.findIndex((p, i) => (p.id || `ft-${i}`) === id);
    if (idx === -1) return;
    const target = data.pages[idx];
    if (!window.confirm(`Delete Page ${target.number} (${target.label})?`)) return;
    setData((prev) => ({
      ...prev,
      pages: prev.pages
        .filter((_, i) => i !== idx)
        .map((item, newIdx) => ({ ...item, number: newIdx + 1 })),
    }));
  };

  const handleMoveById = (id: string, delta: -1 | 1) => {
    const idx = data.pages.findIndex((p, i) => (p.id || `ft-${i}`) === id);
    const nextIdx = idx + delta;
    if (idx === -1 || nextIdx < 0 || nextIdx >= data.pages.length) return;
    setData((prev) => {
      const next = [...prev.pages];
      [next[idx], next[nextIdx]] = [next[nextIdx], next[idx]];
      return {
        ...prev,
        pages: next.map((item, newIdx) => ({ ...item, number: newIdx + 1 })),
      };
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/10 px-4 py-3">
        <div className="flex items-center gap-2.5 text-xs text-white/75">
          <FileText className="w-4 h-4 text-gold" />
          <span>
            Active Document:{" "}
            <strong className="text-white">{data.documentName}</strong> (
            {data.pages.length} pages)
          </span>
        </div>
        <div className="flex items-center gap-2">
          {data.documentUrl ? (
            <a
              href={data.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-medium text-white/85"
            >
              <Download className="w-3.5 h-3.5 text-gold" />
              <span>Download</span>
            </a>
          ) : null}
          <a
            href="/fork-theory"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold/15 hover:bg-gold/25 border border-gold/40 text-xs font-semibold text-gold"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Live Book</span>
          </a>
        </div>
      </div>

      <AdminDataTable
        rows={rows}
        searchPlaceholder="Search Fork Theory pages..."
        addButtonLabel="Upload PDF / PPT"
        onAdd={onSwitchToUpload}
        onEdit={handleEditById}
        onDelete={data.pages.length > 1 ? handleDeleteById : undefined}
        onMove={handleMoveById}
        metaHeader="PAGE ORDER"
      />
    </div>
  );
}
