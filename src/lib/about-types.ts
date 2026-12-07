import { aboutContent, careerData } from "./content";

export interface AboutHeroData {
  subheading: string;
  titleFirst: string;
  titleHighlight: string;
  description: string;
  portrait: string;
  portraitName: string;
  portraitRole: string;
}

export interface AboutBiographyData {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  quoteAttribution: string;
  editorialImage: string;
  editorialCaption: string;
}

export interface CareerMilestoneData {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  description: string;
}

export interface AboutTimelineData {
  eyebrow: string;
  headingFirst: string;
  headingHighlight: string;
  subtitle: string;
  milestones: CareerMilestoneData[];
}

export interface AboutPhilosophyData {
  eyebrow: string;
  heading: string;
  mantraEyebrow: string;
  mantra: string;
  mantraDescription: string;
  pillarsHeading: string;
  pillars: string[];
  ctaHeading: string;
  ctaSubtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface AboutPageData {
  hero: AboutHeroData;
  biography: AboutBiographyData;
  timeline: AboutTimelineData;
  philosophy: AboutPhilosophyData;
}

const CLEAN_WORKSTYLE_PILLARS: string[] = [
  "Hands-on culinary leadership that leads by example during busy services, pre-openings, and VIP banquets.",
  "People-first mentorship focused on developing young chefs and empowering future executive culinary leaders.",
  "Process-driven kitchen operations with strict discipline in food safety, cost control, and sustainability.",
  "Pre-opening systems architecture built on clear communication channels and accountability at every station.",
  "Creative menu engineering that blends regional heritage ingredients with contemporary global gastronomy.",
  "Positive, respectful, and collaborative brigade culture that stays calm and solution-oriented under pressure.",
  "Lifelong culinary curiosity through international travel, industry forums, cooking demonstrations, and media.",
  "Guest-centric dining craftsmanship designed to create lasting emotional memories beyond the plate.",
];

export const DEFAULT_ABOUT_DATA: AboutPageData = {
  hero: {
    subheading: aboutContent.hero.subheading || "Passion. Leadership. Global Excellence.",
    titleFirst: "The Man Behind",
    titleHighlight: "The Craft",
    description:
      "Executive Chef Anand Kumar brings over two decades of culinary mastery, pre-opening experience, and international hotel kitchen leadership to modern gastronomy.",
    portrait: aboutContent.hero.portrait || "/images/original/chef/about2.jpg",
    portraitName: "Chef Anand Kumar",
    portraitRole: "Executive Chef • International Hospitality",
  },
  biography: {
    eyebrow: "Authentic Biography",
    heading: aboutContent.biography.heading || "A LIFE DEDICATED TO CULINARY EXCELLENCE",
    paragraphs: aboutContent.biography.paragraphs,
    quoteAttribution: "— Executive Chef Anand Kumar",
    editorialImage: "/images/original/fullwidth/model3.jpg",
    editorialCaption: "Culinary Craftsmanship • Global Kitchen Operations",
  },
  timeline: {
    eyebrow: "Professional Milestones",
    headingFirst: "Career",
    headingHighlight: "Progression",
    subtitle:
      "Two decades of culinary leadership, pre-opening hotel launches, brigade mentorship, and five-star luxury directorship across five global regions.",
    milestones: careerData.map((m, idx) => ({
      id: `milestone-${idx + 1}`,
      period: m.period,
      role: m.role,
      organization: m.organization,
      location: m.location,
      description: m.description,
    })),
  },
  philosophy: {
    eyebrow: "Kitchen Leadership & Operations",
    heading: aboutContent.workStyle.heading || "THE PHILOSOPHY OF LEADERSHIP",
    mantraEyebrow: "Leadership Core Belief",
    mantra:
      aboutContent.workStyle.mantra ||
      "CARE FOR THE TEAM SO THEY CAN BE THEIR BEST.",
    mantraDescription:
      "With more than two decades in luxury hospitality across India, the Maldives, Tanzania, the UAE, and Nigeria, Chef Anand balances culinary creativity with unwavering operational discipline. A successful kitchen is not driven by one chef alone, but by an empowered brigade striving towards a shared standard of excellence.",
    pillarsHeading: "Foundations of My Work Style",
    pillars: CLEAN_WORKSTYLE_PILLARS,
    ctaHeading: "Seeking Executive Culinary Leadership or Advisory?",
    ctaSubtitle:
      "Collaborate on hotel pre-openings, menu revamps, or brigade training.",
    ctaLabel: "Connect With Chef Anand",
    ctaHref: "/contact",
  },
};
