import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_SOCIAL_DATA,
  type SocialLinkItem,
  type SocialMediaData,
} from "./social-types";
import { getSiteSetting, setSiteSetting } from "./db";

const SOCIAL_CMS_PATH = path.join(process.cwd(), "content", "social-cms.json");
const SETTING_KEY = "social";

function normalizeSocial(
  partial: Partial<SocialMediaData> | null | undefined
): SocialMediaData {
  if (!partial) return DEFAULT_SOCIAL_DATA;

  const links: SocialLinkItem[] = Array.isArray(partial.links)
    ? partial.links
        .filter((l) => l && typeof l.url === "string" && l.url.trim().length > 0)
        .map((l, idx) => ({
          id: l.id || `soc-${idx + 1}`,
          platform: l.platform || "website",
          label: (l.label || l.platform || "Social").trim(),
          url: l.url.trim(),
          enabled: l.enabled !== false,
        }))
    : DEFAULT_SOCIAL_DATA.links;

  return {
    shape: partial.shape || DEFAULT_SOCIAL_DATA.shape,
    style: partial.style || DEFAULT_SOCIAL_DATA.style,
    size: partial.size || DEFAULT_SOCIAL_DATA.size,
    links,
  };
}

function readLocalSocialJson(): Partial<SocialMediaData> | null {
  try {
    if (!fs.existsSync(SOCIAL_CMS_PATH)) return null;
    const raw = fs.readFileSync(SOCIAL_CMS_PATH, "utf8");
    return JSON.parse(raw) as Partial<SocialMediaData>;
  } catch {
    return null;
  }
}

function writeLocalSocialJson(data: SocialMediaData): boolean {
  try {
    const dir = path.dirname(SOCIAL_CMS_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(SOCIAL_CMS_PATH, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("[SocialStore] Failed writing local JSON:", err);
    return false;
  }
}

export async function getSocialData(): Promise<SocialMediaData> {
  const fromDb = await getSiteSetting<Partial<SocialMediaData>>(SETTING_KEY);
  if (fromDb) {
    return normalizeSocial(fromDb);
  }

  const fromJson = readLocalSocialJson();
  if (fromJson) {
    return normalizeSocial(fromJson);
  }

  return DEFAULT_SOCIAL_DATA;
}

export async function saveSocialData(
  incoming: Partial<SocialMediaData>
): Promise<{
  data: SocialMediaData;
  dbSaved: boolean;
  fileSaved: boolean;
  dbError?: string;
}> {
  const normalized = normalizeSocial(incoming);
  const fileSaved = writeLocalSocialJson(normalized);
  const dbResult = await setSiteSetting<SocialMediaData>(
    SETTING_KEY,
    normalized
  );

  return {
    data: normalized,
    dbSaved: dbResult.saved,
    fileSaved,
    dbError: dbResult.error,
  };
}

export async function resetSocialData(): Promise<{
  data: SocialMediaData;
  dbSaved: boolean;
  fileSaved: boolean;
}> {
  return saveSocialData(DEFAULT_SOCIAL_DATA);
}
