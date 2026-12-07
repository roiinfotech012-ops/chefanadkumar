"use client";

import { Plus, Trash2 } from "lucide-react";
import type {
  EnquirySectionData,
  FeaturedVideosSectionData,
  ForkTheorySectionData,
} from "@/lib/homepage-types";
import type { StoredContactInquiry } from "@/lib/db";
import ImageField from "./ImageField";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls = "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : trimmed;
}

export function FeaturedVideosEditor({
  data,
  onChange,
}: {
  data: FeaturedVideosSectionData;
  onChange: (next: FeaturedVideosSectionData) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Section Header &amp; Background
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
            <label className={labelCls}>Heading</label>
            <input
              className={inputCls}
              value={data.heading}
              onChange={(e) => onChange({ ...data, heading: e.target.value })}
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
        <ImageField
          label="Section Background Image"
          value={data.backgroundImage}
          onChange={(backgroundImage) => onChange({ ...data, backgroundImage })}
        />
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
          Featured YouTube Videos ({data.videos.length})
        </h3>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              videos: [
                ...data.videos,
                {
                  id: "UErEuY-U0k4",
                  episodeLabel: `Episode 0${data.videos.length + 1}`,
                  title: `CULINARY FEATURE #${data.videos.length + 1}`,
                  subtitle: "YOUTUBE BROADCAST • CLICK TO WATCH",
                  thumbnail: "https://img.youtube.com/vi/UErEuY-U0k4/hqdefault.jpg",
                },
              ],
            })
          }
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Video
        </button>
      </div>

      <div className="space-y-4">
        {data.videos.map((vid, idx) => (
          <div
            key={`${vid.id}-${idx}`}
            className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-white/80 uppercase">
                Video #{idx + 1}
              </span>
              {data.videos.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      videos: data.videos.filter((_, i) => i !== idx),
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
                <label className={labelCls}>YouTube Video ID or URL</label>
                <input
                  className={inputCls}
                  value={vid.id}
                  onChange={(e) => {
                    const id = extractYouTubeId(e.target.value);
                    const videos = [...data.videos];
                    videos[idx] = {
                      ...videos[idx],
                      id,
                      thumbnail: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
                    };
                    onChange({ ...data, videos });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>Episode Pill Badge</label>
                <input
                  className={inputCls}
                  value={vid.episodeLabel}
                  onChange={(e) => {
                    const videos = [...data.videos];
                    videos[idx] = { ...videos[idx], episodeLabel: e.target.value };
                    onChange({ ...data, videos });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>Card Title</label>
                <input
                  className={inputCls}
                  value={vid.title}
                  onChange={(e) => {
                    const videos = [...data.videos];
                    videos[idx] = { ...videos[idx], title: e.target.value };
                    onChange({ ...data, videos });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>Card Subtitle</label>
                <input
                  className={inputCls}
                  value={vid.subtitle}
                  onChange={(e) => {
                    const videos = [...data.videos];
                    videos[idx] = { ...videos[idx], subtitle: e.target.value };
                    onChange({ ...data, videos });
                  }}
                />
              </div>
            </div>
            <ImageField
              label="Custom Thumbnail Image (Optional Override)"
              value={vid.thumbnail}
              onChange={(thumbnail) => {
                const videos = [...data.videos];
                videos[idx] = { ...videos[idx], thumbnail };
                onChange({ ...data, videos });
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ForkTheoryEditor({
  data,
  onChange,
}: {
  data: ForkTheorySectionData;
  onChange: (next: ForkTheorySectionData) => void;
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
          Prowess / ForkTheory Cards ({data.cards.length})
        </h3>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              cards: [
                ...data.cards,
                {
                  id: `card-${Date.now()}`,
                  subtitle: "CONSULTANCY",
                  title: "New Pillar",
                  peekLabel: "NEW PILLAR",
                  description: "Describe this hospitality service...",
                  image: "/images/fork-theory-slider/ft-card-1.jpg",
                  ctaText: "Learn More",
                  ctaHref: "/contact",
                },
              ],
            })
          }
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Card
        </button>
      </div>

      <div className="space-y-5">
        {data.cards.map((card, idx) => (
          <div
            key={card.id}
            className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white uppercase">
                Card #{idx + 1}: {card.title}
              </span>
              {data.cards.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      cards: data.cards.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              )}
            </div>

            <ImageField
              label="Card Left Photo"
              value={card.image}
              onChange={(image) => {
                const cards = [...data.cards];
                cards[idx] = { ...cards[idx], image };
                onChange({ ...data, cards });
              }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className={labelCls}>Gold Subtitle</label>
                <input
                  className={inputCls}
                  value={card.subtitle}
                  onChange={(e) => {
                    const cards = [...data.cards];
                    cards[idx] = { ...cards[idx], subtitle: e.target.value };
                    onChange({ ...data, cards });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>Card Title</label>
                <input
                  className={inputCls}
                  value={card.title}
                  onChange={(e) => {
                    const cards = [...data.cards];
                    cards[idx] = { ...cards[idx], title: e.target.value };
                    onChange({ ...data, cards });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>Side Peek Label</label>
                <input
                  className={inputCls}
                  value={card.peekLabel}
                  onChange={(e) => {
                    const cards = [...data.cards];
                    cards[idx] = { ...cards[idx], peekLabel: e.target.value };
                    onChange({ ...data, cards });
                  }}
                />
              </div>
            </div>

            <div>
              <label className={labelCls}>Description</label>
              <textarea
                rows={4}
                className={inputCls}
                value={card.description}
                onChange={(e) => {
                  const cards = [...data.cards];
                  cards[idx] = { ...cards[idx], description: e.target.value };
                  onChange({ ...data, cards });
                }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>CTA Text</label>
                <input
                  className={inputCls}
                  value={card.ctaText}
                  onChange={(e) => {
                    const cards = [...data.cards];
                    cards[idx] = { ...cards[idx], ctaText: e.target.value };
                    onChange({ ...data, cards });
                  }}
                />
              </div>
              <div>
                <label className={labelCls}>CTA Link</label>
                <input
                  className={inputCls}
                  value={card.ctaHref}
                  onChange={(e) => {
                    const cards = [...data.cards];
                    cards[idx] = { ...cards[idx], ctaHref: e.target.value };
                    onChange({ ...data, cards });
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EnquiryEditor({
  data,
  onChange,
}: {
  data: EnquirySectionData;
  onChange: (next: EnquirySectionData) => void;
}) {
  const updateContact = (patch: Partial<EnquirySectionData["contact"]>) => {
    onChange({ ...data, contact: { ...data.contact, ...patch } });
  };

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Section Header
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
            <label className={labelCls}>Heading</label>
            <input
              className={inputCls}
              value={data.heading}
              onChange={(e) => onChange({ ...data, heading: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Direct Contact Details (Left Column)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Top Badge</label>
            <input
              className={inputCls}
              value={data.contact.badge}
              onChange={(e) => updateContact({ badge: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Heading (White)</label>
            <input
              className={inputCls}
              value={data.contact.headingFirst}
              onChange={(e) => updateContact({ headingFirst: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Heading (Gold Italic)</label>
            <input
              className={inputCls}
              value={data.contact.headingHighlight}
              onChange={(e) => updateContact({ headingHighlight: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Intro Description</label>
          <textarea
            rows={2}
            className={inputCls}
            value={data.contact.description}
            onChange={(e) => updateContact({ description: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Phone Number</label>
            <input
              className={inputCls}
              value={data.contact.phone}
              onChange={(e) => updateContact({ phone: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Phone Note</label>
            <input
              className={inputCls}
              value={data.contact.phoneNote}
              onChange={(e) => updateContact({ phoneNote: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Email Address</label>
            <input
              className={inputCls}
              value={data.contact.email}
              onChange={(e) => updateContact({ email: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Email Response Note</label>
            <input
              className={inputCls}
              value={data.contact.emailNote}
              onChange={(e) => updateContact({ emailNote: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Name</label>
            <input
              className={inputCls}
              value={data.contact.name}
              onChange={(e) => updateContact({ name: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Building / Suite</label>
            <input
              className={inputCls}
              value={data.contact.building}
              onChange={(e) => updateContact({ building: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Street Address</label>
            <input
              className={inputCls}
              value={data.contact.street}
              onChange={(e) => updateContact({ street: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>City</label>
            <input
              className={inputCls}
              value={data.contact.city}
              onChange={(e) => updateContact({ city: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>State</label>
            <input
              className={inputCls}
              value={data.contact.state}
              onChange={(e) => updateContact({ state: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Postal Code</label>
            <input
              className={inputCls}
              value={data.contact.postalCode}
              onChange={(e) => updateContact({ postalCode: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Country</label>
            <input
              className={inputCls}
              value={data.contact.country}
              onChange={(e) => updateContact({ country: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Confidentiality Box Title</label>
          <input
            className={inputCls}
            value={data.contact.confidentialityTitle}
            onChange={(e) => updateContact({ confidentialityTitle: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>Confidentiality Box Text</label>
          <textarea
            rows={2}
            className={inputCls}
            value={data.contact.confidentialityBody}
            onChange={(e) => updateContact({ confidentialityBody: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}

export function InquiriesViewer({
  inquiries,
}: {
  inquiries: StoredContactInquiry[];
}) {
  if (inquiries.length === 0) {
    return (
      <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 text-center text-sm text-white/60">
        No contact inquiries recorded in PostgreSQL yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {inquiries.map((inq) => (
        <div
          key={inq.id}
          className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-sm font-semibold text-white">{inq.name}</span>
              <span className="ml-2 px-2.5 py-0.5 rounded-full text-[11px] bg-gold/15 text-gold">
                {inq.enquiry_type}
              </span>
            </div>
            <span className="text-xs text-white/50">
              {new Date(inq.created_at).toLocaleString()}
            </span>
          </div>
          <div className="text-xs text-white/70 flex flex-wrap gap-4">
            <span>Email: {inq.email}</span>
            <span>Phone: {inq.phone}</span>
          </div>
          <p className="text-sm text-white/85 whitespace-pre-line pt-1">
            {inq.message}
          </p>
        </div>
      ))}
    </div>
  );
}
