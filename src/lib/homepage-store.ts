import fs from "node:fs";
import path from "node:path";
import { DEFAULT_HOMEPAGE_DATA, type HomepageData } from "./homepage-types";
import { getSiteSetting, setSiteSetting } from "./db";

const HOMEPAGE_JSON_PATH = path.join(process.cwd(), "content", "homepage.json");
const SETTING_KEY = "homepage";

function mergeWithDefaults(partial: Partial<HomepageData> | null | undefined): HomepageData {
  if (!partial) return DEFAULT_HOMEPAGE_DATA;

  return {
    hero: {
      slide1: { ...DEFAULT_HOMEPAGE_DATA.hero.slide1, ...(partial.hero?.slide1 || {}) },
      slide2: { ...DEFAULT_HOMEPAGE_DATA.hero.slide2, ...(partial.hero?.slide2 || {}) },
      slide3: {
        image: partial.hero?.slide3?.image || DEFAULT_HOMEPAGE_DATA.hero.slide3.image,
        links:
          Array.isArray(partial.hero?.slide3?.links) && partial.hero.slide3.links.length > 0
            ? partial.hero.slide3.links
            : DEFAULT_HOMEPAGE_DATA.hero.slide3.links,
      },
      extraSlides: Array.isArray(partial.hero?.extraSlides)
        ? partial.hero.extraSlides
        : [],
    },
    intro: {
      ...DEFAULT_HOMEPAGE_DATA.intro,
      ...(partial.intro || {}),
      slides:
        Array.isArray(partial.intro?.slides) && partial.intro.slides.length > 0
          ? partial.intro.slides
          : DEFAULT_HOMEPAGE_DATA.intro.slides,
    },
    featuredCategories:
      Array.isArray(partial.featuredCategories) && partial.featuredCategories.length > 0
        ? partial.featuredCategories
        : DEFAULT_HOMEPAGE_DATA.featuredCategories,
    latestWork: {
      heading: partial.latestWork?.heading || DEFAULT_HOMEPAGE_DATA.latestWork.heading,
      items:
        Array.isArray(partial.latestWork?.items) && partial.latestWork.items.length > 0
          ? partial.latestWork.items
          : DEFAULT_HOMEPAGE_DATA.latestWork.items,
    },
    plateShowcase: {
      backgroundImage:
        partial.plateShowcase?.backgroundImage ||
        DEFAULT_HOMEPAGE_DATA.plateShowcase.backgroundImage,
      slides:
        Array.isArray(partial.plateShowcase?.slides) && partial.plateShowcase.slides.length > 0
          ? partial.plateShowcase.slides
          : DEFAULT_HOMEPAGE_DATA.plateShowcase.slides,
    },
    featuredVideos: {
      ...DEFAULT_HOMEPAGE_DATA.featuredVideos,
      ...(partial.featuredVideos || {}),
      videos:
        Array.isArray(partial.featuredVideos?.videos) && partial.featuredVideos.videos.length > 0
          ? partial.featuredVideos.videos
          : DEFAULT_HOMEPAGE_DATA.featuredVideos.videos,
    },
    worksMarquee: {
      heading: partial.worksMarquee?.heading || DEFAULT_HOMEPAGE_DATA.worksMarquee.heading,
      images:
        Array.isArray(partial.worksMarquee?.images) && partial.worksMarquee.images.length > 0
          ? partial.worksMarquee.images
          : DEFAULT_HOMEPAGE_DATA.worksMarquee.images,
    },
    forkTheory: {
      heading: partial.forkTheory?.heading || DEFAULT_HOMEPAGE_DATA.forkTheory.heading,
      cards:
        Array.isArray(partial.forkTheory?.cards) && partial.forkTheory.cards.length > 0
          ? partial.forkTheory.cards
          : DEFAULT_HOMEPAGE_DATA.forkTheory.cards,
    },
    enquiry: {
      eyebrow: partial.enquiry?.eyebrow || DEFAULT_HOMEPAGE_DATA.enquiry.eyebrow,
      heading: partial.enquiry?.heading || DEFAULT_HOMEPAGE_DATA.enquiry.heading,
      contact: {
        ...DEFAULT_HOMEPAGE_DATA.enquiry.contact,
        ...(partial.enquiry?.contact || {}),
      },
    },
  };
}

function readLocalHomepageJson(): Partial<HomepageData> | null {
  try {
    if (!fs.existsSync(HOMEPAGE_JSON_PATH)) return null;
    const raw = fs.readFileSync(HOMEPAGE_JSON_PATH, "utf8");
    return JSON.parse(raw) as Partial<HomepageData>;
  } catch {
    return null;
  }
}

function writeLocalHomepageJson(data: HomepageData): boolean {
  try {
    const dir = path.dirname(HOMEPAGE_JSON_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(HOMEPAGE_JSON_PATH, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("[HomepageStore] Failed writing local JSON:", err);
    return false;
  }
}

export async function getHomepageData(): Promise<HomepageData> {
  // 1. Try PostgreSQL first
  const fromDb = await getSiteSetting<Partial<HomepageData>>(SETTING_KEY);
  if (fromDb) {
    return mergeWithDefaults(fromDb);
  }

  // 2. Fallback to local content/homepage.json
  const fromJson = readLocalHomepageJson();
  if (fromJson) {
    return mergeWithDefaults(fromJson);
  }

  // 3. Fallback to built-in defaults
  return DEFAULT_HOMEPAGE_DATA;
}

export async function saveHomepageData(
  incoming: Partial<HomepageData>
): Promise<{
  data: HomepageData;
  dbSaved: boolean;
  fileSaved: boolean;
  dbError?: string;
}> {
  const merged = mergeWithDefaults(incoming);
  const fileSaved = writeLocalHomepageJson(merged);
  const dbResult = await setSiteSetting<HomepageData>(SETTING_KEY, merged);

  return {
    data: merged,
    dbSaved: dbResult.saved,
    fileSaved,
    dbError: dbResult.error,
  };
}

export async function resetHomepageData(): Promise<{
  data: HomepageData;
  dbSaved: boolean;
  fileSaved: boolean;
}> {
  return saveHomepageData(DEFAULT_HOMEPAGE_DATA);
}
