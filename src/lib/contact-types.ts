import {
  DEFAULT_HOMEPAGE_DATA,
  type EnquiryContactDetailsData,
} from "./homepage-types";

export interface ContactFormConfig {
  headingFirst: string;
  headingHighlight: string;
  submitLabel: string;
  footerNote: string;
  enquiryOptions: string[];
}

export interface ContactPageData {
  eyebrow: string;
  titleFirst: string;
  titleHighlight: string;
  subheading: string;
  contact: EnquiryContactDetailsData;
  form: ContactFormConfig;
}

export const DEFAULT_CONTACT_PAGE_DATA: ContactPageData = {
  eyebrow: "Start A Dialogue",
  titleFirst: "Let's Start A",
  titleHighlight: "Conversation",
  subheading:
    "Whether launching a concept from inception or elevating an established five-star dining destination, culinary excellence begins here.",
  contact: DEFAULT_HOMEPAGE_DATA.enquiry.contact,
  form: {
    headingFirst: "Send an",
    headingHighlight: "Enquiry",
    submitLabel: "Send Message",
    footerNote: "Responses typically provided within 72 business hours.",
    enquiryOptions: [
      "Restaurant & Hospitality Consulting (ForkTheory)",
      "Culinary Collaborations & Guest Pop-ups",
      "Kitchen Architecture & Menu Engineering",
      "Team Training & Brigade Hiring",
      "General Enquiries",
    ],
  },
};
