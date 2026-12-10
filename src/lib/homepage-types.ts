export interface HeroMenuLink {
  label: string;
  href: string;
}

export interface HeroExtraSlide {
  id: string;
  image: string;
  eyebrow: string;
  titleFirst: string;
  titleHighlight: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface HeroSectionData {
  slide1: {
    image: string;
    eyebrow: string;
    titleFirst: string;
    titleHighlight: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
  };
  slide2: {
    image: string;
    titleFirst: string;
    titleHighlight: string;
    ctaLabel: string;
    ctaHref: string;
  };
  slide3: {
    image: string;
    links: HeroMenuLink[];
  };
  extraSlides?: HeroExtraSlide[];
}

export interface IntroChefSlide {
  id: string;
  baseSrc: string;
  alt: string;
}

export interface IntroSectionData {
  headingFirst: string;
  headingHighlight: string;
  subheadingLine1: string;
  subheadingLine2: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  slides: IntroChefSlide[];
}

export interface CategoryShowcaseItem {
  id: string;
  title: string;
  coverSrc: string;
  trackingClass: string;
  splitImages: string[];
}

export interface LatestWorkCard {
  id: string;
  title: string;
  src: string;
}

export interface LatestWorkSectionData {
  heading: string;
  items: LatestWorkCard[];
}

export interface PlateShowcaseItem {
  id: string;
  number: string;
  title: string;
  plateImage: string;
}

export interface PlateShowcaseSectionData {
  backgroundImage: string;
  slides: PlateShowcaseItem[];
}

export interface FeaturedVideoCard {
  id: string;
  episodeLabel: string;
  title: string;
  subtitle: string;
  thumbnail: string;
}

export interface FeaturedVideosSectionData {
  eyebrow: string;
  heading: string;
  backgroundImage: string;
  ctaLabel: string;
  ctaHref: string;
  videos: FeaturedVideoCard[];
}

export interface WorksMarqueeItem {
  id: string;
  src: string;
  alt: string;
}

export interface WorksMarqueeSectionData {
  heading: string;
  images: WorksMarqueeItem[];
}

export interface ForkTheoryCardData {
  id: string;
  subtitle: string;
  title: string;
  peekLabel: string;
  description: string;
  image: string;
  ctaText: string;
  ctaHref: string;
}

export interface ForkTheorySectionData {
  heading: string;
  cards: ForkTheoryCardData[];
}

export interface EnquiryContactDetailsData {
  badge: string;
  headingFirst: string;
  headingHighlight: string;
  description: string;
  name: string;
  phone: string;
  phoneNote: string;
  email: string;
  emailNote: string;
  building: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  confidentialityTitle: string;
  confidentialityBody: string;
}

export interface EnquirySectionData {
  eyebrow: string;
  heading: string;
  contact: EnquiryContactDetailsData;
}

export interface HomepageData {
  hero: HeroSectionData;
  intro: IntroSectionData;
  featuredCategories: CategoryShowcaseItem[];
  latestWork: LatestWorkSectionData;
  plateShowcase: PlateShowcaseSectionData;
  featuredVideos: FeaturedVideosSectionData;
  worksMarquee: WorksMarqueeSectionData;
  forkTheory: ForkTheorySectionData;
  enquiry: EnquirySectionData;
}

export const DEFAULT_HOMEPAGE_DATA: HomepageData = {
  hero: {
    slide1: {
      image: "/images/hero-slider/hero-hd-1.jpg",
      eyebrow: "EXECUTIVE CHEF",
      titleFirst: "Anand",
      titleHighlight: "Kumar",
      subtitle: "CHEF • CREATOR • CONSULTANT",
      ctaLabel: "EXPLORE",
      ctaHref: "/about",
    },
    slide2: {
      image: "/images/hero-slider/hero-hd-2.jpg",
      titleFirst: "Executive",
      titleHighlight: "Chef",
      ctaLabel: "EXPLORE PORTFOLIO",
      ctaHref: "/portfolio",
    },
    slide3: {
      image: "/images/hero-slider/hero-hd-3.jpg",
      links: [
        { label: "ABOUT", href: "/about" },
        { label: "PORTFOLIO", href: "/portfolio" },
        { label: "RECIPES", href: "/recipes" },
        { label: "VIDEO ARCHIVE", href: "/video-archive" },
      ],
    },
  },
  intro: {
    headingFirst: "About",
    headingHighlight: "Me",
    subheadingLine1: "Anand Kumar: A Culinary Journey of Passion,",
    subheadingLine2: "Leadership, and Global Excellence",
    body: "Every chef has a story, but some journeys are defined not only by the dishes they create but by the lives they inspire, the teams they build, and the cultures they embrace. My journey in the culinary world is one such story—a journey that began with a dream and evolved into a lifelong pursuit of excellence. Born with a passion for food and hospitality, I laid the foundation of my career at the prestigious Institute of Hotel Management, Catering Technology & Applied Nutrition in Kolkata.",
    ctaLabel: "VIEW PERSONAL BLOG",
    ctaHref: "/blog",
    slides: [
      {
        id: "chef-slide-1",
        baseSrc: "/images/about-chef-hd-1.png",
        alt: "Executive Chef Anand Kumar — Culinary Mastery",
      },
      {
        id: "chef-slide-2",
        baseSrc: "/images/about-chef-hd-2.png",
        alt: "Executive Chef Anand Kumar — Hospitality Leadership",
      },
      {
        id: "chef-slide-3",
        baseSrc: "/images/about-chef-hd-3.png",
        alt: "Executive Chef Anand Kumar — Global Gastronomy",
      },
    ],
  },
  featuredCategories: [
    {
      id: "signature-dishes",
      title: "SIGNATURE DISHES",
      coverSrc: "/images/home-categories/signature-dishes.jpg",
      trackingClass: "tracking-[0.18em]",
      splitImages: [
        "/images/home-categories/signature/sig-1.jpg",
        "/images/home-categories/signature/sig-2.jpg",
        "/images/home-categories/signature/sig-3.jpg",
        "/images/home-categories/signature/sig-4.jpg",
      ],
    },
    {
      id: "brunch",
      title: "BRUNCH",
      coverSrc: "/images/home-categories/brunch.jpg",
      trackingClass: "tracking-[0.28em]",
      splitImages: [
        "/images/home-categories/brunch/brunch-1.jpg",
        "/images/home-categories/brunch/brunch-2.jpg",
        "/images/home-categories/brunch/brunch-3.jpg",
        "/images/home-categories/brunch/brunch-4.jpg",
      ],
    },
    {
      id: "dessert",
      title: "DESSERT",
      coverSrc: "/images/home-categories/dessert.jpg",
      trackingClass: "tracking-[0.28em]",
      splitImages: [
        "/images/home-categories/dessert/dessert-1.jpg",
        "/images/home-categories/dessert/dessert-2.jpg",
        "/images/home-categories/dessert/dessert-3.jpg",
        "/images/home-categories/dessert/dessert-4.jpg",
      ],
    },
    {
      id: "oktoberfest",
      title: "OKTOBERFEST",
      coverSrc: "/images/home-categories/oktoberfest.jpg",
      trackingClass: "tracking-[0.22em]",
      splitImages: [
        "/images/home-categories/oktoberfest/okt-1.jpg",
        "/images/home-categories/oktoberfest/okt-2.jpg",
        "/images/home-categories/oktoberfest/okt-3.jpg",
        "/images/home-categories/oktoberfest/okt-4.jpg",
      ],
    },
  ],
  latestWork: {
    heading: "LATEST WORK",
    items: [
      { id: "lw-1", title: "Honeycomb Entremet", src: "/images/latest-work/latest-hd-1.jpg" },
      { id: "lw-2", title: "Smoked Bamboo Fish", src: "/images/latest-work/latest-hd-2.jpg" },
      { id: "lw-3", title: "Artisanal Tiers", src: "/images/latest-work/latest-hd-3.jpg" },
      { id: "lw-4", title: "Kataifi King Prawns", src: "/images/latest-work/latest-hd-4.jpg" },
      { id: "lw-5", title: "Open-Fire Asado", src: "/images/latest-work/latest-hd-5.jpg" },
      { id: "lw-6", title: "Smoked Salmon & Poached Egg Croissant", src: "/images/latest-work/latest-hd-6.jpg" },
    ],
  },
  plateShowcase: {
    backgroundImage: "/images/plate-slider/slide-v4-bg.jpg",
    slides: [
      {
        id: "plate-01",
        number: "01",
        title: "Artisan Brie & Roasted Pistachio Slate",
        plateImage: "/images/plate-slider/plate-hd-1.png",
      },
      {
        id: "plate-02",
        number: "02",
        title: "Smoked Salmon, Avocado & Trout Roe Tartines",
        plateImage: "/images/plate-slider/plate-hd-2.png",
      },
      {
        id: "plate-03",
        number: "03",
        title: "Tricolor Quinoa & Sliced Avocado Timbale",
        plateImage: "/images/plate-slider/plate-hd-3.png",
      },
      {
        id: "plate-04",
        number: "04",
        title: "Torched Meringue, Dark Chocolate Spiral & Berries",
        plateImage: "/images/plate-slider/plate-hd-4.png",
      },
    ],
  },
  featuredVideos: {
    eyebrow: "CULINARY STORIES IN MOTION",
    heading: "THE STORY IN MOTION",
    backgroundImage: "/images/videos/story-motion-bg.jpg",
    ctaLabel: "EXPLORE VIDEO ARCHIVE (22)",
    ctaHref: "/video-archive",
    videos: [
      {
        id: "UErEuY-U0k4",
        episodeLabel: "Episode 01",
        title: "CULINARY FEATURE #1",
        subtitle: "YOUTUBE BROADCAST • CLICK TO WATCH",
        thumbnail: "https://img.youtube.com/vi/UErEuY-U0k4/hqdefault.jpg",
      },
      {
        id: "tMc7cA447Ts",
        episodeLabel: "Episode 02",
        title: "CULINARY FEATURE #2",
        subtitle: "YOUTUBE BROADCAST • CLICK TO WATCH",
        thumbnail: "https://img.youtube.com/vi/tMc7cA447Ts/hqdefault.jpg",
      },
      {
        id: "wtHmmZSI-WA",
        episodeLabel: "Episode 03",
        title: "CULINARY FEATURE #3",
        subtitle: "YOUTUBE BROADCAST • CLICK TO WATCH",
        thumbnail: "https://img.youtube.com/vi/wtHmmZSI-WA/hqdefault.jpg",
      },
      {
        id: "HA8vpVEX9wc",
        episodeLabel: "Episode 04",
        title: "CULINARY FEATURE #4",
        subtitle: "YOUTUBE BROADCAST • CLICK TO WATCH",
        thumbnail: "https://img.youtube.com/vi/HA8vpVEX9wc/hqdefault.jpg",
      },
    ],
  },
  worksMarquee: {
    heading: "WORKS",
    images: [
      { id: "work-1", src: "/images/works-marquee/work-1.jpg", alt: "Chef Anand Kumar live culinary masterclass at Hilton Culinary Studio" },
      { id: "work-2", src: "/images/works-marquee/work-2.jpg", alt: "Artisanal two-tier bronze high tea & brunch presentation" },
      { id: "work-3", src: "/images/works-marquee/work-3.jpg", alt: "Bespoke luxury hospitality welcome cake creation for Meliá Desert Palm" },
      { id: "work-4", src: "/images/works-marquee/work-4.jpg", alt: "Handcrafted bi-color and classic butter croissants with UAE tribute" },
      { id: "work-5", src: "/images/works-marquee/work-5.jpg", alt: "Luxury brunch spread with golden table lamp, avocado tartines, scones, and berry parfaits" },
      { id: "work-6", src: "/images/works-marquee/work-6.jpg", alt: "Newspaper feature on Executive Chef Anand Kumar with live flaming wok artistry" },
      { id: "work-7", src: "/images/works-marquee/work-7.jpg", alt: "Artisanal granola berry tartlets and layered pink parfait jars" },
      { id: "work-8", src: "/images/works-marquee/work-8.jpg", alt: "Glazed eggplant with red chili and fresh Thai basil over steamed jasmine rice" },
      { id: "work-9", src: "/images/works-marquee/work-9.jpg", alt: "Layered dark chocolate and raspberry entremet with gold leaf and chocolate curl" },
      { id: "work-10", src: "/images/works-marquee/work-10.jpg", alt: "Crispy glazed culinary creation in artisan ceramic bowl with avocado crema and caviar" },
      { id: "work-11", src: "/images/works-marquee/work-11.jpg", alt: "Char-grilled jumbo prawns with fresh dill over delicate ribbons by Chef Anand Kumar" },
      { id: "work-12", src: "/images/works-marquee/work-12.jpg", alt: "Luxury glass cloche welcome amenity for Meliá Desert Palm with Medjool date and ginger relish" },
      { id: "work-13", src: "/images/works-marquee/work-13.jpg", alt: "Artisanal chocolate pill bonbon collection — Joy Pill, Chill Pill, Go Pill, Love Pill, Luck Pill" },
      { id: "work-14", src: "/images/works-marquee/work-14.jpg", alt: "Signature fine-dining presentation by Executive Chef Anand Kumar" },
      { id: "work-15", src: "/images/works-marquee/work-15.jpg", alt: "Contemporary plated gastronomy by Executive Chef Anand Kumar" },
      { id: "work-16", src: "/images/works-marquee/work-16.jpg", alt: "Artisanal culinary creation by Executive Chef Anand Kumar" },
    ],
  },
  forkTheory: {
    heading: "PROWESS",
    cards: [
      {
        id: "card-1",
        subtitle: "ABOUT US",
        title: "FORK THEORY",
        peekLabel: "FORK THEORY",
        description:
          "ForkTheory is a strategy-led restaurant consultancy that transforms culinary ideas into high-performing, scalable food businesses. We specialize in concept development, menu engineering, kitchen systems, operational excellence, staff training, and growth strategy — combining creativity with data, discipline with design, and passion with performance. From startups to multi-unit brands, ForkTheory builds restaurants that launch stronger, operate smarter, and scale sustainably while delivering exceptional guest experiences and measurable financial results.",
        image: "/images/fork-theory-slider/ft-card-1.jpg",
        ctaText: "Learn More",
        ctaHref: "/fork-theory",
      },
      {
        id: "card-2",
        subtitle: "OUR APPROACH",
        title: "Cuisine",
        peekLabel: "CUISINE",
        description:
          "That sounds like an exciting and diverse concept for a restaurant! To create a menu that aligns with market needs and the restaurant's theme, we can start by conducting thorough market research to understand the preferences of potential customers. Based on this research, we can develop a menu that offers a mix of European, Asian, Oriental, and regional cuisines to cater to a wide range of tastes.",
        image: "/images/fork-theory-slider/ft-card-2.jpg",
        ctaText: "Learn More",
        ctaHref: "/portfolio",
      },
      {
        id: "card-3",
        subtitle: "INFRASTRUCTURE",
        title: "Kitchen designing",
        peekLabel: "KITCHEN DESIGNING",
        description:
          "Creating an efficient and cost-effective kitchen layout tailored to the restaurant's concept and cuisine is crucial for maximizing productivity and maintaining quality standards, especially in a small space. Here are some key considerations for designing a process-friendly kitchen layout:\n\nAreas - Workflow Optimization, Station Organization, Space Utilization, Ventilation and Safety, Equipment Selection, Sanitation and Hygiene\n\nBy customizing the kitchen layout to align with the restaurant's concept and cuisine, we can create an optimized workspace that enhances efficiency, reduces costs, and ensures a seamless cooking process. Let's focus on incorporating these principles into the design to achieve a functional and effective kitchen within your space constraints.",
        image: "/images/fork-theory-slider/ft-card-3.jpg",
        ctaText: "Learn More",
        ctaHref: "/contact",
      },
      {
        id: "card-4",
        subtitle: "CONCEPT TO LAUNCH",
        title: "Restaurant designing",
        peekLabel: "RESTAURANT DESIGNING",
        description:
          "That's wonderful to hear! It sounds like you are delving deep into the creation process of your restaurant concept. Developing a clear and cohesive concept is key to establishing a distinct identity for your establishment. From the cuisine to be served, the type of food offered, serving style, packaging, and service rituals, each element plays a crucial role in shaping the overall experience for your guests.\n\nIf you need any assistance or guidance in brainstorming ideas, refining your concept, or mapping out the various elements of your concept, feel free to share more details or ask specific questions. I'm here to help you navigate through the creative process and bring your vision to life.",
        image: "/images/fork-theory-slider/ft-card-4.jpg",
        ctaText: "Learn More",
        ctaHref: "/contact",
      },
      {
        id: "card-5",
        subtitle: "PROCUREMENT",
        title: "Equipment procurement",
        peekLabel: "EQUIPMENT PROCUREMENT",
        description:
          "We will be offering a range of options for purchasing equipment, catering to different budget levels and quality preferences. Having access to a variety of suppliers can provide flexibility and ensure that you can find the right equipment to suit your needs and budget.\n\nIf you need any recommendations on specific types of equipment, guidance on evaluating different brands and models, or tips on negotiating competitive prices, please feel free to ask. I'm here to assist you in making informed decisions and finding the best equipment options for your back-of-house operations.",
        image: "/images/fork-theory-slider/ft-card-5.jpg",
        ctaText: "Learn More",
        ctaHref: "/contact",
      },
      {
        id: "card-6",
        subtitle: "CULINARY LEADERSHIP",
        title: "Team training",
        peekLabel: "TEAM TRAINING",
        description:
          "We plan a comprehensive training program for your team, tailored to the concept, cuisine, and skill level required. Offering three levels of training - Basic, Mid, and Advanced - is a great way to ensure that each team member receives the necessary skills and knowledge to excel in their roles.\n\nIf you need any assistance in developing training materials, curriculum planning, or guidance on effective training strategies, please don't hesitate to reach out. I'm here to support you in creating a successful and well-trained team for your establishment.",
        image: "/images/fork-theory-slider/ft-card-6.jpg",
        ctaText: "Learn More",
        ctaHref: "/contact",
      },
      {
        id: "card-7",
        subtitle: "TALENT ACQUISITION",
        title: "Hiring",
        peekLabel: "HIRING",
        description:
          "That sounds like a fantastic service you provide! Building a strong team is crucial for the success of any business, especially in the hospitality industry. Recommending candidates with experience in five-star hotels or luxury restaurants can truly elevate the level of service and expertise within a team. If there's anything specific you'd like assistance with or if you have any questions, feel free to let me know. I'm here to help!.",
        image: "/images/fork-theory-slider/ft-card-7.jpg",
        ctaText: "Learn More",
        ctaHref: "/contact",
      },
      {
        id: "card-8",
        subtitle: "BESPOKE CURATION",
        title: "Menu planning",
        peekLabel: "MENU PLANNING",
        description:
          "That sounds like a fantastic service you provide! Building a strong team is crucial for the success of any business, especially in the hospitality industry. Recommending candidates with experience in five-star hotels or luxury restaurants can truly elevate the level of service and expertise within a team. If there's anything specific you'd like assistance with or if you have any questions, feel free to let me know. I'm here to help!",
        image: "/images/fork-theory-slider/ft-card-8.jpg",
        ctaText: "Learn More",
        ctaHref: "/recipes",
      },
    ],
  },
  enquiry: {
    eyebrow: "START A DIALOGUE",
    heading: "ENQUIRY FORM",
    contact: {
      badge: "Direct Contact Information",
      headingFirst: "Executive",
      headingHighlight: "Liaison",
      description:
        "For global hotel consultancy, restaurant pre-openings, signature guest dinners, and culinary media engagements.",
      name: "Chef Anand Kumar",
      phone: "+91 9703712340",
      phoneNote: "Business days only",
      email: "anand_hotel@yahoo.com",
      emailNote: "Up to 72 hours respond",
      building: "",
      street: "",
      city: "Hyderabad",
      state: "Telangana",
      postalCode: "500084",
      country: "India",
      confidentialityTitle: "Confidentiality & Standards",
      confidentialityBody:
        "All discussions regarding new restaurant launches, proprietary recipes, menu audits, and luxury resort agreements are treated with strict confidentiality.",
    },
  },
};
