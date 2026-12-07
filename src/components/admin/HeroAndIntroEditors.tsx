"use client";

import { Plus, Trash2 } from "lucide-react";
import type { HeroSectionData, IntroSectionData } from "@/lib/homepage-types";
import ImageField from "./ImageField";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls = "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

export function HeroEditor({
  data,
  onChange,
}: {
  data: HeroSectionData;
  onChange: (next: HeroSectionData) => void;
}) {
  const extraSlides = data.extraSlides || [];

  const handleAddBannerSlide = () => {
    onChange({
      ...data,
      extraSlides: [
        ...extraSlides,
        {
          id: `hero-extra-${Date.now()}`,
          image: "/images/hero-slider/hero-hd-1.jpg",
          eyebrow: "EXECUTIVE CHEF",
          titleFirst: "Culinary",
          titleHighlight: "Excellence",
          subtitle: "CHEF • CREATOR • CONSULTANT",
          ctaLabel: "EXPLORE",
          ctaHref: "/portfolio",
        },
      ],
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-gold/10 border border-gold/30">
        <div>
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
            Hero Banner Slides ({3 + extraSlides.length} Total)
          </h3>
          <p className="text-xs text-white/70 mt-0.5">
            Click &ldquo;Upload Image&rdquo; on any slide below to replace its banner photo, or add a brand-new banner slide.
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddBannerSlide}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Banner Slide</span>
        </button>
      </div>
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Slide 1 — Main Executive Chef Banner
        </h3>
        <ImageField
          label="Slide 1 Background Image"
          value={data.slide1.image}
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
                onChange({
                  ...data,
                  slide1: { ...data.slide1, titleHighlight: e.target.value },
                })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Button Text</label>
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

      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Slide 2 — Portfolio Banner
        </h3>
        <ImageField
          label="Slide 2 Background Image"
          value={data.slide2.image}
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
                onChange({
                  ...data,
                  slide2: { ...data.slide2, titleHighlight: e.target.value },
                })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Link Label</label>
            <input
              className={inputCls}
              value={data.slide2.ctaLabel}
              onChange={(e) =>
                onChange({ ...data, slide2: { ...data.slide2, ctaLabel: e.target.value } })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Link URL</label>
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

      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white uppercase tracking-wider">
            Slide 3 — Quick Navigation Banner
          </h3>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                slide3: {
                  ...data.slide3,
                  links: [...data.slide3.links, { label: "NEW LINK", href: "/" }],
                },
              })
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Link
          </button>
        </div>

        <ImageField
          label="Slide 3 Background Image"
          value={data.slide3.image}
          onChange={(image) =>
            onChange({ ...data, slide3: { ...data.slide3, image } })
          }
        />

        <div className="space-y-3">
          {data.slide3.links.map((link, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-5">
                <label className={labelCls}>Label #{idx + 1}</label>
                <input
                  className={inputCls}
                  value={link.label}
                  onChange={(e) => {
                    const links = [...data.slide3.links];
                    links[idx] = { ...links[idx], label: e.target.value };
                    onChange({ ...data, slide3: { ...data.slide3, links } });
                  }}
                />
              </div>
              <div className="sm:col-span-6">
                <label className={labelCls}>URL</label>
                <input
                  className={inputCls}
                  value={link.href}
                  onChange={(e) => {
                    const links = [...data.slide3.links];
                    links[idx] = { ...links[idx], href: e.target.value };
                    onChange({ ...data, slide3: { ...data.slide3, links } });
                  }}
                />
              </div>
              <div className="sm:col-span-1">
                <button
                  type="button"
                  onClick={() => {
                    const links = data.slide3.links.filter((_, i) => i !== idx);
                    onChange({ ...data, slide3: { ...data.slide3, links } });
                  }}
                  className="p-2.5 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 cursor-pointer"
                  aria-label="Remove link"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {extraSlides.map((slide, idx) => (
        <div
          key={slide.id}
          className="p-5 rounded-2xl bg-white/[0.03] border border-gold/25 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white uppercase tracking-wider">
              Slide {idx + 4} — Custom Banner Slide
            </h3>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...data,
                  extraSlides: extraSlides.filter((_, i) => i !== idx),
                })
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-xs text-red-300 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Slide</span>
            </button>
          </div>

          <ImageField
            label={`Slide ${idx + 4} Background Image`}
            value={slide.image}
            onChange={(image) => {
              const next = [...extraSlides];
              next[idx] = { ...next[idx], image };
              onChange({ ...data, extraSlides: next });
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Eyebrow Text (Optional)</label>
              <input
                className={inputCls}
                value={slide.eyebrow}
                onChange={(e) => {
                  const next = [...extraSlides];
                  next[idx] = { ...next[idx], eyebrow: e.target.value };
                  onChange({ ...data, extraSlides: next });
                }}
              />
            </div>
            <div>
              <label className={labelCls}>Subtitle (Optional)</label>
              <input
                className={inputCls}
                value={slide.subtitle}
                onChange={(e) => {
                  const next = [...extraSlides];
                  next[idx] = { ...next[idx], subtitle: e.target.value };
                  onChange({ ...data, extraSlides: next });
                }}
              />
            </div>
            <div>
              <label className={labelCls}>Title (White Part)</label>
              <input
                className={inputCls}
                value={slide.titleFirst}
                onChange={(e) => {
                  const next = [...extraSlides];
                  next[idx] = { ...next[idx], titleFirst: e.target.value };
                  onChange({ ...data, extraSlides: next });
                }}
              />
            </div>
            <div>
              <label className={labelCls}>Title (Gold Highlight)</label>
              <input
                className={inputCls}
                value={slide.titleHighlight}
                onChange={(e) => {
                  const next = [...extraSlides];
                  next[idx] = { ...next[idx], titleHighlight: e.target.value };
                  onChange({ ...data, extraSlides: next });
                }}
              />
            </div>
            <div>
              <label className={labelCls}>Button Text (Optional)</label>
              <input
                className={inputCls}
                value={slide.ctaLabel}
                onChange={(e) => {
                  const next = [...extraSlides];
                  next[idx] = { ...next[idx], ctaLabel: e.target.value };
                  onChange({ ...data, extraSlides: next });
                }}
              />
            </div>
            <div>
              <label className={labelCls}>Button Link</label>
              <input
                className={inputCls}
                value={slide.ctaHref}
                onChange={(e) => {
                  const next = [...extraSlides];
                  next[idx] = { ...next[idx], ctaHref: e.target.value };
                  onChange({ ...data, extraSlides: next });
                }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function IntroEditor({
  data,
  onChange,
}: {
  data: IntroSectionData;
  onChange: (next: IntroSectionData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          About Me Text &amp; Button
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Heading (White)</label>
            <input
              className={inputCls}
              value={data.headingFirst}
              onChange={(e) => onChange({ ...data, headingFirst: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Heading (Gold)</label>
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
          <label className={labelCls}>Bio Paragraph</label>
          <textarea
            rows={5}
            className={inputCls}
            value={data.body}
            onChange={(e) => onChange({ ...data, body: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>CTA Button Label</label>
            <input
              className={inputCls}
              value={data.ctaLabel}
              onChange={(e) => onChange({ ...data, ctaLabel: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>CTA Button Link</label>
            <input
              className={inputCls}
              value={data.ctaHref}
              onChange={(e) => onChange({ ...data, ctaHref: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white uppercase tracking-wider">
            Chef Portrait Slides ({data.slides.length})
          </h3>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                slides: [
                  ...data.slides,
                  {
                    id: `chef-slide-${Date.now()}`,
                    baseSrc: "/images/about-chef-hd-1.png",
                    alt: "Executive Chef Anand Kumar",
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Portrait
          </button>
        </div>

        <div className="space-y-4">
          {data.slides.map((slide, idx) => (
            <div
              key={slide.id}
              className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/80 uppercase">
                  Portrait #{idx + 1}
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
              <ImageField
                label="Portrait Image"
                value={slide.baseSrc}
                aspectClass="aspect-[4/5]"
                onChange={(baseSrc) => {
                  const slides = [...data.slides];
                  slides[idx] = { ...slides[idx], baseSrc };
                  onChange({ ...data, slides });
                }}
              />
              <div>
                <label className={labelCls}>Alt Text</label>
                <input
                  className={inputCls}
                  value={slide.alt}
                  onChange={(e) => {
                    const slides = [...data.slides];
                    slides[idx] = { ...slides[idx], alt: e.target.value };
                    onChange({ ...data, slides });
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
