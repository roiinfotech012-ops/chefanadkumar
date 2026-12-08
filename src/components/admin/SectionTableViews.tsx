"use client";

import { useState } from "react";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";
import type {
  FeaturedVideosSectionData,
  ForkTheorySectionData,
  HeroSectionData,
  IntroSectionData,
  LatestWorkSectionData,
  PlateShowcaseSectionData,
  WorksMarqueeSectionData,
} from "@/lib/homepage-types";
import type { AboutTimelineData } from "@/lib/about-types";
import { extractYouTubeVideoId } from "@/lib/videos-types";
import AdminDataTable from "./AdminDataTable";
import ImageField from "./ImageField";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls =
  "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

function EditHeader({
  title,
  backLabel,
  onBack,
}: {
  title: string;
  backLabel: string;
  onBack: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-white/10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-gold" />
        <span>{backLabel}</span>
      </button>
      <span className="text-xs font-semibold uppercase tracking-wider text-gold">
        {title}
      </span>
    </div>
  );
}

/* 1. HERO BANNER SLIDES — Single Slide Editor */
export function HeroSlidesTableView({
  data,
  onChange,
  onAdd,
}: {
  data: HeroSectionData;
  onChange: (next: HeroSectionData) => void;
  onAdd: () => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);

  if (editingId === "slide-1") {
    return (
      <div className="space-y-4">
        <EditHeader
          title="Editing Slide #1 — Main Executive Chef Banner"
          backLabel="Back to Hero Slides"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <ImageField
            label="Slide 1 Background Image"
            value={data.slide1.image}
            aspectClass="aspect-video"
            onChange={(image) =>
              onChange({ ...data, slide1: { ...data.slide1, image } })
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Eyebrow Text</label>
              <input
                className={inputCls}
                value={data.slide1.eyebrow}
                onChange={(e) =>
                  onChange({ ...data, slide1: { ...data.slide1, eyebrow: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Subtitle</label>
              <input
                className={inputCls}
                value={data.slide1.subtitle}
                onChange={(e) =>
                  onChange({ ...data, slide1: { ...data.slide1, subtitle: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Title (White Part)</label>
              <input
                className={inputCls}
                value={data.slide1.titleFirst}
                onChange={(e) =>
                  onChange({ ...data, slide1: { ...data.slide1, titleFirst: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Title (Gold Highlight)</label>
              <input
                className={inputCls}
                value={data.slide1.titleHighlight}
                onChange={(e) =>
                  onChange({ ...data, slide1: { ...data.slide1, titleHighlight: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Button Label</label>
              <input
                className={inputCls}
                value={data.slide1.ctaLabel}
                onChange={(e) =>
                  onChange({ ...data, slide1: { ...data.slide1, ctaLabel: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Button Link</label>
              <input
                className={inputCls}
                value={data.slide1.ctaHref}
                onChange={(e) =>
                  onChange({ ...data, slide1: { ...data.slide1, ctaHref: e.target.value } })
                }
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (editingId === "slide-2") {
    return (
      <div className="space-y-4">
        <EditHeader
          title="Editing Slide #2 — Executive Chef Showcase"
          backLabel="Back to Hero Slides"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <ImageField
            label="Slide 2 Background Image"
            value={data.slide2.image}
            aspectClass="aspect-video"
            onChange={(image) =>
              onChange({ ...data, slide2: { ...data.slide2, image } })
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Title (Silver Part)</label>
              <input
                className={inputCls}
                value={data.slide2.titleFirst}
                onChange={(e) =>
                  onChange({ ...data, slide2: { ...data.slide2, titleFirst: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Title (White Part)</label>
              <input
                className={inputCls}
                value={data.slide2.titleHighlight}
                onChange={(e) =>
                  onChange({ ...data, slide2: { ...data.slide2, titleHighlight: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Button Label</label>
              <input
                className={inputCls}
                value={data.slide2.ctaLabel}
                onChange={(e) =>
                  onChange({ ...data, slide2: { ...data.slide2, ctaLabel: e.target.value } })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Button Link</label>
              <input
                className={inputCls}
                value={data.slide2.ctaHref}
                onChange={(e) =>
                  onChange({ ...data, slide2: { ...data.slide2, ctaHref: e.target.value } })
                }
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (editingId === "slide-3") {
    return (
      <div className="space-y-4">
        <EditHeader
          title="Editing Slide #3 — Quick Navigation Banner"
          backLabel="Back to Hero Slides"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <ImageField
            label="Slide 3 Background Image"
            value={data.slide3.image}
            aspectClass="aspect-video"
            onChange={(image) =>
              onChange({ ...data, slide3: { ...data.slide3, image } })
            }
          />
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className={labelCls}>Quick Links on Slide 3</label>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    slide3: {
                      ...data.slide3,
                      links: [...data.slide3.links, { label: "NEW LINK", href: "/about" }],
                    },
                  })
                }
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-gold/15 border border-gold/35 text-xs text-gold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Link</span>
              </button>
            </div>
            {data.slide3.links.map((lnk, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input
                  className={`${inputCls} sm:col-span-5`}
                  value={lnk.label}
                  onChange={(e) => {
                    const links = [...data.slide3.links];
                    links[idx] = { ...links[idx], label: e.target.value };
                    onChange({ ...data, slide3: { ...data.slide3, links } });
                  }}
                />
                <input
                  className={`${inputCls} sm:col-span-6`}
                  value={lnk.href}
                  onChange={(e) => {
                    const links = [...data.slide3.links];
                    links[idx] = { ...links[idx], href: e.target.value };
                    onChange({ ...data, slide3: { ...data.slide3, links } });
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    const links = data.slide3.links.filter((_, i) => i !== idx);
                    onChange({ ...data, slide3: { ...data.slide3, links } });
                  }}
                  className="sm:col-span-1 p-2 rounded-lg bg-red-500/15 text-red-300 hover:bg-red-500/25 flex justify-center cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (editingId) {
    const customSlide = (data.extraSlides || []).find((s) => s.id === editingId);
    if (customSlide) {
      const updateCustom = (patch: Partial<typeof customSlide>) =>
        onChange({
          ...data,
          extraSlides: (data.extraSlides || []).map((s) =>
            s.id === customSlide.id ? { ...s, ...patch } : s
          ),
        });
      return (
        <div className="space-y-4">
          <EditHeader
            title={`Editing Custom Slide — ${customSlide.titleFirst} ${customSlide.titleHighlight}`}
            backLabel="Back to Hero Slides"
            onBack={() => setEditingId(null)}
          />
          <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
            <ImageField
              label="Slide Background Image"
              value={customSlide.image}
              aspectClass="aspect-video"
              onChange={(image) => updateCustom({ image })}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Eyebrow Text</label>
                <input
                  className={inputCls}
                  value={customSlide.eyebrow}
                  onChange={(e) => updateCustom({ eyebrow: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Subtitle</label>
                <input
                  className={inputCls}
                  value={customSlide.subtitle}
                  onChange={(e) => updateCustom({ subtitle: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Title (White Part)</label>
                <input
                  className={inputCls}
                  value={customSlide.titleFirst}
                  onChange={(e) => updateCustom({ titleFirst: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Title (Gold Highlight)</label>
                <input
                  className={inputCls}
                  value={customSlide.titleHighlight}
                  onChange={(e) => updateCustom({ titleHighlight: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Button Label</label>
                <input
                  className={inputCls}
                  value={customSlide.ctaLabel}
                  onChange={(e) => updateCustom({ ctaLabel: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Button Link</label>
                <input
                  className={inputCls}
                  value={customSlide.ctaHref}
                  onChange={(e) => updateCustom({ ctaHref: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>
      );
    }
  }

  const rows = [
    {
      id: "slide-1",
      image: data.slide1.image,
      title: `${data.slide1.titleFirst} ${data.slide1.titleHighlight}`.trim(),
      subtitle: data.slide1.subtitle,
      meta: "Slide #1 (Main)",
      statusLabel: "Published",
      statusTone: "green" as const,
      viewHref: "/",
    },
    {
      id: "slide-2",
      image: data.slide2.image,
      title: `${data.slide2.titleFirst} ${data.slide2.titleHighlight}`.trim(),
      subtitle: data.slide2.ctaLabel,
      meta: "Slide #2",
      statusLabel: "Published",
      statusTone: "green" as const,
      viewHref: "/",
    },
    {
      id: "slide-3",
      image: data.slide3.image,
      title: "Quick Navigation Banner",
      subtitle: data.slide3.links.map((l) => l.label).join(" • "),
      meta: "Slide #3",
      statusLabel: "Published",
      statusTone: "green" as const,
      viewHref: "/",
    },
    ...(data.extraSlides || []).map((s, idx) => ({
      id: s.id,
      image: s.image,
      title: `${s.titleFirst} ${s.titleHighlight}`.trim() || `Custom Slide #${idx + 4}`,
      subtitle: s.subtitle || s.ctaLabel,
      meta: `Slide #${idx + 4} (Custom)`,
      statusLabel: "Published",
      statusTone: "green" as const,
      viewHref: "/",
    })),
  ];

  return (
    <AdminDataTable
      rows={rows}
      metaHeader="POSITION"
      searchPlaceholder="Search hero banner slides..."
      addButtonLabel="Add New Slide"
      onAdd={onAdd}
      onEdit={(id) => setEditingId(id)}
      onDelete={(id) => {
        if (id === "slide-1" || id === "slide-2" || id === "slide-3") {
          window.alert("Core slides 1–3 can be edited via the pencil icon. Custom slides can be deleted.");
          return;
        }
        if (!window.confirm("Delete this custom hero slide?")) return;
        onChange({
          ...data,
          extraSlides: (data.extraSlides || []).filter((s) => s.id !== id),
        });
      }}
    />
  );
}

/* 2. ABOUT ME & PORTRAITS — Single Portrait or About Text Editor */
export function IntroPortraitsTableView({
  data,
  onChange,
  onAdd,
}: {
  data: IntroSectionData;
  onChange: (next: IntroSectionData) => void;
  onAdd: () => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);

  if (editingId === "about-text") {
    return (
      <div className="space-y-4">
        <EditHeader
          title="Editing About Me Text & CTA"
          backLabel="Back to About Me Table"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Heading (Dark Part)</label>
              <input
                className={inputCls}
                value={data.headingFirst}
                onChange={(e) => onChange({ ...data, headingFirst: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Heading (Gold Part)</label>
              <input
                className={inputCls}
                value={data.headingHighlight}
                onChange={(e) => onChange({ ...data, headingHighlight: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Subheading Line 1</label>
              <input
                className={inputCls}
                value={data.subheadingLine1}
                onChange={(e) => onChange({ ...data, subheadingLine1: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Subheading Line 2</label>
              <input
                className={inputCls}
                value={data.subheadingLine2}
                onChange={(e) => onChange({ ...data, subheadingLine2: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Biography Paragraph</label>
            <textarea
              rows={5}
              className={inputCls}
              value={data.body}
              onChange={(e) => onChange({ ...data, body: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>CTA Label</label>
              <input
                className={inputCls}
                value={data.ctaLabel}
                onChange={(e) => onChange({ ...data, ctaLabel: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>CTA Link</label>
              <input
                className={inputCls}
                value={data.ctaHref}
                onChange={(e) => onChange({ ...data, ctaHref: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const editingSlide = editingId
    ? data.slides.find((s) => s.id === editingId) || null
    : null;

  if (editingSlide) {
    return (
      <div className="space-y-4">
        <EditHeader
          title={`Editing Portrait — ${editingSlide.alt}`}
          backLabel="Back to About Me Table"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <ImageField
            label="Chef Portrait Image"
            value={editingSlide.baseSrc}
            aspectClass="aspect-[3/4]"
            onChange={(baseSrc) =>
              onChange({
                ...data,
                slides: data.slides.map((s) =>
                  s.id === editingSlide.id ? { ...s, baseSrc } : s
                ),
              })
            }
          />
          <div>
            <label className={labelCls}>Alt Text / Caption</label>
            <input
              className={inputCls}
              value={editingSlide.alt}
              onChange={(e) =>
                onChange({
                  ...data,
                  slides: data.slides.map((s) =>
                    s.id === editingSlide.id ? { ...s, alt: e.target.value } : s
                  ),
                })
              }
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminDataTable
      rows={[
        {
          id: "about-text",
          title: `${data.headingFirst} ${data.headingHighlight} — Section Text & Bio`,
          subtitle: data.subheadingLine1,
          meta: "Section Copy",
          statusLabel: "Published",
          statusTone: "gold",
        },
        ...data.slides.map((s, idx) => ({
          id: s.id,
          image: s.baseSrc,
          title: s.alt || `Portrait #${idx + 1}`,
          subtitle: s.baseSrc,
          meta: `Portrait #${idx + 1}`,
          statusLabel: "Active",
          statusTone: "green" as const,
        })),
      ]}
      metaHeader="TYPE"
      searchPlaceholder="Search portraits or text..."
      addButtonLabel="Add New Portrait"
      onAdd={onAdd}
      onEdit={(id) => setEditingId(id)}
      onDelete={(id) => {
        if (id === "about-text") {
          window.alert("About Me text cannot be deleted. Click the pencil icon to edit it.");
          return;
        }
        if (data.slides.length <= 1) return;
        if (!window.confirm("Delete this portrait slide?")) return;
        onChange({ ...data, slides: data.slides.filter((s) => s.id !== id) });
      }}
    />
  );
}

/* 3. LATEST WORK COVERFLOW — Single Work Item Editor */
export function LatestWorkTableView({
  data,
  onChange,
  onAdd,
}: {
  data: LatestWorkSectionData;
  onChange: (next: LatestWorkSectionData) => void;
  onAdd: () => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingItem = editingId
    ? data.items.find((i) => i.id === editingId) || null
    : null;

  if (editingItem) {
    return (
      <div className="space-y-4">
        <EditHeader
          title={`Editing Latest Work — ${editingItem.title}`}
          backLabel="Back to Latest Work Table"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <ImageField
            label="Dish Photo"
            value={editingItem.src}
            aspectClass="aspect-square"
            onChange={(src) =>
              onChange({
                ...data,
                items: data.items.map((i) =>
                  i.id === editingItem.id ? { ...i, src } : i
                ),
              })
            }
          />
          <div>
            <label className={labelCls}>Dish Title</label>
            <input
              className={inputCls}
              value={editingItem.title}
              onChange={(e) =>
                onChange({
                  ...data,
                  items: data.items.map((i) =>
                    i.id === editingItem.id ? { ...i, title: e.target.value } : i
                  ),
                })
              }
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminDataTable
      rows={data.items.map((item, idx) => ({
        id: item.id,
        image: item.src,
        title: item.title,
        subtitle: item.src,
        meta: `Slide #${idx + 1}`,
        statusLabel: "Published",
        statusTone: "green",
      }))}
      metaHeader="ORDER"
      searchPlaceholder="Search latest work items..."
      addButtonLabel="Add New Work"
      onAdd={onAdd}
      onEdit={(id) => setEditingId(id)}
      onDelete={(id) => {
        if (!window.confirm("Delete this work item?")) return;
        onChange({ ...data, items: data.items.filter((i) => i.id !== id) });
      }}
    />
  );
}

/* 4. SIGNATURE PLATE SLIDER — Single Plate Editor */
export function PlateShowcaseTableView({
  data,
  onChange,
  onAdd,
}: {
  data: PlateShowcaseSectionData;
  onChange: (next: PlateShowcaseSectionData) => void;
  onAdd: () => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingSlide = editingId
    ? data.slides.find((s) => s.id === editingId) || null
    : null;

  if (editingId === "plate-bg") {
    return (
      <div className="space-y-4">
        <EditHeader
          title="Editing Plate Slider Background"
          backLabel="Back to Plates Table"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30">
          <ImageField
            label="Section Background Image"
            value={data.backgroundImage}
            aspectClass="aspect-video"
            onChange={(backgroundImage) => onChange({ ...data, backgroundImage })}
          />
        </div>
      </div>
    );
  }

  if (editingSlide) {
    return (
      <div className="space-y-4">
        <EditHeader
          title={`Editing Plate #${editingSlide.number} — ${editingSlide.title}`}
          backLabel="Back to Plates Table"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <ImageField
            label="Plate Image (Transparent PNG or Photo)"
            value={editingSlide.plateImage}
            aspectClass="aspect-square"
            onChange={(plateImage) =>
              onChange({
                ...data,
                slides: data.slides.map((s) =>
                  s.id === editingSlide.id ? { ...s, plateImage } : s
                ),
              })
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelCls}>Plate Number</label>
              <input
                className={inputCls}
                value={editingSlide.number}
                onChange={(e) =>
                  onChange({
                    ...data,
                    slides: data.slides.map((s) =>
                      s.id === editingSlide.id ? { ...s, number: e.target.value } : s
                    ),
                  })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Plate Title</label>
              <input
                className={inputCls}
                value={editingSlide.title}
                onChange={(e) =>
                  onChange({
                    ...data,
                    slides: data.slides.map((s) =>
                      s.id === editingSlide.id ? { ...s, title: e.target.value } : s
                    ),
                  })
                }
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminDataTable
      rows={[
        {
          id: "plate-bg",
          image: data.backgroundImage,
          title: "Slider Background Image",
          subtitle: data.backgroundImage,
          meta: "Backdrop",
          statusLabel: "Active",
          statusTone: "gold",
        },
        ...data.slides.map((s) => ({
          id: s.id,
          image: s.plateImage,
          title: s.title,
          subtitle: s.plateImage,
          meta: `Plate #${s.number}`,
          statusLabel: "Published",
          statusTone: "green" as const,
        })),
      ]}
      metaHeader="PLATE NO."
      searchPlaceholder="Search signature plates..."
      addButtonLabel="Add New Plate"
      onAdd={onAdd}
      onEdit={(id) => setEditingId(id)}
      onDelete={(id) => {
        if (id === "plate-bg") {
          window.alert("Background image cannot be deleted. Click the pencil icon to change it.");
          return;
        }
        if (!window.confirm("Delete this plate slide?")) return;
        onChange({ ...data, slides: data.slides.filter((s) => s.id !== id) });
      }}
    />
  );
}

/* 5. STORY IN MOTION VIDEOS — Single Video Editor */
export function FeaturedVideosTableView({
  data,
  onChange,
  onAdd,
}: {
  data: FeaturedVideosSectionData;
  onChange: (next: FeaturedVideosSectionData) => void;
  onAdd: () => void;
}) {
  const [editingIdx, setEditingIdx] = useState<number | null>(null);

  if (editingIdx !== null && data.videos[editingIdx]) {
    const vid = data.videos[editingIdx];
    const updateVid = (patch: Partial<typeof vid>) =>
      onChange({
        ...data,
        videos: data.videos.map((v, i) => (i === editingIdx ? { ...v, ...patch } : v)),
      });

    return (
      <div className="space-y-4">
        <EditHeader
          title={`Editing ${vid.episodeLabel} — ${vid.title}`}
          backLabel="Back to Featured Videos"
          onBack={() => setEditingIdx(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Episode Label</label>
              <input
                className={inputCls}
                value={vid.episodeLabel}
                onChange={(e) => updateVid({ episodeLabel: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>YouTube URL or Video ID</label>
              <input
                className={inputCls}
                value={vid.id}
                onChange={(e) => {
                  const id = extractYouTubeVideoId(e.target.value);
                  updateVid({
                    id,
                    thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
                  });
                }}
              />
            </div>
            <div>
              <label className={labelCls}>Video Title</label>
              <input
                className={inputCls}
                value={vid.title}
                onChange={(e) => updateVid({ title: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Subtitle</label>
              <input
                className={inputCls}
                value={vid.subtitle}
                onChange={(e) => updateVid({ subtitle: e.target.value })}
              />
            </div>
          </div>
          <ImageField
            label="Thumbnail Image"
            value={vid.thumbnail}
            aspectClass="aspect-video"
            onChange={(thumbnail) => updateVid({ thumbnail })}
          />
        </div>
      </div>
    );
  }

  return (
    <AdminDataTable
      rows={data.videos.map((v, idx) => ({
        id: String(idx),
        image: v.thumbnail || `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`,
        title: v.title,
        subtitle: v.subtitle,
        meta: v.episodeLabel,
        statusLabel: "Published",
        statusTone: "green",
        viewHref: `https://www.youtube.com/watch?v=${v.id}`,
      }))}
      metaHeader="EPISODE"
      searchPlaceholder="Search featured videos..."
      addButtonLabel="Add New Video"
      onAdd={onAdd}
      onEdit={(id) => setEditingIdx(Number(id))}
      onDelete={(id) => {
        const idx = Number(id);
        if (!window.confirm("Remove this featured video?")) return;
        onChange({ ...data, videos: data.videos.filter((_, i) => i !== idx) });
      }}
    />
  );
}

/* 6. WORKS 4-COL GALLERY — Single Image Editor */
export function WorksMarqueeTableView({
  data,
  onChange,
  onAdd,
}: {
  data: WorksMarqueeSectionData;
  onChange: (next: WorksMarqueeSectionData) => void;
  onAdd: () => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingImg = editingId
    ? data.images.find((i) => i.id === editingId) || null
    : null;

  if (editingImg) {
    return (
      <div className="space-y-4">
        <EditHeader
          title={`Editing Gallery Image — ${editingImg.alt || editingImg.id}`}
          backLabel="Back to Works Gallery"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <ImageField
            label="Gallery Image"
            value={editingImg.src}
            aspectClass="aspect-[3/4]"
            onChange={(src) =>
              onChange({
                ...data,
                images: data.images.map((i) =>
                  i.id === editingImg.id ? { ...i, src } : i
                ),
              })
            }
          />
          <div>
            <label className={labelCls}>Alt Text / Description</label>
            <input
              className={inputCls}
              value={editingImg.alt}
              onChange={(e) =>
                onChange({
                  ...data,
                  images: data.images.map((i) =>
                    i.id === editingImg.id ? { ...i, alt: e.target.value } : i
                  ),
                })
              }
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminDataTable
      rows={data.images.map((img, idx) => ({
        id: img.id,
        image: img.src,
        title: img.alt || `Gallery Image #${idx + 1}`,
        subtitle: img.src,
        meta: `Image #${idx + 1}`,
        statusLabel: "Active",
        statusTone: "green",
      }))}
      metaHeader="ORDER"
      searchPlaceholder="Search gallery images..."
      addButtonLabel="Add New Image"
      onAdd={onAdd}
      onEdit={(id) => setEditingId(id)}
      onDelete={(id) => {
        if (!window.confirm("Delete this gallery image?")) return;
        onChange({ ...data, images: data.images.filter((i) => i.id !== id) });
      }}
    />
  );
}

/* 7. PROWESS / FORKTHEORY — Single Card Editor */
export function ForkTheoryTableView({
  data,
  onChange,
  onAdd,
}: {
  data: ForkTheorySectionData;
  onChange: (next: ForkTheorySectionData) => void;
  onAdd: () => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingCard = editingId
    ? data.cards.find((c) => c.id === editingId) || null
    : null;

  if (editingCard) {
    const updateCard = (patch: Partial<typeof editingCard>) =>
      onChange({
        ...data,
        cards: data.cards.map((c) =>
          c.id === editingCard.id ? { ...c, ...patch } : c
        ),
      });

    return (
      <div className="space-y-4">
        <EditHeader
          title={`Editing Prowess Card — ${editingCard.title}`}
          backLabel="Back to Prowess Cards"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <ImageField
            label="Card Image"
            value={editingCard.image}
            aspectClass="aspect-video"
            onChange={(image) => updateCard({ image })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Eyebrow / Subtitle</label>
              <input
                className={inputCls}
                value={editingCard.subtitle}
                onChange={(e) => updateCard({ subtitle: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Card Title</label>
              <input
                className={inputCls}
                value={editingCard.title}
                onChange={(e) =>
                  updateCard({
                    title: e.target.value,
                    peekLabel: e.target.value.toUpperCase(),
                  })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Button Text</label>
              <input
                className={inputCls}
                value={editingCard.ctaText}
                onChange={(e) => updateCard({ ctaText: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Button Link</label>
              <input
                className={inputCls}
                value={editingCard.ctaHref}
                onChange={(e) => updateCard({ ctaHref: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Description</label>
            <textarea
              rows={5}
              className={inputCls}
              value={editingCard.description}
              onChange={(e) => updateCard({ description: e.target.value })}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminDataTable
      rows={data.cards.map((c) => ({
        id: c.id,
        image: c.image,
        title: c.title,
        subtitle: c.ctaHref,
        meta: c.subtitle,
        statusLabel: "Published",
        statusTone: "green",
        viewHref: c.ctaHref || "/fork-theory",
      }))}
      metaHeader="CATEGORY"
      searchPlaceholder="Search prowess cards..."
      addButtonLabel="Add New Card"
      onAdd={onAdd}
      onEdit={(id) => setEditingId(id)}
      onDelete={(id) => {
        if (!window.confirm("Delete this Prowess card?")) return;
        onChange({ ...data, cards: data.cards.filter((c) => c.id !== id) });
      }}
    />
  );
}

/* 8. ABOUT US CAREER TIMELINE — Single Milestone Editor */
export function AboutTimelineTableView({
  data,
  onChange,
  onAdd,
}: {
  data: AboutTimelineData;
  onChange: (next: AboutTimelineData) => void;
  onAdd: () => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const editingMilestone = editingId
    ? data.milestones.find((m) => m.id === editingId) || null
    : null;

  if (editingMilestone) {
    const updateMilestone = (patch: Partial<typeof editingMilestone>) =>
      onChange({
        ...data,
        milestones: data.milestones.map((m) =>
          m.id === editingMilestone.id ? { ...m, ...patch } : m
        ),
      });

    return (
      <div className="space-y-4">
        <EditHeader
          title={`Editing Milestone — ${editingMilestone.role}`}
          backLabel="Back to Career Timeline"
          onBack={() => setEditingId(null)}
        />
        <div className="p-5 rounded-2xl bg-white/[0.03] border border-gold/30 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Period</label>
              <input
                className={inputCls}
                value={editingMilestone.period}
                onChange={(e) => updateMilestone({ period: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Role / Designation</label>
              <input
                className={inputCls}
                value={editingMilestone.role}
                onChange={(e) => updateMilestone({ role: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Organization / Hotel</label>
              <input
                className={inputCls}
                value={editingMilestone.organization}
                onChange={(e) => updateMilestone({ organization: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Location</label>
              <input
                className={inputCls}
                value={editingMilestone.location}
                onChange={(e) => updateMilestone({ location: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Description</label>
            <textarea
              rows={4}
              className={inputCls}
              value={editingMilestone.description}
              onChange={(e) => updateMilestone({ description: e.target.value })}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminDataTable
      rows={data.milestones.map((m) => ({
        id: m.id,
        title: m.role,
        subtitle: `${m.organization}${m.location ? ` • ${m.location}` : ""}`,
        meta: m.period,
        statusLabel: "Published",
        statusTone: "gold",
      }))}
      titleHeader="ROLE & ORGANIZATION"
      metaHeader="PERIOD"
      searchPlaceholder="Search career milestones..."
      addButtonLabel="Add New Milestone"
      onAdd={onAdd}
      onEdit={(id) => setEditingId(id)}
      onDelete={(id) => {
        if (!window.confirm("Delete this career milestone?")) return;
        onChange({
          ...data,
          milestones: data.milestones.filter((m) => m.id !== id),
        });
      }}
    />
  );
}
