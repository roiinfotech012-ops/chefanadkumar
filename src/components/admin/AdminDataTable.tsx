"use client";

import { useState, useMemo } from "react";
import { Search, Eye, Pencil, Trash2, Plus, ArrowUp, ArrowDown } from "lucide-react";

export interface AdminTableRow {
  id: string;
  image?: string;
  title: string;
  subtitle?: string;
  meta?: string;
  statusLabel?: string;
  statusTone?: "green" | "amber" | "muted" | "gold";
  filterValue?: string;
  viewHref?: string;
  externalView?: boolean;
}

interface AdminDataTableProps {
  rows: AdminTableRow[];
  imageHeader?: string;
  titleHeader?: string;
  metaHeader?: string;
  statusHeader?: string;
  searchPlaceholder?: string;
  filterOptions?: string[];
  filterAllLabel?: string;
  addButtonLabel?: string;
  onAdd?: () => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onMove?: (id: string, delta: -1 | 1) => void;
  emptyText?: string;
}

const STATUS_STYLES: Record<NonNullable<AdminTableRow["statusTone"]>, string> = {
  green: "bg-emerald-500/15 border-emerald-500/35 text-emerald-300",
  amber: "bg-amber-500/15 border-amber-500/35 text-amber-300",
  gold: "bg-gold/15 border-gold/35 text-gold",
  muted: "bg-white/10 border-white/15 text-white/65",
};

export default function AdminDataTable({
  rows,
  imageHeader = "IMAGE",
  titleHeader = "TITLE",
  metaHeader = "DETAILS",
  statusHeader = "STATUS",
  searchPlaceholder = "Search by title...",
  filterOptions,
  filterAllLabel = "All",
  addButtonLabel,
  onAdd,
  onEdit,
  onDelete,
  onMove,
  emptyText = "No items found.",
}: AdminDataTableProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("ALL");

  const hasImages = rows.some((r) => Boolean(r.image));
  const hasMeta = rows.some((r) => Boolean(r.meta));
  const hasStatus = rows.some((r) => Boolean(r.statusLabel));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (filter !== "ALL") {
        if ((row.filterValue || "").toLowerCase() !== filter.toLowerCase()) {
          return false;
        }
      }
      if (!q) return true;
      return (
        row.title.toLowerCase().includes(q) ||
        (row.subtitle || "").toLowerCase().includes(q) ||
        (row.meta || "").toLowerCase().includes(q)
      );
    });
  }, [rows, query, filter]);

  return (
    <div className="space-y-4">
      {/* Top Search + Filter + Add Bar (Matches Reference Screenshot 2) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/50 border border-white/15 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {filterOptions && filterOptions.length > 0 && (
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl bg-black/50 border border-white/15 px-3.5 py-2 text-xs text-white focus:border-gold focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-[#141413]">
                {filterAllLabel}
              </option>
              {filterOptions.map((opt) => (
                <option key={opt} value={opt} className="bg-[#141413]">
                  {opt}
                </option>
              ))}
            </select>
          )}

          {onAdd && addButtonLabel && (
            <button
              type="button"
              onClick={onAdd}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{addButtonLabel}</span>
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-white/10 overflow-hidden bg-[#10100F]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03] text-[11px] font-semibold uppercase tracking-wider text-gold">
                {hasImages && <th className="py-3.5 px-4 w-24">{imageHeader}</th>}
                <th className="py-3.5 px-4">{titleHeader}</th>
                {hasMeta && <th className="py-3.5 px-4 whitespace-nowrap">{metaHeader}</th>}
                {hasStatus && <th className="py-3.5 px-4 whitespace-nowrap">{statusHeader}</th>}
                <th className="py-3.5 px-4 text-right whitespace-nowrap">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-10 px-4 text-center text-xs text-white/50"
                  >
                    {emptyText}
                  </td>
                </tr>
              ) : (
                filtered.map((row, idx) => (
                  <tr
                    key={row.id}
                    className="hover:bg-white/[0.03] transition-colors"
                  >
                    {hasImages && (
                      <td className="py-3 px-4">
                        {row.image ? (
                          <div className="w-16 h-11 rounded-lg overflow-hidden bg-black/50 border border-white/10 shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={row.image}
                              alt={row.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-16 h-11 rounded-lg bg-white/5 border border-white/10" />
                        )}
                      </td>
                    )}

                    <td className="py-3 px-4 max-w-md">
                      <p className="font-semibold text-white leading-snug line-clamp-1">
                        {row.title}
                      </p>
                      {row.subtitle && (
                        <p className="text-xs text-white/50 mt-0.5 line-clamp-1">
                          {row.subtitle}
                        </p>
                      )}
                    </td>

                    {hasMeta && (
                      <td className="py-3 px-4 text-xs text-white/70 whitespace-nowrap">
                        {row.meta || "—"}
                      </td>
                    )}

                    {hasStatus && (
                      <td className="py-3 px-4 whitespace-nowrap">
                        {row.statusLabel ? (
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                              STATUS_STYLES[row.statusTone || "gold"]
                            }`}
                          >
                            {row.statusLabel}
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                    )}

                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        {onMove && !query.trim() && filter === "ALL" && (
                          <>
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => onMove(row.id, -1)}
                              title="Move up"
                              className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-25"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === filtered.length - 1}
                              onClick={() => onMove(row.id, 1)}
                              title="Move down"
                              className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-25"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}

                        {row.viewHref && (
                          <a
                            href={row.viewHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="View live"
                            className="p-1.5 rounded-lg text-white/70 hover:text-gold hover:bg-white/10 transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </a>
                        )}

                        {onEdit && (
                          <button
                            type="button"
                            onClick={() => onEdit(row.id)}
                            title="Edit"
                            className="p-1.5 rounded-lg text-white/75 hover:text-gold hover:bg-gold/15 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                        )}

                        {onDelete && (
                          <button
                            type="button"
                            onClick={() => onDelete(row.id)}
                            title="Delete"
                            className="p-1.5 rounded-lg text-red-400/80 hover:text-red-300 hover:bg-red-500/15 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
