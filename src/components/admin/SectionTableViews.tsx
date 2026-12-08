"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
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
import AdminDataTable from "./AdminDataTable";
import { HeroEditor, IntroEditor } from "./HeroAndIntroEditors";
import {
  LatestWorkEditor,
  PlateShowcaseEditor,
  WorksMarqueeEditor,
} from "./GalleryEditors";
import {
  FeaturedVideosEditor,
  ForkTheoryEditor,
} from "./MediaProwessEnquiryEditors";
import { AboutTimelineEditor } from "./AboutEditors";

function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white cursor-pointer mb-4"
    >
      <ArrowLeft className="w-3.5 h-3.5 text-gold" />
      <span>{label}</span>
    </button>
  );
}

export function HeroSlidesTableView({
  data,
  onChange,
  onAdd,
}: {
  data: HeroSectionData;
  onChange: (next: HeroSectionData) => void;
  onAdd: () => void;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div>
        <BackButton label="Back to Hero Slides Table" onClick={() => setEditing(false)} />
        <HeroEditor data={data} onChange={onChange} />
      </div>
    );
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
      onEdit={() => setEditing(true)}
      onDelete={(id) => {
        if (id === "slide-1" || id === "slide-2" || id === "slide-3") {
          window.alert("Core slides 1–3 can be edited via the pencil icon. Extra slides can be deleted.");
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

export function IntroPortraitsTableView({
  data,
  onChange,
  onAdd,
}: {
  data: IntroSectionData;
  onChange: (next: IntroSectionData) => void;
  onAdd: () => void;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div>
        <BackButton label="Back to Portraits Table" onClick={() => setEditing(false)} />
        <IntroEditor data={data} onChange={onChange} />
      </div>
    );
  }

  return (
    <AdminDataTable
      rows={data.slides.map((s, idx) => ({
        id: s.id,
        image: s.baseSrc,
        title: s.alt || `Portrait #${idx + 1}`,
        subtitle: s.baseSrc,
        meta: `Portrait #${idx + 1}`,
        statusLabel: "Active",
        statusTone: "green",
      }))}
      metaHeader="ORDER"
      searchPlaceholder="Search chef portraits..."
      addButtonLabel="Add New Portrait"
      onAdd={onAdd}
      onEdit={() => setEditing(true)}
      onDelete={(id) => {
        if (data.slides.length <= 1) return;
        if (!window.confirm("Delete this portrait slide?")) return;
        onChange({ ...data, slides: data.slides.filter((s) => s.id !== id) });
      }}
    />
  );
}

export function LatestWorkTableView({
  data,
  onChange,
  onAdd,
}: {
  data: LatestWorkSectionData;
  onChange: (next: LatestWorkSectionData) => void;
  onAdd: () => void;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div>
        <BackButton label="Back to Latest Work Table" onClick={() => setEditing(false)} />
        <LatestWorkEditor data={data} onChange={onChange} />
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
      onEdit={() => setEditing(true)}
      onDelete={(id) => {
        if (!window.confirm("Delete this work item?")) return;
        onChange({ ...data, items: data.items.filter((i) => i.id !== id) });
      }}
    />
  );
}

export function PlateShowcaseTableView({
  data,
  onChange,
  onAdd,
}: {
  data: PlateShowcaseSectionData;
  onChange: (next: PlateShowcaseSectionData) => void;
  onAdd: () => void;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div>
        <BackButton label="Back to Plates Table" onClick={() => setEditing(false)} />
        <PlateShowcaseEditor data={data} onChange={onChange} />
      </div>
    );
  }

  return (
    <AdminDataTable
      rows={data.slides.map((s) => ({
        id: s.id,
        image: s.plateImage,
        title: s.title,
        subtitle: s.plateImage,
        meta: `Plate #${s.number}`,
        statusLabel: "Published",
        statusTone: "green",
      }))}
      metaHeader="PLATE NO."
      searchPlaceholder="Search signature plates..."
      addButtonLabel="Add New Plate"
      onAdd={onAdd}
      onEdit={() => setEditing(true)}
      onDelete={(id) => {
        if (!window.confirm("Delete this plate slide?")) return;
        onChange({ ...data, slides: data.slides.filter((s) => s.id !== id) });
      }}
    />
  );
}

export function FeaturedVideosTableView({
  data,
  onChange,
  onAdd,
}: {
  data: FeaturedVideosSectionData;
  onChange: (next: FeaturedVideosSectionData) => void;
  onAdd: () => void;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div>
        <BackButton label="Back to Featured Videos Table" onClick={() => setEditing(false)} />
        <FeaturedVideosEditor data={data} onChange={onChange} />
      </div>
    );
  }

  return (
    <AdminDataTable
      rows={data.videos.map((v, idx) => ({
        id: `${v.id}-${idx}`,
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
      onEdit={() => setEditing(true)}
      onDelete={(rowId) => {
        const idx = data.videos.findIndex((v, i) => `${v.id}-${i}` === rowId);
        if (idx === -1 || !window.confirm("Remove this featured video?")) return;
        onChange({
          ...data,
          videos: data.videos.filter((_, i) => i !== idx),
        });
      }}
    />
  );
}

export function WorksMarqueeTableView({
  data,
  onChange,
  onAdd,
}: {
  data: WorksMarqueeSectionData;
  onChange: (next: WorksMarqueeSectionData) => void;
  onAdd: () => void;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div>
        <BackButton label="Back to Works Gallery Table" onClick={() => setEditing(false)} />
        <WorksMarqueeEditor data={data} onChange={onChange} />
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
      onEdit={() => setEditing(true)}
      onDelete={(id) => {
        if (!window.confirm("Delete this gallery image?")) return;
        onChange({ ...data, images: data.images.filter((i) => i.id !== id) });
      }}
    />
  );
}

export function ForkTheoryTableView({
  data,
  onChange,
  onAdd,
}: {
  data: ForkTheorySectionData;
  onChange: (next: ForkTheorySectionData) => void;
  onAdd: () => void;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div>
        <BackButton label="Back to Prowess Cards Table" onClick={() => setEditing(false)} />
        <ForkTheoryEditor data={data} onChange={onChange} />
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
      onEdit={() => setEditing(true)}
      onDelete={(id) => {
        if (!window.confirm("Delete this Prowess card?")) return;
        onChange({ ...data, cards: data.cards.filter((c) => c.id !== id) });
      }}
    />
  );
}

export function AboutTimelineTableView({
  data,
  onChange,
  onAdd,
}: {
  data: AboutTimelineData;
  onChange: (next: AboutTimelineData) => void;
  onAdd: () => void;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div>
        <BackButton label="Back to Career Timeline Table" onClick={() => setEditing(false)} />
        <AboutTimelineEditor data={data} onChange={onChange} />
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
      onEdit={() => setEditing(true)}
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
