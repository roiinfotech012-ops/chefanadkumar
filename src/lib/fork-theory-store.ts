import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_FORK_THEORY_DATA,
  type ForkTheoryBookData,
} from "./fork-theory-types";
import { getSiteSetting, setSiteSetting } from "./db";

const FORK_THEORY_JSON_PATH = path.join(
  process.cwd(),
  "content",
  "fork-theory-cms.json"
);
const SETTING_KEY = "fork_theory";

function mergeWithDefaults(
  partial: Partial<ForkTheoryBookData> | null | undefined
): ForkTheoryBookData {
  if (!partial) return DEFAULT_FORK_THEORY_DATA;

  const pages =
    Array.isArray(partial.pages) && partial.pages.length > 0
      ? partial.pages.map((p, idx) => ({
          id: p.id || `ft-p${idx + 1}`,
          number: idx + 1,
          label: p.label || `Page ${idx + 1}`,
          src: p.src,
        }))
      : DEFAULT_FORK_THEORY_DATA.pages;

  return {
    eyebrow: partial.eyebrow || DEFAULT_FORK_THEORY_DATA.eyebrow,
    titleFirst: partial.titleFirst || DEFAULT_FORK_THEORY_DATA.titleFirst,
    titleHighlight:
      partial.titleHighlight || DEFAULT_FORK_THEORY_DATA.titleHighlight,
    documentName: partial.documentName || DEFAULT_FORK_THEORY_DATA.documentName,
    documentType: partial.documentType || DEFAULT_FORK_THEORY_DATA.documentType,
    documentUrl: partial.documentUrl ?? DEFAULT_FORK_THEORY_DATA.documentUrl,
    updatedAt: partial.updatedAt || DEFAULT_FORK_THEORY_DATA.updatedAt,
    pages,
  };
}

function readLocalJson(): Partial<ForkTheoryBookData> | null {
  try {
    if (!fs.existsSync(FORK_THEORY_JSON_PATH)) return null;
    const raw = fs.readFileSync(FORK_THEORY_JSON_PATH, "utf8");
    return JSON.parse(raw) as Partial<ForkTheoryBookData>;
  } catch {
    return null;
  }
}

function writeLocalJson(data: ForkTheoryBookData): boolean {
  try {
    const dir = path.dirname(FORK_THEORY_JSON_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(
      FORK_THEORY_JSON_PATH,
      JSON.stringify(data, null, 2),
      "utf8"
    );
    return true;
  } catch (err) {
    console.error("[ForkTheoryStore] Failed writing local JSON:", err);
    return false;
  }
}

export async function getForkTheoryData(): Promise<ForkTheoryBookData> {
  const fromDb = await getSiteSetting<Partial<ForkTheoryBookData>>(SETTING_KEY);
  if (fromDb) {
    return mergeWithDefaults(fromDb);
  }

  const fromJson = readLocalJson();
  if (fromJson) {
    return mergeWithDefaults(fromJson);
  }

  return DEFAULT_FORK_THEORY_DATA;
}

export async function saveForkTheoryData(
  incoming: Partial<ForkTheoryBookData>
): Promise<{
  data: ForkTheoryBookData;
  dbSaved: boolean;
  fileSaved: boolean;
  dbError?: string;
}> {
  const merged = mergeWithDefaults({
    ...incoming,
    updatedAt: new Date().toISOString(),
  });
  const fileSaved = writeLocalJson(merged);
  const dbResult = await setSiteSetting(SETTING_KEY, merged);

  return {
    data: merged,
    dbSaved: dbResult.saved,
    fileSaved,
    dbError: dbResult.error,
  };
}

export async function resetForkTheoryData(): Promise<{
  data: ForkTheoryBookData;
  dbSaved: boolean;
  fileSaved: boolean;
  dbError?: string;
}> {
  return saveForkTheoryData(DEFAULT_FORK_THEORY_DATA);
}
