"use client";

import { Plus, Trash2 } from "lucide-react";
import type {
  AboutBiographyData,
  AboutHeroData,
  AboutPhilosophyData,
  AboutTimelineData,
} from "@/lib/about-types";
import ImageField from "./ImageField";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls = "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

export function AboutHeroEditor({
  data,
  onChange,
}: {
  data: AboutHeroData;
  onChange: (next: AboutHeroData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          About Us — Editorial Hero &amp; Portrait
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelCls}>Eyebrow Subheading</label>
            <input
              className={inputCls}
              value={data.subheading}
              onChange={(e) => onChange({ ...data, subheading: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Main Heading (White)</label>
            <input
              className={inputCls}
              value={data.titleFirst}
              onChange={(e) => onChange({ ...data, titleFirst: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Main Heading (Gold Italic)</label>
            <input
              className={inputCls}
              value={data.titleHighlight}
              onChange={(e) => onChange({ ...data, titleHighlight: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Intro Description</label>
          <textarea
            rows={3}
            className={inputCls}
            value={data.description}
            onChange={(e) => onChange({ ...data, description: e.target.value })}
          />
        </div>

        <ImageField
          label="Chef Hero Portrait Image"
          value={data.portrait}
          aspectClass="aspect-[3/4]"
          onChange={(portrait) => onChange({ ...data, portrait })}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Portrait Caption Name</label>
            <input
              className={inputCls}
              value={data.portraitName}
              onChange={(e) => onChange({ ...data, portraitName: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Portrait Caption Subtitle</label>
            <input
              className={inputCls}
              value={data.portraitRole}
              onChange={(e) => onChange({ ...data, portraitRole: e.target.value })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AboutBiographyEditor({
  data,
  onChange,
}: {
  data: AboutBiographyData;
  onChange: (next: AboutBiographyData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Biography Header &amp; Editorial Banner
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Eyebrow</label>
            <input
              className={inputCls}
              value={data.eyebrow}
              onChange={(e) => onChange({ ...data, eyebrow: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Quote Attribution</label>
            <input
              className={inputCls}
              value={data.quoteAttribution}
              onChange={(e) => onChange({ ...data, quoteAttribution: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Section Heading</label>
            <input
              className={inputCls}
              value={data.heading}
              onChange={(e) => onChange({ ...data, heading: e.target.value })}
            />
          </div>
        </div>

        <ImageField
          label="Full-Width Editorial Banner Image"
          value={data.editorialImage}
          onChange={(editorialImage) => onChange({ ...data, editorialImage })}
        />

        <div>
          <label className={labelCls}>Editorial Image Caption</label>
          <input
            className={inputCls}
            value={data.editorialCaption}
            onChange={(e) => onChange({ ...data, editorialCaption: e.target.value })}
          />
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white uppercase tracking-wider">
            Biography Paragraphs ({data.paragraphs.length})
          </h3>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                paragraphs: [...data.paragraphs, "New biography paragraph..."],
              })
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Paragraph
          </button>
        </div>

        <div className="space-y-3">
          {data.paragraphs.map((para, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-black/40 border border-white/10 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white/75 uppercase">
                  Paragraph #{idx + 1}
                </span>
                {data.paragraphs.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        paragraphs: data.paragraphs.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                )}
              </div>
              <textarea
                rows={3}
                className={inputCls}
                value={para}
                onChange={(e) => {
                  const paragraphs = [...data.paragraphs];
                  paragraphs[idx] = e.target.value;
                  onChange({ ...data, paragraphs });
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutTimelineEditor({
  data,
  onChange,
}: {
  data: AboutTimelineData;
  onChange: (next: AboutTimelineData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Timeline Section Header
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
            <label className={labelCls}>Heading (White)</label>
            <input
              className={inputCls}
              value={data.headingFirst}
              onChange={(e) => onChange({ ...data, headingFirst: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Heading (Gold Italic)</label>
            <input
              className={inputCls}
              value={data.headingHighlight}
              onChange={(e) => onChange({ ...data, headingHighlight: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>Subtitle</label>
          <textarea
            rows={2}
            className={inputCls}
            value={data.subtitle}
            onChange={(e) => onChange({ ...data, subtitle: e.target.value })}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
          Career Milestones ({data.milestones.length})
        </h3>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              milestones: [
                ...data.milestones,
                {
                  id: `milestone-${Date.now()}`,
                  period: "2026 - Present",
                  role: "Executive Chef",
                  organization: "Hotel / Resort Name",
                  location: "City, Country",
                  description: "Describe this milestone...",
                },
              ],
            })
          }
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Milestone
        </button>
      </div>

      <div className="space-y-4">
        {data.milestones.map((m, idx) => (
          <div
            key={m.id}
            className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white/80 uppercase">
                Milestone #{idx + 1}: {m.organization}
              </span>
              {data.milestones.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      milestones: data.milestones.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Period</label>
                <input
                  className={inputCls}
                  value={m.period}
                  onChange={(e) => {
                    const milestones = [...data.milestones];
                    milestones[idx] = { ...milestones[idx], period: e.target.value };
                    onChange({ ...data, milestones });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>Location</label>
                <input
                  className={inputCls}
                  value={m.location}
                  onChange={(e) => {
                    const milestones = [...data.milestones];
                    milestones[idx] = { ...milestones[idx], location: e.target.value };
                    onChange({ ...data, milestones });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>Role / Title</label>
                <input
                  className={inputCls}
                  value={m.role}
                  onChange={(e) => {
                    const milestones = [...data.milestones];
                    milestones[idx] = { ...milestones[idx], role: e.target.value };
                    onChange({ ...data, milestones });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>Organization / Hotel</label>
                <input
                  className={inputCls}
                  value={m.organization}
                  onChange={(e) => {
                    const milestones = [...data.milestones];
                    milestones[idx] = {
                      ...milestones[idx],
                      organization: e.target.value,
                    };
                    onChange({ ...data, milestones });
                  }}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Description</label>
              <textarea
                rows={3}
                className={inputCls}
                value={m.description}
                onChange={(e) => {
                  const milestones = [...data.milestones];
                  milestones[idx] = { ...milestones[idx], description: e.target.value };
                  onChange({ ...data, milestones });
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutPhilosophyEditor({
  data,
  onChange,
}: {
  data: AboutPhilosophyData;
  onChange: (next: AboutPhilosophyData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Leadership Philosophy &amp; Mantra Banner
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Section Eyebrow</label>
            <input
              className={inputCls}
              value={data.eyebrow}
              onChange={(e) => onChange({ ...data, eyebrow: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Mantra Eyebrow</label>
            <input
              className={inputCls}
              value={data.mantraEyebrow}
              onChange={(e) => onChange({ ...data, mantraEyebrow: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Section Heading</label>
            <input
              className={inputCls}
              value={data.heading}
              onChange={(e) => onChange({ ...data, heading: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Leadership Mantra Quote</label>
            <input
              className={inputCls}
              value={data.mantra}
              onChange={(e) => onChange({ ...data, mantra: e.target.value })}
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>Mantra Supporting Paragraph</label>
          <textarea
            rows={3}
            className={inputCls}
            value={data.mantraDescription}
            onChange={(e) => onChange({ ...data, mantraDescription: e.target.value })}
          />
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <label className={labelCls}>Work Style Pillars Heading</label>
            <input
              className={inputCls}
              value={data.pillarsHeading}
              onChange={(e) => onChange({ ...data, pillarsHeading: e.target.value })}
            />
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                pillars: [...data.pillars, "New culinary leadership pillar..."],
              })
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer self-end"
          >
            <Plus className="w-3.5 h-3.5" /> Add Pillar
          </button>
        </div>

        <div className="space-y-2.5">
          {data.pillars.map((pillar, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                className={inputCls}
                value={pillar}
                onChange={(e) => {
                  const pillars = [...data.pillars];
                  pillars[idx] = e.target.value;
                  onChange({ ...data, pillars });
                }}
              />
              {data.pillars.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      pillars: data.pillars.filter((_, i) => i !== idx),
                    })
                  }
                  className="p-2.5 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 cursor-pointer shrink-0"
                  aria-label="Remove pillar"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Bottom Consultation CTA Bar
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelCls}>CTA Heading</label>
            <input
              className={inputCls}
              value={data.ctaHeading}
              onChange={(e) => onChange({ ...data, ctaHeading: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>CTA Subtitle</label>
            <input
              className={inputCls}
              value={data.ctaSubtitle}
              onChange={(e) => onChange({ ...data, ctaSubtitle: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Button Text</label>
            <input
              className={inputCls}
              value={data.ctaLabel}
              onChange={(e) => onChange({ ...data, ctaLabel: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Button Link</label>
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
