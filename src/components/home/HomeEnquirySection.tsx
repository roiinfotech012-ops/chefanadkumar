"use client";

import ContactDetails from "@/components/contact/ContactDetails";
import ContactForm from "@/components/contact/ContactForm";
import {
  DEFAULT_HOMEPAGE_DATA,
  type EnquirySectionData,
} from "@/lib/homepage-types";

interface HomeEnquirySectionProps {
  data?: EnquirySectionData;
}

export default function HomeEnquirySection({
  data = DEFAULT_HOMEPAGE_DATA.enquiry,
}: HomeEnquirySectionProps) {
  return (
    <section
      id="enquiry"
      className="relative w-full py-20 sm:py-28 bg-obsidian text-ivory overflow-hidden border-t border-white/10"
      aria-label="Enquiry Form"
    >
      <div className="absolute top-1/3 right-1/4 w-[560px] h-[560px] bg-[radial-gradient(circle,rgba(200,167,107,0.08)_0%,transparent_70%)] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-14 sm:mb-18 flex flex-col items-center justify-center text-center">
          <span className="font-sans text-xs sm:text-[13px] tracking-[0.24em] text-[#DCA54C] uppercase font-semibold mb-2">
            {data.eyebrow}
          </span>
          <h2 className="text-center font-sans text-2xl sm:text-3xl lg:text-4xl font-semibold text-white uppercase tracking-[0.22em]">
            {data.heading}
          </h2>
          <div className="h-[3px] w-24 sm:w-28 bg-[#DCA54C] mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          <div className="h-full">
            <ContactDetails data={data.contact} />
          </div>

          <div className="h-full">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
