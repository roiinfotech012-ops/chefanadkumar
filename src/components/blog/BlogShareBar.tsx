"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

interface BlogShareBarProps {
  title: string;
  slug: string;
  size?: "sm" | "md";
}

function getPostUrl(slug: string): string {
  const safeSlug = encodeURIComponent(slug.trim());
  if (typeof window !== "undefined") {
    return `${window.location.origin}/blog/${safeSlug}`;
  }
  const base =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.chefanandkumar.com";
  return `${base.replace(/\/+$/, "")}/blog/${safeSlug}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function copyRichLink(url: string): Promise<boolean> {
  const escaped = escapeHtml(url);
  const htmlLink = `<a href="${escaped}">${escaped}</a>`;

  // 1. Modern Clipboard API writing BOTH HTML hyperlink (<a href>) and plain URL text
  try {
    if (navigator.clipboard?.write && typeof ClipboardItem !== "undefined") {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/plain": new Blob([url], { type: "text/plain" }),
          "text/html": new Blob([htmlLink], { type: "text/html" }),
        }),
      ]);
      return true;
    }
  } catch {
    // fallback below
  }

  // 2. Plain text Clipboard API
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // fallback below
  }

  // 3. Rich anchor selection copy fallback (works over plain HTTP & legacy browsers)
  try {
    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.left = "-9999px";
    container.style.top = "0";
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.textContent = url;
    container.appendChild(anchor);
    document.body.appendChild(container);

    const selection = window.getSelection();
    if (selection) {
      const range = document.createRange();
      range.selectNodeContents(container);
      selection.removeAllRanges();
      selection.addRange(range);
      const ok = document.execCommand("copy");
      selection.removeAllRanges();
      document.body.removeChild(container);
      if (ok) return true;
    } else {
      document.body.removeChild(container);
    }
  } catch {
    // fallback to plain textarea below
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = url;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    return true;
  } catch {
    return false;
  }
}

export default function BlogShareBar({
  title,
  slug,
  size = "md",
}: BlogShareBarProps) {
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const showToast = (msg: string, isCopy = false) => {
    setFeedback(msg);
    if (isCopy) setCopied(true);
    setTimeout(() => {
      setFeedback(null);
      setCopied(false);
    }, 2200);
  };

  const handleWhatsApp = () => {
    const url = getPostUrl(slug);
    const text = encodeURIComponent(url);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const handleFacebook = () => {
    const url = encodeURIComponent(getPostUrl(slug));
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleInstagram = async () => {
    const url = getPostUrl(slug);
    await copyRichLink(url);
    showToast("Link copied for Instagram!");
    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    const url = getPostUrl(slug);
    const ok = await copyRichLink(url);
    if (ok) {
      showToast("Link copied!", true);
    }
  };

  const btnSize = size === "sm" ? "w-7 h-7" : "w-9 h-9";
  const iconSize = size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4";

  return (
    <div
      className="relative inline-flex items-center gap-1.5 sm:gap-2 shrink-0"
      aria-label={`Share ${title}`}
    >
      {feedback && (
        <span className="absolute -top-8 right-0 whitespace-nowrap px-2.5 py-1 rounded-md bg-black/90 border border-emerald-500/40 text-[10px] font-sans font-medium text-emerald-300 shadow-lg z-30 pointer-events-none">
          {feedback}
        </span>
      )}

      {/* WhatsApp */}
      <button
        type="button"
        onClick={handleWhatsApp}
        title="Share on WhatsApp"
        aria-label="Share on WhatsApp"
        className={`${btnSize} rounded-full inline-flex items-center justify-center bg-[#25D366]/15 hover:bg-[#25D366] border border-[#25D366]/40 text-[#4ADE80] hover:text-[#0B0B0A] transition-all cursor-pointer`}
      >
        <svg viewBox="0 0 24 24" className={`${iconSize} fill-current`} aria-hidden="true">
          <path d="M12.031 2C6.506 2 2.012 6.486 2.012 12c0 1.768.462 3.494 1.341 5.016L2 22l5.121-1.34A9.96 9.96 0 0 0 12.031 22C17.556 22 22.05 17.514 22.05 12S17.556 2 12.031 2zm5.825 14.113c-.246.692-1.434 1.322-1.99 1.404-.508.075-1.168.107-1.885-.121-.434-.139-.99-.324-1.703-.632-2.996-1.294-4.953-4.318-5.103-4.518-.15-.2-1.219-1.622-1.219-3.095 0-1.473.77-2.196 1.044-2.495.274-.3.597-.374.796-.374.199 0 .398.002.573.01.184.009.43-.07.673.514.249.599.847 2.071.922 2.221.075.15.125.324.025.524-.1.2-.15.324-.299.499-.15.174-.314.39-.448.524-.15.149-.306.311-.131.611.174.3.775 1.279 1.664 2.071 1.143 1.019 2.106 1.335 2.405 1.484.299.15.473.125.648-.075.174-.2.747-.873.947-1.172.199-.3.398-.25.672-.15.274.1 1.743.822 2.042.972.299.15.498.224.573.349.075.125.075.724-.172 1.416z" />
        </svg>
      </button>

      {/* Instagram */}
      <button
        type="button"
        onClick={handleInstagram}
        title="Copy link & open Instagram"
        aria-label="Share on Instagram"
        className={`${btnSize} rounded-full inline-flex items-center justify-center bg-[#E1306C]/15 hover:bg-gradient-to-r hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] border border-[#E1306C]/40 text-[#F472B6] hover:text-white transition-all cursor-pointer`}
      >
        <svg viewBox="0 0 24 24" className={`${iconSize} fill-current`} aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      </button>

      {/* Facebook */}
      <button
        type="button"
        onClick={handleFacebook}
        title="Share on Facebook"
        aria-label="Share on Facebook"
        className={`${btnSize} rounded-full inline-flex items-center justify-center bg-[#1877F2]/15 hover:bg-[#1877F2] border border-[#1877F2]/40 text-[#60A5FA] hover:text-white transition-all cursor-pointer`}
      >
        <svg viewBox="0 0 24 24" className={`${iconSize} fill-current`} aria-hidden="true">
          <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
        </svg>
      </button>

      {/* Copy Link */}
      <button
        type="button"
        onClick={handleCopyLink}
        title="Copy blog link"
        aria-label="Copy blog link"
        className={`${btnSize} rounded-full inline-flex items-center justify-center border transition-all cursor-pointer ${
          copied
            ? "bg-emerald-500/20 border-emerald-500/45 text-emerald-300"
            : "bg-gold/15 hover:bg-gold border-gold/40 text-gold hover:text-[#0B0B0A]"
        }`}
      >
        {copied ? <Check className={iconSize} /> : <Link2 className={iconSize} />}
      </button>
    </div>
  );
}
