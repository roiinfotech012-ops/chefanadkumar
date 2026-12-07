import { videosData } from "./content";

export interface ArchiveVideoItem {
  uid: string;
  youtubeId: string;
  title: string;
  thumbnail: string;
  order: number;
}

export interface VideoArchivePageData {
  eyebrow: string;
  titleFirst: string;
  titleHighlight: string;
  subheading: string;
  videos: ArchiveVideoItem[];
}

export function extractYouTubeVideoId(input: string): string {
  const trimmed = input.trim();
  const patterns = [
    /(?:youtube\.com\/watch\?[^#\s]*v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const match = trimmed.match(re);
    if (match?.[1]) return match[1];
  }
  return trimmed;
}

export const DEFAULT_VIDEO_ARCHIVE_DATA: VideoArchivePageData = {
  eyebrow: "Motion & Masterclasses",
  titleFirst: "Culinary Stories",
  titleHighlight: "in Motion",
  subheading:
    "An archival collection of video demonstrations, kitchen masterclasses, and gastronomic features from Chef Anand Kumar.",
  videos: videosData.map((v, idx) => ({
    uid: `vid-${v.id}-${idx + 1}`,
    youtubeId: v.id,
    title: `Culinary Demonstration #${v.order || idx + 1}`,
    thumbnail:
      v.thumbnail || `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`,
    order: idx + 1,
  })),
};
