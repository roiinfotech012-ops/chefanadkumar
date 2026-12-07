import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_PORTFOLIO_DATA,
  type PortfolioPageData,
} from "./portfolio-types";
import { getSiteSetting, setSiteSetting } from "./db";

const PORTFOLIO_CMS_PATH = path.join(
  process.cwd(),
  "content",
  "portfolio-cms.json"
);
const SETTING_KEY = "portfolio";

function normalizePortfolio(
  partial: Partial<PortfolioPageData> | null | undefined
): PortfolioPageData {
  if (!partial) return DEFAULT_PORTFOLIO_DATA;

  const rawCategories =
    Array.isArray(partial.categories) && partial.categories.length > 0
      ? partial.categories
      : DEFAULT_PORTFOLIO_DATA.categories;

  const categories = Array.from(
    new Set(
      rawCategories
        .map((c) => String(c).trim())
        .filter((c) => c.length > 0 && c.toLowerCase() !== "all")
    )
  );

  const items = Array.isArray(partial.items)
    ? partial.items
        .filter((i) => i && typeof i.src === "string" && i.src.trim().length > 0)
        .map((i, idx) => ({
          id: i.id || `item-${idx + 1}`,
          src: i.src.trim(),
          title: i.title || `Portfolio Image #${idx + 1}`,
          category: i.category || categories[0] || "Food",
        }))
    : DEFAULT_PORTFOLIO_DATA.items;

  return {
    eyebrow: partial.eyebrow || DEFAULT_PORTFOLIO_DATA.eyebrow,
    titleFirst: partial.titleFirst || DEFAULT_PORTFOLIO_DATA.titleFirst,
    titleHighlight:
      partial.titleHighlight || DEFAULT_PORTFOLIO_DATA.titleHighlight,
    subheading: partial.subheading || DEFAULT_PORTFOLIO_DATA.subheading,
    categories,
    items,
  };
}

function readLocalPortfolioJson(): Partial<PortfolioPageData> | null {
  try {
    if (!fs.existsSync(PORTFOLIO_CMS_PATH)) return null;
    const raw = fs.readFileSync(PORTFOLIO_CMS_PATH, "utf8");
    return JSON.parse(raw) as Partial<PortfolioPageData>;
  } catch {
    return null;
  }
}

function writeLocalPortfolioJson(data: PortfolioPageData): boolean {
  try {
    const dir = path.dirname(PORTFOLIO_CMS_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(PORTFOLIO_CMS_PATH, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("[PortfolioStore] Failed writing local JSON:", err);
    return false;
  }
}

export async function getPortfolioData(): Promise<PortfolioPageData> {
  const fromDb = await getSiteSetting<Partial<PortfolioPageData>>(SETTING_KEY);
  if (fromDb) {
    return normalizePortfolio(fromDb);
  }

  const fromJson = readLocalPortfolioJson();
  if (fromJson) {
    return normalizePortfolio(fromJson);
  }

  return DEFAULT_PORTFOLIO_DATA;
}

export async function savePortfolioData(
  incoming: Partial<PortfolioPageData>
): Promise<{
  data: PortfolioPageData;
  dbSaved: boolean;
  fileSaved: boolean;
  dbError?: string;
}> {
  const normalized = normalizePortfolio(incoming);
  const fileSaved = writeLocalPortfolioJson(normalized);
  const dbResult = await setSiteSetting<PortfolioPageData>(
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

export async function resetPortfolioData(): Promise<{
  data: PortfolioPageData;
  dbSaved: boolean;
  fileSaved: boolean;
}> {
  return savePortfolioData(DEFAULT_PORTFOLIO_DATA);
}
