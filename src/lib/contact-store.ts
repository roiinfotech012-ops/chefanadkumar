import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_CONTACT_PAGE_DATA,
  type ContactPageData,
} from "./contact-types";
import { getSiteSetting, setSiteSetting } from "./db";

const CONTACT_CMS_PATH = path.join(process.cwd(), "content", "contact-cms.json");
const SETTING_KEY = "contact";

function normalizeContact(
  partial: Partial<ContactPageData> | null | undefined
): ContactPageData {
  if (!partial) return DEFAULT_CONTACT_PAGE_DATA;

  const enquiryOptions =
    Array.isArray(partial.form?.enquiryOptions) &&
    partial.form.enquiryOptions.length > 0
      ? partial.form.enquiryOptions.map((s) => String(s).trim()).filter(Boolean)
      : DEFAULT_CONTACT_PAGE_DATA.form.enquiryOptions;

  return {
    eyebrow: partial.eyebrow || DEFAULT_CONTACT_PAGE_DATA.eyebrow,
    titleFirst: partial.titleFirst || DEFAULT_CONTACT_PAGE_DATA.titleFirst,
    titleHighlight:
      partial.titleHighlight || DEFAULT_CONTACT_PAGE_DATA.titleHighlight,
    subheading: partial.subheading || DEFAULT_CONTACT_PAGE_DATA.subheading,
    contact: {
      ...DEFAULT_CONTACT_PAGE_DATA.contact,
      ...(partial.contact || {}),
    },
    form: {
      ...DEFAULT_CONTACT_PAGE_DATA.form,
      ...(partial.form || {}),
      enquiryOptions,
    },
  };
}

function readLocalContactJson(): Partial<ContactPageData> | null {
  try {
    if (!fs.existsSync(CONTACT_CMS_PATH)) return null;
    const raw = fs.readFileSync(CONTACT_CMS_PATH, "utf8");
    return JSON.parse(raw) as Partial<ContactPageData>;
  } catch {
    return null;
  }
}

function writeLocalContactJson(data: ContactPageData): boolean {
  try {
    const dir = path.dirname(CONTACT_CMS_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(CONTACT_CMS_PATH, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("[ContactStore] Failed writing local JSON:", err);
    return false;
  }
}

export async function getContactPageData(): Promise<ContactPageData> {
  const fromDb = await getSiteSetting<Partial<ContactPageData>>(SETTING_KEY);
  if (fromDb) {
    return normalizeContact(fromDb);
  }

  const fromJson = readLocalContactJson();
  if (fromJson) {
    return normalizeContact(fromJson);
  }

  return DEFAULT_CONTACT_PAGE_DATA;
}

export async function saveContactPageData(
  incoming: Partial<ContactPageData>
): Promise<{
  data: ContactPageData;
  dbSaved: boolean;
  fileSaved: boolean;
  dbError?: string;
}> {
  const normalized = normalizeContact(incoming);
  const fileSaved = writeLocalContactJson(normalized);
  const dbResult = await setSiteSetting<ContactPageData>(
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

export async function resetContactPageData(): Promise<{
  data: ContactPageData;
  dbSaved: boolean;
  fileSaved: boolean;
}> {
  return saveContactPageData(DEFAULT_CONTACT_PAGE_DATA);
}
