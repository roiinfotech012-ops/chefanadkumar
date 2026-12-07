"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_SOCIAL_DATA,
  type SocialIconShape,
  type SocialIconSize,
  type SocialIconStyle,
  type SocialMediaData,
  type SocialPlatform,
} from "@/lib/social-types";

function SocialSvg({
  platform,
  className,
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case "facebook":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
        </svg>
      );
    case "twitter":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.031 2C6.508 2 2.02 6.486 2.02 12.008c0 1.766.462 3.49 1.339 5.01L2 22l5.107-1.338a9.98 9.98 0 0 0 4.924 1.298h.004c5.522 0 10.009-4.486 10.011-10.008C22.048 6.488 17.554 2 12.031 2zm5.822 14.185c-.246.693-1.43 1.326-1.99 1.41-.513.076-1.178.108-1.9-.122-.438-.139-1.001-.325-1.723-.637-3.031-1.309-5.01-4.374-5.161-4.577-.15-.203-1.23-1.638-1.23-3.124 0-1.487.777-2.217 1.053-2.519.276-.301.602-.377.803-.377.2 0 .401.002.577.011.185.009.433-.071.678.517.251.604.853 2.085.929 2.236.075.151.125.327.025.528-.1.201-.151.327-.301.503-.151.176-.317.393-.452.528-.151.15-.308.314-.132.616.176.302.782 1.29 1.679 2.089 1.154 1.028 2.126 1.347 2.428 1.498.301.151.477.126.652-.075.176-.201.753-.879.954-1.181.2-.302.402-.252.678-.151.276.1 1.756.829 2.058.98.301.151.502.226.577.352.076.126.076.729-.17 1.422z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    case "pinterest":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.328-.088-.792-.167-2.008.035-2.874.182-.782 1.175-4.978 1.175-4.978s-.3-.6-.3-1.486c0-1.392.807-2.432 1.812-2.432.854 0 1.267.641 1.267 1.41 0 .859-.547 2.144-.829 3.334-.236.997.499 1.81 1.482 1.81 1.779 0 3.146-1.876 3.146-4.584 0-2.397-1.722-4.072-4.181-4.072-2.848 0-4.52 2.136-4.52 4.344 0 .86.331 1.783.745 2.285a.3.3 0 0 1 .069.288c-.076.316-.244.997-.277 1.136-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
        </svg>
      );
    default:
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19" />
        </svg>
      );
  }
}

const SHAPE_CLASSES: Record<SocialIconShape, string> = {
  square: "rounded-[4px]",
  rounded: "rounded-xl",
  circle: "rounded-full",
};

const SIZE_CLASSES: Record<SocialIconSize, { box: string; icon: string }> = {
  sm: { box: "w-9 h-9", icon: "w-4 h-4" },
  md: { box: "w-11 h-11", icon: "w-[18px] h-[18px]" },
  lg: { box: "w-12 h-12", icon: "w-5 h-5" },
};

function getStyleClasses(style: SocialIconStyle, platform: SocialPlatform): string {
  switch (style) {
    case "gold-solid":
      return "bg-[#DCA54C] text-[#0B0B0A] border border-[#DCA54C] hover:bg-[#ebba63] hover:scale-110 shadow-[0_6px_18px_rgba(220,165,76,0.28)]";
    case "glass-dark":
      return "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-[#DCA54C] hover:text-[#0B0B0A] hover:border-[#DCA54C] hover:scale-110";
    case "minimal-outline":
      return "bg-transparent text-white/85 border border-white/30 hover:border-[#DCA54C] hover:text-[#DCA54C] hover:scale-105";
    case "brand-color": {
      const brandMap: Record<SocialPlatform, string> = {
        facebook: "bg-[#1877F2] text-white border border-[#1877F2]",
        instagram:
          "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white border border-white/20",
        youtube: "bg-[#FF0000] text-white border border-[#FF0000]",
        linkedin: "bg-[#0A66C2] text-white border border-[#0A66C2]",
        twitter: "bg-[#111111] text-white border border-white/30",
        whatsapp: "bg-[#25D366] text-white border border-[#25D366]",
        tiktok: "bg-[#010101] text-white border border-[#25F4EE]/60",
        pinterest: "bg-[#E60023] text-white border border-[#E60023]",
        website: "bg-[#DCA54C] text-[#0B0B0A] border border-[#DCA54C]",
      };
      return `${brandMap[platform]} hover:scale-110 shadow-lg`;
    }
    case "gold-outline":
    default:
      return "bg-black/40 text-[#DCA54C] border border-[#DCA54C]/60 hover:bg-[#DCA54C] hover:text-[#0B0B0A] hover:border-[#DCA54C] hover:scale-110 shadow-[0_4px_14px_rgba(220,165,76,0.16)]";
  }
}

export default function SocialIconsBar({
  previewData,
}: {
  previewData?: SocialMediaData;
}) {
  const [data, setData] = useState<SocialMediaData>(
    previewData || DEFAULT_SOCIAL_DATA
  );

  useEffect(() => {
    if (previewData) {
      setData(previewData);
      return;
    }
    let mounted = true;
    fetch("/api/social", { cache: "no-store" })
      .then((res) => res.json())
      .then((json: { success?: boolean; data?: SocialMediaData }) => {
        if (mounted && json.success && json.data) {
          setData(json.data);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [previewData]);

  const visibleLinks = data.links.filter((l) => l.enabled && l.url.trim());
  const shapeCls = SHAPE_CLASSES[data.shape] || SHAPE_CLASSES.circle;
  const sizeCfg = SIZE_CLASSES[data.size] || SIZE_CLASSES.md;

  if (visibleLinks.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {visibleLinks.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          title={item.label}
          className={`${sizeCfg.box} ${shapeCls} ${getStyleClasses(
            data.style,
            item.platform
          )} flex items-center justify-center transition-all duration-300`}
        >
          <SocialSvg platform={item.platform} className={sizeCfg.icon} />
        </a>
      ))}
    </div>
  );
}
