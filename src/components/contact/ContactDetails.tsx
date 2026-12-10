import { Phone, Mail, MapPin, ShieldCheck, Compass } from "lucide-react";
import {
  DEFAULT_HOMEPAGE_DATA,
  type EnquiryContactDetailsData,
} from "@/lib/homepage-types";

interface ContactDetailsProps {
  data?: EnquiryContactDetailsData;
}

export default function ContactDetails({
  data = DEFAULT_HOMEPAGE_DATA.enquiry.contact,
}: ContactDetailsProps) {
  return (
    <div className="h-full flex flex-col justify-between gap-6">
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs uppercase tracking-widest mb-4">
          <Compass className="w-3.5 h-3.5" />
          <span>{data.badge}</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl text-ivory-light font-light uppercase tracking-tight">
          {data.headingFirst}{" "}
          <span className="italic text-gold font-normal">
            {data.headingHighlight}
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base text-ivory/70 leading-relaxed font-light mt-3">
          {data.description}
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors">
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <span className="font-sans text-[11px] uppercase tracking-widest text-gold block font-semibold">
              Telephone
            </span>
            <a
              href={`tel:${data.phone.replace(/\s+/g, "")}`}
              className="font-serif text-xl sm:text-2xl text-ivory-light hover:text-gold transition-colors block mt-0.5"
            >
              {data.phone}
            </a>
            <span className="text-xs text-ivory/50 font-sans block mt-1">
              Note: {data.phoneNote}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors">
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <span className="font-sans text-[11px] uppercase tracking-widest text-gold block font-semibold">
              Email Correspondence
            </span>
            <a
              href={`mailto:${data.email}`}
              className="font-serif text-xl sm:text-2xl text-ivory-light hover:text-gold transition-colors block mt-0.5 break-all"
            >
              {data.email}
            </a>
            <span className="text-xs text-ivory/50 font-sans block mt-1">
              Response SLA: {data.emailNote}
            </span>
          </div>
        </div>

        <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors">
          <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="text-sm font-sans space-y-1">
            <span className="font-sans text-[11px] uppercase tracking-widest text-gold block font-semibold">
              Office &amp; Studio
            </span>
            <p className="font-medium text-ivory-light text-base">{data.name}</p>
            {data.building?.trim() ? (
              <p className="text-ivory/70">{data.building}</p>
            ) : null}
            {data.street?.trim() ? (
              <p className="text-ivory/70">{data.street}</p>
            ) : null}
            <p className="text-ivory/70">
              {data.city}, {data.state} {data.postalCode}, {data.country}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-gold/5 border border-gold/20 space-y-2">
        <div className="flex items-center gap-2 text-gold">
          <ShieldCheck className="w-4 h-4" />
          <span className="font-sans text-xs uppercase tracking-widest font-semibold">
            {data.confidentialityTitle}
          </span>
        </div>
        <p className="text-xs font-sans text-ivory/70 leading-relaxed">
          {data.confidentialityBody}
        </p>
      </div>
    </div>
  );
}
