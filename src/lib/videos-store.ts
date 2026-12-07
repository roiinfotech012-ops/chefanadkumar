import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_VIDEO_ARCHIVE_DATA,
  extractYouTubeVideoId,
  type ArchiveVideoItem,
  type VideoArchivePageData,
} from "./videos-types";
import { getSiteSetting, setSiteSetting } from "./db";

const VIDEOS_CMS_PATH = path.join(process.cwd(), "content", "videos-cms.json");
const SETTING_KEY = "videos";

function normalizeVideos(
  partial: Partial<VideoArchivePageData> | null | undefined
): VideoArchivePageData {
  if (!partial) return DEFAULT_VIDEO_ARCHIVE_DATA;

  const videos: ArchiveVideoItem[] = Array.isArray(partial.videos)
    ? partial.videos
        .filter((v) => v && typeof v.youtubeId === "string" && v.youtubeId.trim().length > 0)
        .map((v, idx) => {
          const youtubeId = extractYouTubeVideoId(v.youtubeId);
          return {
            uid: v.uid || `vid-${youtubeId}-${idx + 1}`,
            youtubeId,
            title: (v.title || `Culinary Demonstration #${idx + 1}`).trim(),
            thumbnail:
              (v.thumbnail || "").trim() ||
              `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`,
            order: idx + 1,
          };
        })
    : DEFAULT_VIDEO_ARCHIVE_DATA.videos;

  return {
    eyebrow: partial.eyebrow || DEFAULT_VIDEO_ARCHIVE_DATA.eyebrow,
    titleFirst: partial.titleFirst || DEFAULT_VIDEO_ARCHIVE_DATA.titleFirst,
    titleHighlight:
      partial.titleHighlight || DEFAULT_VIDEO_ARCHIVE_DATA.titleHighlight,
    subheading: partial.subheading || DEFAULT_VIDEO_ARCHIVE_DATA.subheading,
    videos,
  };
}

function readLocalVideosJson(): Partial<VideoArchivePageData> | null {
  try {
    if (!fs.existsSync(VIDEOS_CMS_PATH)) return null;
    const raw = fs.readFileSync(VIDEOS_CMS_PATH, "utf8");
    return JSON.parse(raw) as Partial<VideoArchivePageData>;
  } catch {
    return null;
  }
}

function writeLocalVideosJson(data: VideoArchivePageData): boolean {
  try {
    const dir = path.dirname(VIDEOS_CMS_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(VIDEOS_CMS_PATH, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (err) {
    console.error("[VideosStore] Failed writing local JSON:", err);
    return false;
  }
}

export async function getVideosData(): Promise<VideoArchivePageData> {
  const fromDb = await getSiteSetting<Partial<VideoArchivePageData>>(SETTING_KEY);
  if (fromDb) {
    return normalizeVideos(fromDb);
  }

  const fromJson = readLocalVideosJson();
  if (fromJson) {
    return normalizeVideos(fromJson);
  }

  return DEFAULT_VIDEO_ARCHIVE_DATA;
}

export async function saveVideosData(
  incoming: Partial<VideoArchivePageData>
): Promise<{
  data: VideoArchivePageData;
  dbSaved: boolean;
  fileSaved: boolean;
  dbError?: string;
}> {
  const normalized = normalizeVideos(incoming);
  const fileSaved = writeLocalVideosJson(normalized);
  const dbResult = await setSiteSetting<VideoArchivePageData>(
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

export async function resetVideosData(): Promise<{
  data: VideoArchivePageData;
  dbSaved: boolean;
  fileSaved: boolean;
}> {
  return saveVideosData(DEFAULT_VIDEO_ARCHIVE_DATA);
}
