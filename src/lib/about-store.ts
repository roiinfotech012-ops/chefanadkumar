import fs from "node:fs";
import path from "node:path";
import { DEFAULT_ABOUT_DATA, type AboutPageData } from "./about-types";
import { getSiteSetting, setSiteSetting } from "./db";

const ABOUT_JSON_PATH = path.join(process.cwd(), "content", "about.json");
const SETTING_KEY = "about";

function mergeWithDefaults(partial: Partial<AboutPageData> | null | undefined): AboutPageData {
  if (!partial) return DEFAULT_ABOUT_DATA;

  return {
    hero: { ...DEFAULT_ABOUT_DATA.hero, ...(partial.hero || {}) },
    biography: {
      ...DEFAULT_ABOUT_DATA.biography,
      ...(partial.biography || {}),
      paragraphs:
        Array.isArray(partial.biography?.paragraphs) && partial.biography.paragraphs.length > 0
          ? partial.biography.paragraphs
          : DEFAULT_ABOUT_DATA.biography.paragraphs,
    },
    timeline: {
      ...DEFAULT_ABOUT_DATA.timeline,
      ...(partial.timeline || {}),
      milestones:
        Array.isArray(partial.timeline?.milestones) && partial.timeline.milestones.length > 0
          ? partial.timeline.milestones
          : DEFAULT_ABOUT_DATA.timeline.milestones,
    },
    philosophy: {
      ...DEFAULT_ABOUT_DATA.philosophy,
      ...(partial.philosophy || {}),
      pillars:
        Array.isArray(partial.philosophy?.pillars) && partial.philosophy.pillars.length > 0
          ? partial.philosophy.pillars
          : DEFAULT_ABOUT_DATA.philosophy.pillars,
    },
  };
}

function readLocalAboutJson(): Partial<AboutPageData> | null {
  try {
    if (!fs.existsSync(ABOUT_JSON_PATH)) return null;
    const raw = fs.readFileSync(ABOUT_JSON_PATH, "utf8");
    return JSON.parse(raw) as Partial<AboutPageData>;
  } catch {
    return null;
  }
}

function writeLocalAboutJson(data: AboutPageData): boolean {
  try {
    const dir = path.dirname(ABOUT_JSON_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(ABOUT_JSON_PATH, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("[AboutStore] Failed writing local JSON:", err);
    return false;
  }
}

export async function getAboutData(): Promise<AboutPageData> {
  const fromDb = await getSiteSetting<Partial<AboutPageData>>(SETTING_KEY);
  if (fromDb) {
    return mergeWithDefaults(fromDb);
  }

  const fromJson = readLocalAboutJson();
  if (fromJson) {
    return mergeWithDefaults(fromJson);
  }

  return DEFAULT_ABOUT_DATA;
}

export async function saveAboutData(
  incoming: Partial<AboutPageData>
): Promise<{
  data: AboutPageData;
  dbSaved: boolean;
  fileSaved: boolean;
  dbError?: string;
}> {
  const merged = mergeWithDefaults(incoming);
  const fileSaved = writeLocalAboutJson(merged);
  const dbResult = await setSiteSetting<AboutPageData>(SETTING_KEY, merged);

  return {
    data: merged,
    dbSaved: dbResult.saved,
    fileSaved,
    dbError: dbResult.error,
  };
}

export async function resetAboutData(): Promise<{
  data: AboutPageData;
  dbSaved: boolean;
  fileSaved: boolean;
}> {
  return saveAboutData(DEFAULT_ABOUT_DATA);
}
