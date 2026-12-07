export type SocialPlatform =
  | "facebook"
  | "instagram"
  | "youtube"
  | "linkedin"
  | "twitter"
  | "whatsapp"
  | "tiktok"
  | "pinterest"
  | "website";

export type SocialIconShape = "square" | "rounded" | "circle";
export type SocialIconStyle =
  | "gold-outline"
  | "gold-solid"
  | "glass-dark"
  | "minimal-outline"
  | "brand-color";
export type SocialIconSize = "sm" | "md" | "lg";

export interface SocialLinkItem {
  id: string;
  platform: SocialPlatform;
  label: string;
  url: string;
  enabled: boolean;
}

export interface SocialMediaData {
  shape: SocialIconShape;
  style: SocialIconStyle;
  size: SocialIconSize;
  links: SocialLinkItem[];
}

export const DEFAULT_SOCIAL_DATA: SocialMediaData = {
  shape: "circle",
  style: "gold-outline",
  size: "md",
  links: [
    {
      id: "soc-fb",
      platform: "facebook",
      label: "Facebook",
      url: "https://facebook.com",
      enabled: true,
    },
    {
      id: "soc-ig",
      platform: "instagram",
      label: "Instagram",
      url: "https://instagram.com",
      enabled: true,
    },
    {
      id: "soc-yt",
      platform: "youtube",
      label: "YouTube",
      url: "https://youtube.com",
      enabled: true,
    },
    {
      id: "soc-li",
      platform: "linkedin",
      label: "LinkedIn",
      url: "https://linkedin.com",
      enabled: true,
    },
  ],
};
