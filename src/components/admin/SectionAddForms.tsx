"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type {
  ForkTheorySectionData,
  HeroSectionData,
  IntroSectionData,
  LatestWorkSectionData,
  PlateShowcaseSectionData,
  FeaturedVideosSectionData,
  WorksMarqueeSectionData,
} from "@/lib/homepage-types";
import type { AboutTimelineData } from "@/lib/about-types";
import { extractYouTubeVideoId } from "@/lib/videos-types";
import ImageField from "./ImageField";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls =
  "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

export function HeroAddSlideForm({
  data,
  onChange,
  onAdded,
}: {
  data: HeroSectionData;
  onChange: (next: HeroSectionData) => void;
  onAdded?: () => void;
}) {
  const [image, setImage] = useState("/images/hero-slider/hero-hd-1.jpg");
  const [eyebrow, setEyebrow] = useState("EXECUTIVE CHEF");
  const [titleFirst, setTitleFirst] = useState("");
  const [titleHighlight, setTitleHighlight] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [ctaLabel, setCtaLabel] = useState("EXPLORE");
  const [ctaHref, setCtaHref] = useState("/about");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!image.trim()) return;
    const nextSlide = {
      id: `slide-${Date.now()}`,
      image: image.trim(),
      eyebrow: eyebrow.trim(),
      titleFirst: titleFirst.trim() || "Executive",
      titleHighlight: titleHighlight.trim() || "Excellence",
      subtitle: subtitle.trim(),
      ctaLabel: ctaLabel.trim() || "EXPLORE",
      ctaHref: ctaHref.trim() || "/about",
    };
    onChange({
      ...data,
      extraSlides: [...(data.extraSlides || []), nextSlide],
    });
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <ImageField
        label="Banner Slide Image *"
        value={image}
        aspectClass="aspect-video"
        onChange={setImage}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Eyebrow Text</label>
          <input className={inputCls} value={eyebrow} onChange={(e) => setEyebrow(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Subtitle</label>
          <input
            className={inputCls}
            value={subtitle}
            placeholder="CHEF • CREATOR • CONSULTANT"
            onChange={(e) => setSubtitle(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Title (White Part) *</label>
          <input
            required
            className={inputCls}
            value={titleFirst}
            placeholder="e.g. Culinary"
            onChange={(e) => setTitleFirst(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Title (Gold Highlight)</label>
          <input
            className={inputCls}
            value={titleHighlight}
            placeholder="e.g. Mastery"
            onChange={(e) => setTitleHighlight(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Button Label</label>
          <input className={inputCls} value={ctaLabel} onChange={(e) => setCtaLabel(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Button Link</label>
          <input className={inputCls} value={ctaHref} onChange={(e) => setCtaHref(e.target.value)} />
        </div>
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Add Banner Slide</span>
      </button>
    </form>
  );
}

export function IntroAddPortraitForm({
  data,
  onChange,
  onAdded,
}: {
  data: IntroSectionData;
  onChange: (next: IntroSectionData) => void;
  onAdded?: () => void;
}) {
  const [baseSrc, setBaseSrc] = useState("");
  const [alt, setAlt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!baseSrc.trim()) return;
    onChange({
      ...data,
      slides: [
        ...data.slides,
        {
          id: `chef-slide-${Date.now()}`,
          baseSrc: baseSrc.trim(),
          alt: alt.trim() || "Executive Chef Anand Kumar",
        },
      ],
    });
    setBaseSrc("");
    setAlt("");
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <ImageField
        label="Chef Portrait Image *"
        value={baseSrc}
        aspectClass="aspect-[3/4]"
        onChange={setBaseSrc}
      />
      <div>
        <label className={labelCls}>Portrait Caption / Alt Text</label>
        <input
          className={inputCls}
          value={alt}
          placeholder="e.g. Executive Chef Anand Kumar — Culinary Craft"
          onChange={(e) => setAlt(e.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={!baseSrc.trim()}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-40"
      >
        <Plus className="w-4 h-4" />
        <span>Add Portrait Slide</span>
      </button>
    </form>
  );
}

export function LatestWorkAddForm({
  data,
  onChange,
  onAdded,
}: {
  data: LatestWorkSectionData;
  onChange: (next: LatestWorkSectionData) => void;
  onAdded?: () => void;
}) {
  const [src, setSrc] = useState("");
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!src.trim()) return;
    onChange({
      ...data,
      items: [
        ...data.items,
        {
          id: `lw-${Date.now()}`,
          title: title.trim() || `Signature Dish #${data.items.length + 1}`,
          src: src.trim(),
        },
      ],
    });
    setSrc("");
    setTitle("");
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <ImageField
        label="Dish Photo *"
        value={src}
        aspectClass="aspect-square"
        onChange={setSrc}
      />
      <div>
        <label className={labelCls}>Dish Title *</label>
        <input
          required
          className={inputCls}
          value={title}
          placeholder="e.g. Smoked Bamboo Fish"
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={!src.trim()}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-40"
      >
        <Plus className="w-4 h-4" />
        <span>Add Latest Work Item</span>
      </button>
    </form>
  );
}

export function PlateAddSlideForm({
  data,
  onChange,
  onAdded,
}: {
  data: PlateShowcaseSectionData;
  onChange: (next: PlateShowcaseSectionData) => void;
  onAdded?: () => void;
}) {
  const [plateImage, setPlateImage] = useState("");
  const [title, setTitle] = useState("");
  const nextNumber = String(data.slides.length + 1).padStart(2, "0");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plateImage.trim()) return;
    onChange({
      ...data,
      slides: [
        ...data.slides,
        {
          id: `plate-${Date.now()}`,
          number: nextNumber,
          title: title.trim() || `Signature Plate #${nextNumber}`,
          plateImage: plateImage.trim(),
        },
      ],
    });
    setPlateImage("");
    setTitle("");
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <ImageField
        label="Plate PNG / Photo *"
        value={plateImage}
        aspectClass="aspect-square"
        onChange={setPlateImage}
      />
      <div>
        <label className={labelCls}>Plate Title *</label>
        <input
          required
          className={inputCls}
          value={title}
          placeholder="e.g. Artisan Brie & Roasted Pistachio Slate"
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={!plateImage.trim()}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-40"
      >
        <Plus className="w-4 h-4" />
        <span>Add Plate Slide</span>
      </button>
    </form>
  );
}

export function FeaturedVideoAddForm({
  data,
  onChange,
  onAdded,
}: {
  data: FeaturedVideosSectionData;
  onChange: (next: FeaturedVideosSectionData) => void;
  onAdded?: () => void;
}) {
  const [urlOrId, setUrlOrId] = useState("");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("YOUTUBE BROADCAST • CLICK TO WATCH");
  const nextEp = `Episode ${String(data.videos.length + 1).padStart(2, "0")}`;
  const videoId = urlOrId.trim() ? extractYouTubeVideoId(urlOrId) : "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoId) return;
    onChange({
      ...data,
      videos: [
        ...data.videos,
        {
          id: videoId,
          episodeLabel: nextEp,
          title: title.trim() || `CULINARY FEATURE #${data.videos.length + 1}`,
          subtitle: subtitle.trim() || "YOUTUBE BROADCAST • CLICK TO WATCH",
          thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        },
      ],
    });
    setUrlOrId("");
    setTitle("");
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>YouTube URL or Video ID *</label>
          <input
            required
            className={inputCls}
            value={urlOrId}
            placeholder="https://www.youtube.com/watch?v=..."
            onChange={(e) => setUrlOrId(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Video Title</label>
          <input
            className={inputCls}
            value={title}
            placeholder="e.g. CULINARY FEATURE #5"
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
      </div>
      <div>
        <label className={labelCls}>Subtitle</label>
        <input className={inputCls} value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
      </div>
      <button
        type="submit"
        disabled={!videoId}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-40"
      >
        <Plus className="w-4 h-4" />
        <span>Add Featured Video</span>
      </button>
    </form>
  );
}

export function WorksMarqueeAddForm({
  data,
  onChange,
  onAdded,
}: {
  data: WorksMarqueeSectionData;
  onChange: (next: WorksMarqueeSectionData) => void;
  onAdded?: () => void;
}) {
  const [src, setSrc] = useState("");
  const [alt, setAlt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!src.trim()) return;
    onChange({
      ...data,
      images: [
        {
          id: `work-${Date.now()}`,
          src: src.trim(),
          alt: alt.trim() || "Signature culinary creation by Chef Anand Kumar",
        },
        ...data.images,
      ],
    });
    setSrc("");
    setAlt("");
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <ImageField
        label="Gallery Image *"
        value={src}
        aspectClass="aspect-[3/4]"
        onChange={setSrc}
      />
      <div>
        <label className={labelCls}>Image Description / Alt Text</label>
        <input
          className={inputCls}
          value={alt}
          placeholder="e.g. Plated fine dining creation"
          onChange={(e) => setAlt(e.target.value)}
        />
      </div>
      <button
        type="submit"
        disabled={!src.trim()}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer disabled:opacity-40"
      >
        <Plus className="w-4 h-4" />
        <span>Add Gallery Image</span>
      </button>
    </form>
  );
}

export function ForkTheoryAddCardForm({
  data,
  onChange,
  onAdded,
}: {
  data: ForkTheorySectionData;
  onChange: (next: ForkTheorySectionData) => void;
  onAdded?: () => void;
}) {
  const [image, setImage] = useState("");
  const [subtitle, setSubtitle] = useState("CONSULTANCY");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ctaText, setCtaText] = useState("Learn More");
  const [ctaHref, setCtaHref] = useState("/fork-theory");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onChange({
      ...data,
      cards: [
        ...data.cards,
        {
          id: `card-${Date.now()}`,
          subtitle: subtitle.trim() || "CONSULTANCY",
          title: title.trim(),
          peekLabel: title.trim().toUpperCase(),
          description: description.trim(),
          image: image.trim() || "/images/fork-theory-slider/ft-card-1.jpg",
          ctaText: ctaText.trim() || "Learn More",
          ctaHref: ctaHref.trim() || "/fork-theory",
        },
      ],
    });
    setTitle("");
    setDescription("");
    setImage("");
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <ImageField
        label="Card Image *"
        value={image}
        aspectClass="aspect-video"
        onChange={setImage}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Eyebrow / Subtitle</label>
          <input className={inputCls} value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Card Title *</label>
          <input
            required
            className={inputCls}
            value={title}
            placeholder="e.g. Brand Strategy"
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Button Text</label>
          <input className={inputCls} value={ctaText} onChange={(e) => setCtaText(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Button Link</label>
          <input className={inputCls} value={ctaHref} onChange={(e) => setCtaHref(e.target.value)} />
        </div>
      </div>
      <div>
        <label className={labelCls}>Description</label>
        <textarea
          rows={4}
          className={inputCls}
          value={description}
          placeholder="Describe this service or capability..."
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Add Prowess Card</span>
      </button>
    </form>
  );
}

export function TimelineAddMilestoneForm({
  data,
  onChange,
  onAdded,
}: {
  data: AboutTimelineData;
  onChange: (next: AboutTimelineData) => void;
  onAdded?: () => void;
}) {
  const [period, setPeriod] = useState("");
  const [role, setRole] = useState("");
  const [organization, setOrganization] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role.trim()) return;
    onChange({
      ...data,
      milestones: [
        {
          id: `role-${Date.now()}`,
          period: period.trim() || "2026 – Present",
          role: role.trim(),
          organization: organization.trim(),
          location: location.trim(),
          description: description.trim(),
        },
        ...data.milestones,
      ],
    });
    setPeriod("");
    setRole("");
    setOrganization("");
    setLocation("");
    setDescription("");
    if (onAdded) onAdded();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Period *</label>
          <input
            required
            className={inputCls}
            value={period}
            placeholder="e.g. 2024 – Present"
            onChange={(e) => setPeriod(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Role / Designation *</label>
          <input
            required
            className={inputCls}
            value={role}
            placeholder="e.g. Executive Chef"
            onChange={(e) => setRole(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Hotel / Organization *</label>
          <input
            required
            className={inputCls}
            value={organization}
            placeholder="e.g. The George Hotel"
            onChange={(e) => setOrganization(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Location</label>
          <input
            className={inputCls}
            value={location}
            placeholder="e.g. Lagos, Nigeria"
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
      </div>
      <div>
        <label className={labelCls}>Role Description</label>
        <textarea
          rows={3}
          className={inputCls}
          value={description}
          placeholder="Key responsibilities and achievements..."
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Add Career Milestone</span>
      </button>
    </form>
  );
}
