"use client";

import { useState } from "react";
import { Share2, Check, Link2, X } from "lucide-react";

interface BlogShareBarProps {
  title: string;
  slug: string;
  variant?: "full" | "compact";
}

function getPostUrl(slug: string): string {
  if (typeof window !== "undefined") {
    return `${window.location.origin}/blog/${slug}`;
  }
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.chefanandkumar.com";
  return `${base.replace(/\/$/, "")}/blog/${slug}`;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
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
  variant = "full",
}: BlogShareBarProps) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const showToast = (msg: string, isCopy = false) => {
    setFeedback(msg);
    if (isCopy) setCopied(true);
    setTimeout(() => {
      setFeedback(null);
      setCopied(false);
    }, 2600);
  };

  const handleWhatsApp = () => {
    const url = getPostUrl(slug);
    const text = encodeURIComponent(`${title}\n\nRead more: ${url}`);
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
    await copyText(url);
    showToast("Link copied — paste in Instagram!");
    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    const url = getPostUrl(slug);
    const ok = await copyText(url);
    if (ok) {
      showToast("Link copied!", true);
    }
  };

  const buttons = (
    <div className="flex flex-wrap items-center gap-2">
      {/* WhatsApp */}
      <button
        type="button"
        onClick={handleWhatsApp}
        title="Share on WhatsApp"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] border border-[#25D366]/40 text-[#4ADE80] hover:text-[#0B0B0A] text-xs font-medium transition-all cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M12.031 2C6.506 2 2.012 6.486 2.012 12c0 1.768.462 3.494 1.341 5.016L2 22l5.121-1.34A9.96 9.96 0 0 0 12.031 22C17.556 22 22.05 17.514 22.05 12S17.556 2 12.031 2zm5.825 14.113c-.246.692-1.434 1.322-1.99 1.404-.508.075-1.168.107-1.885-.121-.434-.139-.99-.324-1.703-.632-2.996-1.294-4.953-4.318-5.103-4.518-.15-.2-1.219-1.622-1.219-3.095 0-1.473.77-2.196 1.044-2.495.274-.3.597-.374.796-.374.199 0 .398.002.573.01.184.009.43-.07.673.514.249.599.847 2.071.922 2.221.075.15.125.324.025.524-.1.2-.15.324-.299.499-.15.174-.314.39-.448.524-.15.149-.306.311-.131.611.174.3.775 1.279 1.664 2.071 1.143 1.019 2.106 1.335 2.405 1.484.299.15.473.125.648-.075.174-.2.747-.873.947-1.172.199-.3.398-.25.672-.15.274.1 1.743.822 2.042.972.299.15.498.224.573.349.075.125.075.724-.172 1.416z" />
        </svg>
        <span>WhatsApp</span>
      </button>

      {/* Instagram */}
      <button
        type="button"
        onClick={handleInstagram}
        title="Copy link & open Instagram"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E1306C]/15 hover:bg-gradient-to-r hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] border border-[#E1306C]/40 text-[#F472B6] hover:text-white text-xs font-medium transition-all cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
        <span>Instagram</span>
      </button>

      {/* Facebook */}
      <button
        type="button"
        onClick={handleFacebook}
        title="Share on Facebook"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1877F2]/15 hover:bg-[#1877F2] border border-[#1877F2]/40 text-[#60A5FA] hover:text-white text-xs font-medium transition-all cursor-pointer"
      >
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
        </svg>
        <span>Facebook</span>
      </button>

      {/* Copy Link */}
      <button
        type="button"
        onClick={handleCopyLink}
        title="Copy blog link"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-all cursor-pointer ${
          copied
            ? "bg-emerald-500/20 border-emerald-500/45 text-emerald-300"
            : "bg-gold/15 hover:bg-gold border-gold/40 text-gold hover:text-[#0B0B0A]"
        }`}
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
        <span>{copied ? "Copied!" : "Copy Link"}</span>
      </button>
    </div>
  );

  if (variant === "compact") {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 hover:bg-gold/15 border border-white/10 hover:border-gold/40 font-sans text-[11px] uppercase tracking-widest text-ivory/75 hover:text-[#DCA54C] transition-colors cursor-pointer"
          aria-label={`Share ${title}`}
        >
          {open ? <X className="w-3 h-3" /> : <Share2 className="w-3 h-3" />}
          <span>Share</span>
        </button>

        {open && (
          <div className="mt-3 p-3 rounded-xl bg-[#0D0D0C] border border-gold/30 shadow-xl space-y-2">
            {buttons}
            {feedback && (
              <p className="text-[11px] text-emerald-300 font-medium">{feedback}</p>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-[#DCA54C] font-semibold">
          <Share2 className="w-4 h-4" />
          <span>Share This Article</span>
        </div>
        {feedback && (
          <span className="text-xs text-emerald-300 font-medium">{feedback}</span>
        )}
      </div>
      {buttons}
    </div>
  );
}
