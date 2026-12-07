"use client";

import { Plus, Trash2 } from "lucide-react";
import type { ContactPageData } from "@/lib/contact-types";

const inputCls =
  "w-full rounded-lg bg-black/50 border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/35 focus:border-gold focus:outline-none";
const labelCls =
  "block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5";

export function ContactPageHeaderAndDetailsEditor({
  data,
  onChange,
}: {
  data: ContactPageData;
  onChange: (next: ContactPageData) => void;
}) {
  const updateContact = (patch: Partial<ContactPageData["contact"]>) => {
    onChange({ ...data, contact: { ...data.contact, ...patch } });
  };

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Contact Page Header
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
              onChange={(e) =>
                updateContact({ headingHighlight: e.target.value })
              }
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Liaison Intro Text</label>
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
            <label className={labelCls}>Office Contact Name</label>
            <input
              className={inputCls}
              value={data.contact.name}
              onChange={(e) => updateContact({ name: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Building / Flat</label>
            <input
              className={inputCls}
              value={data.contact.building}
              onChange={(e) => updateContact({ building: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Street / Area</label>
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
            onChange={(e) =>
              updateContact({ confidentialityTitle: e.target.value })
            }
          />
        </div>
        <div>
          <label className={labelCls}>Confidentiality Box Body</label>
          <textarea
            rows={2}
            className={inputCls}
            value={data.contact.confidentialityBody}
            onChange={(e) =>
              updateContact({ confidentialityBody: e.target.value })
            }
          />
        </div>
      </div>
    </div>
  );
}

export function ContactPageFormEditor({
  data,
  onChange,
}: {
  data: ContactPageData;
  onChange: (next: ContactPageData) => void;
}) {
  const updateForm = (patch: Partial<ContactPageData["form"]>) => {
    onChange({ ...data, form: { ...data.form, ...patch } });
  };

  return (
    <div className="space-y-6">
      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <h3 className="text-base font-semibold text-white uppercase tracking-wider">
          Enquiry Form Text &amp; Button
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Form Heading (White)</label>
            <input
              className={inputCls}
              value={data.form.headingFirst}
              onChange={(e) => updateForm({ headingFirst: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Form Heading (Gold Italic)</label>
            <input
              className={inputCls}
              value={data.form.headingHighlight}
              onChange={(e) => updateForm({ headingHighlight: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Submit Button Label</label>
            <input
              className={inputCls}
              value={data.form.submitLabel}
              onChange={(e) => updateForm({ submitLabel: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Response SLA Footer Note</label>
            <input
              className={inputCls}
              value={data.form.footerNote}
              onChange={(e) => updateForm({ footerNote: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white uppercase tracking-wider">
            Subject / Enquiry Type Dropdown Options ({data.form.enquiryOptions.length})
          </h3>
          <button
            type="button"
            onClick={() =>
              updateForm({
                enquiryOptions: [
                  ...data.form.enquiryOptions,
                  "New Enquiry Type",
                ],
              })
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-medium cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Option
          </button>
        </div>

        <div className="space-y-2.5">
          {data.form.enquiryOptions.map((opt, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                className={inputCls}
                value={opt}
                onChange={(e) => {
                  const enquiryOptions = [...data.form.enquiryOptions];
                  enquiryOptions[idx] = e.target.value;
                  updateForm({ enquiryOptions });
                }}
              />
              {data.form.enquiryOptions.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    updateForm({
                      enquiryOptions: data.form.enquiryOptions.filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                  className="p-2.5 rounded-lg bg-red-500/15 text-red-400 hover:bg-red-500/25 cursor-pointer shrink-0"
                  aria-label="Remove option"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
