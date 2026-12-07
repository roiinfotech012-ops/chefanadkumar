"use client";

import { Plus, Trash2 } from "lucide-react";
import type {
  CategoryShowcaseItem,
  LatestWorkSectionData,
  PlateShowcaseSectionData,
  WorksMarqueeSectionData,
} from "@/lib/homepage-types";
import ImageField from "./ImageField";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls = "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

export function CategoriesEditor({
  items,
  onChange,
}: {
  items: CategoryShowcaseItem[];
  onChange: (next: CategoryShowcaseItem[]) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-white/70">
          Edit the 4 culinary category cards and their 4 split dish photos.
        </p>
        <button
          type="button"
          onClick={() =>
            onChange([
              ...items,
              {
                id: `cat-${Date.now()}`,
                title: "NEW CATEGORY",
                coverSrc: "/images/home-categories/signature-dishes.jpg",
                trackingClass: "tracking-[0.2em]",
                splitImages: [
                  "/images/home-categories/signature/sig-1.jpg",
                  "/images/home-categories/signature/sig-2.jpg",
                  "/images/home-categories/signature/sig-3.jpg",
                  "/images/home-categories/signature/sig-4.jpg",
                ],
              },
            ])
          }
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Category
        </button>
      </div>

      {items.map((cat, idx) => (
        <div
          key={cat.id}
          className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white uppercase tracking-wider">
              Category #{idx + 1}: {cat.title}
            </h3>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Remove
              </button>
            )}
          </div>

          <div>
            <label className={labelCls}>Category Title</label>
            <input
              className={inputCls}
              value={cat.title}
              onChange={(e) => {
                const next = [...items];
                next[idx] = { ...next[idx], title: e.target.value };
                onChange(next);
              }}
            />
          </div>

          <ImageField
            label="Category Cover Image"
            value={cat.coverSrc}
            aspectClass="aspect-square"
            onChange={(coverSrc) => {
              const next = [...items];
              next[idx] = { ...next[idx], coverSrc };
              onChange(next);
            }}
          />

          <div className="pt-3 border-t border-white/10 space-y-4">
            <span className="block text-xs font-semibold uppercase tracking-wider text-white/75">
              4 Split Dish Images (Shown When Category Expands)
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cat.splitImages.map((imgUrl, sIdx) => (
                <div
                  key={sIdx}
                  className="p-3 rounded-xl bg-black/40 border border-white/10"
                >
                  <ImageField
                    label={`Split Dish #${sIdx + 1}`}
                    value={imgUrl}
                    aspectClass="aspect-square"
                    onChange={(newUrl) => {
                      const next = [...items];
                      const splitImages = [...next[idx].splitImages];
                      splitImages[sIdx] = newUrl;
                      next[idx] = { ...next[idx], splitImages };
                      onChange(next);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function LatestWorkEditor({
  data,
  onChange,
}: {
  data: LatestWorkSectionData;
  onChange: (next: LatestWorkSectionData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
        <label className={labelCls}>Section Heading</label>
        <input
          className={inputCls}
          value={data.heading}
          onChange={(e) => onChange({ ...data, heading: e.target.value })}
        />
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
          Coverflow Cards ({data.items.length})
        </h3>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              items: [
                ...data.items,
                {
                  id: `lw-${Date.now()}`,
                  title: "New Dish",
                  src: "/images/latest-work/latest-hd-1.jpg",
                },
              ],
            })
          }
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Card
        </button>
      </div>

      <div className="space-y-4">
        {data.items.map((item, idx) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white/80 uppercase">
                Card #{idx + 1}
              </span>
              {data.items.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      items: data.items.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              )}
            </div>
            <div>
              <label className={labelCls}>Dish Title / Alt Text</label>
              <input
                className={inputCls}
                value={item.title}
                onChange={(e) => {
                  const items = [...data.items];
                  items[idx] = { ...items[idx], title: e.target.value };
                  onChange({ ...data, items });
                }}
              />
            </div>
            <ImageField
              label="Card Image"
              value={item.src}
              aspectClass="aspect-[4/5]"
              onChange={(src) => {
                const items = [...data.items];
                items[idx] = { ...items[idx], src };
                onChange({ ...data, items });
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function PlateShowcaseEditor({
  data,
  onChange,
}: {
  data: PlateShowcaseSectionData;
  onChange: (next: PlateShowcaseSectionData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
        <ImageField
          label="Stage Background Image"
          value={data.backgroundImage}
          onChange={(backgroundImage) => onChange({ ...data, backgroundImage })}
        />
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
          Rotating Plate PNGs ({data.slides.length})
        </h3>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              slides: [
                ...data.slides,
                {
                  id: `plate-${Date.now()}`,
                  number: `0${data.slides.length + 1}`,
                  title: "New Signature Plate",
                  plateImage: "/images/plate-slider/plate-hd-1.png",
                },
              ],
            })
          }
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Plate
        </button>
      </div>

      <div className="space-y-4">
        {data.slides.map((slide, idx) => (
          <div
            key={slide.id}
            className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white/80 uppercase">
                Plate #{idx + 1}
              </span>
              {data.slides.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      slides: data.slides.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className={labelCls}>Number</label>
                <input
                  className={inputCls}
                  value={slide.number}
                  onChange={(e) => {
                    const slides = [...data.slides];
                    slides[idx] = { ...slides[idx], number: e.target.value };
                    onChange({ ...data, slides });
                  }}
                />
              </div>
              <div className="sm:col-span-3">
                <label className={labelCls}>Plate Title / Alt</label>
                <input
                  className={inputCls}
                  value={slide.title}
                  onChange={(e) => {
                    const slides = [...data.slides];
                    slides[idx] = { ...slides[idx], title: e.target.value };
                    onChange({ ...data, slides });
                  }}
                />
              </div>
            </div>
            <ImageField
              label="Plate Image (Transparent PNG recommended)"
              value={slide.plateImage}
              aspectClass="aspect-square"
              onChange={(plateImage) => {
                const slides = [...data.slides];
                slides[idx] = { ...slides[idx], plateImage };
                onChange({ ...data, slides });
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function WorksMarqueeEditor({
  data,
  onChange,
}: {
  data: WorksMarqueeSectionData;
  onChange: (next: WorksMarqueeSectionData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10">
        <label className={labelCls}>Section Heading</label>
        <input
          className={inputCls}
          value={data.heading}
          onChange={(e) => onChange({ ...data, heading: e.target.value })}
        />
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
          Works Marquee Photos ({data.images.length})
        </h3>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              images: [
                ...data.images,
                {
                  id: `work-${Date.now()}`,
                  src: "/images/works-marquee/work-1.jpg",
                  alt: "Culinary creation by Chef Anand Kumar",
                },
              ],
            })
          }
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Photo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.images.map((item, idx) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white/80 uppercase">
                Image #{idx + 1}
              </span>
              {data.images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      images: data.images.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              )}
            </div>
            <ImageField
              label="Photo"
              value={item.src}
              aspectClass="aspect-[4/5]"
              onChange={(src) => {
                const images = [...data.images];
                images[idx] = { ...images[idx], src };
                onChange({ ...data, images });
              }}
            />
            <div>
              <label className={labelCls}>Alt Description</label>
              <input
                className={inputCls}
                value={item.alt}
                onChange={(e) => {
                  const images = [...data.images];
                  images[idx] = { ...images[idx], alt: e.target.value };
                  onChange({ ...data, images });
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
