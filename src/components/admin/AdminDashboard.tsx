"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Save,
  RotateCcw,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Database,
  Lock,
  LayoutGrid,
  User,
  Sparkles,
  Layers,
  Disc,
  Video,
  Images,
  Briefcase,
  Mail,
  Inbox,
  BookOpen,
  Clock,
  Award,
  Share2,
} from "lucide-react";
import {
  DEFAULT_HOMEPAGE_DATA,
  type HomepageData,
} from "@/lib/homepage-types";
import {
  DEFAULT_ABOUT_DATA,
  type AboutPageData,
} from "@/lib/about-types";
import {
  DEFAULT_PORTFOLIO_DATA,
  type PortfolioPageData,
} from "@/lib/portfolio-types";
import {
  DEFAULT_RECIPES_DATA,
  type RecipesPageData,
} from "@/lib/recipes-types";
import {
  DEFAULT_VIDEO_ARCHIVE_DATA,
  type VideoArchivePageData,
} from "@/lib/videos-types";
import {
  DEFAULT_BLOG_DATA,
  type BlogPageData,
} from "@/lib/blog-types";
import {
  DEFAULT_CONTACT_PAGE_DATA,
  type ContactPageData,
} from "@/lib/contact-types";
import {
  DEFAULT_SOCIAL_DATA,
  type SocialMediaData,
} from "@/lib/social-types";
import type { StoredContactInquiry } from "@/lib/db";
import { HeroEditor, IntroEditor } from "./HeroAndIntroEditors";
import {
  CategoriesEditor,
  LatestWorkEditor,
  PlateShowcaseEditor,
  WorksMarqueeEditor,
} from "./GalleryEditors";
import {
  EnquiryEditor,
  FeaturedVideosEditor,
  ForkTheoryEditor,
  InquiriesViewer,
} from "./MediaProwessEnquiryEditors";
import {
  AboutBiographyEditor,
  AboutHeroEditor,
  AboutPhilosophyEditor,
  AboutTimelineEditor,
} from "./AboutEditors";
import {
  PortfolioCategoriesEditor,
  PortfolioHeaderEditor,
  PortfolioImagesEditor,
} from "./PortfolioEditors";
import {
  RecipesListEditor,
  RecipesSettingsEditor,
} from "./RecipesEditors";
import {
  VideosHeaderEditor,
  VideosListEditor,
} from "./VideosEditors";
import {
  BlogHeaderEditor,
  BlogPostsEditor,
} from "./BlogEditors";
import {
  ContactPageFormEditor,
  ContactPageHeaderAndDetailsEditor,
} from "./ContactPageEditors";
import { SocialMediaEditor } from "./SocialEditors";

type PageMode =
  | "homepage"
  | "about"
  | "portfolio"
  | "recipes"
  | "videos"
  | "blog"
  | "contact"
  | "social"
  | "inquiries";

type HomeSectionTab =
  | "hero"
  | "intro"
  | "categories"
  | "latestWork"
  | "plateShowcase"
  | "featuredVideos"
  | "worksMarquee"
  | "forkTheory"
  | "enquiry";

type AboutSectionTab = "aboutHero" | "aboutBio" | "aboutTimeline" | "aboutPhilosophy";
type PortfolioSectionTab = "portfolioImages" | "portfolioCategories" | "portfolioHeader";
type RecipesSectionTab = "recipesList" | "recipesSettings";
type VideosSectionTab = "videosList" | "videosHeader";
type BlogSectionTab = "blogPosts" | "blogHeader";
type ContactSectionTab = "contactDetails" | "contactForm";

const HOME_TABS: {
  id: HomeSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "hero", label: "1. Hero Banner (3 Slides)", icon: LayoutGrid },
  { id: "intro", label: "2. About Me & Portraits", icon: User },
  { id: "categories", label: "3. 4-Category Showcase", icon: Sparkles },
  { id: "latestWork", label: "4. Latest Work Coverflow", icon: Layers },
  { id: "plateShowcase", label: "5. Signature Plate Slider", icon: Disc },
  { id: "featuredVideos", label: "6. Story in Motion Videos", icon: Video },
  { id: "worksMarquee", label: "7. Works 4-Col Gallery", icon: Images },
  { id: "forkTheory", label: "8. Prowess / ForkTheory", icon: Briefcase },
  { id: "enquiry", label: "9. Enquiry & Contact Info", icon: Mail },
];

const ABOUT_TABS: {
  id: AboutSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "aboutHero", label: "1. Editorial Hero & Portrait", icon: User },
  { id: "aboutBio", label: "2. Complete Biography & Banner", icon: BookOpen },
  { id: "aboutTimeline", label: "3. Career Timeline (11 Roles)", icon: Clock },
  { id: "aboutPhilosophy", label: "4. Philosophy, Pillars & CTA", icon: Award },
];

const PORTFOLIO_TABS: {
  id: PortfolioSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "portfolioImages", label: "1. Images (Add / Edit / Delete)", icon: Images },
  { id: "portfolioCategories", label: "2. Categories (Add / Rename / Delete)", icon: Layers },
  { id: "portfolioHeader", label: "3. Page Header & Text", icon: LayoutGrid },
];

const RECIPES_TABS: {
  id: RecipesSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "recipesList", label: "1. Recipes (Image, Name & Page)", icon: BookOpen },
  { id: "recipesSettings", label: "2. Header & Coming Soon Mode", icon: LayoutGrid },
];

const VIDEOS_TABS: {
  id: VideosSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "videosList", label: "1. YouTube Videos (Add / Edit / Delete)", icon: Video },
  { id: "videosHeader", label: "2. Page Header & Text", icon: LayoutGrid },
];

const BLOG_TABS: {
  id: BlogSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "blogPosts", label: "1. Blog Posts (Add / Edit / Delete)", icon: BookOpen },
  { id: "blogHeader", label: "2. Page Header & Text", icon: LayoutGrid },
];

const CONTACT_TABS: {
  id: ContactSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "contactDetails", label: "1. Header, Phone, Email & Address", icon: Mail },
  { id: "contactForm", label: "2. Form Text & Enquiry Options", icon: LayoutGrid },
];

export default function AdminDashboard() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [pageMode, setPageMode] = useState<PageMode>("homepage");
  const [homeTab, setHomeTab] = useState<HomeSectionTab>("hero");
  const [aboutTab, setAboutTab] = useState<AboutSectionTab>("aboutHero");
  const [portfolioTab, setPortfolioTab] = useState<PortfolioSectionTab>("portfolioImages");
  const [recipesTab, setRecipesTab] = useState<RecipesSectionTab>("recipesList");
  const [videosTab, setVideosTab] = useState<VideosSectionTab>("videosList");
  const [blogTab, setBlogTab] = useState<BlogSectionTab>("blogPosts");
  const [contactTab, setContactTab] = useState<ContactSectionTab>("contactDetails");

  const [homeData, setHomeData] = useState<HomepageData>(DEFAULT_HOMEPAGE_DATA);
  const [aboutData, setAboutData] = useState<AboutPageData>(DEFAULT_ABOUT_DATA);
  const [portfolioData, setPortfolioData] = useState<PortfolioPageData>(DEFAULT_PORTFOLIO_DATA);
  const [recipesData, setRecipesData] = useState<RecipesPageData>(DEFAULT_RECIPES_DATA);
  const [videosData, setVideosData] = useState<VideoArchivePageData>(DEFAULT_VIDEO_ARCHIVE_DATA);
  const [blogData, setBlogData] = useState<BlogPageData>(DEFAULT_BLOG_DATA);
  const [contactData, setContactData] = useState<ContactPageData>(DEFAULT_CONTACT_PAGE_DATA);
  const [socialData, setSocialData] = useState<SocialMediaData>(DEFAULT_SOCIAL_DATA);
  const [inquiries, setInquiries] = useState<StoredContactInquiry[]>([]);
  const [dbConnected, setDbConnected] = useState<boolean | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadAllCmsData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [homeRes, aboutRes, portfolioRes, recipesRes, videosRes, blogRes, contactRes, socialRes] = await Promise.all([
        fetch("/api/admin/homepage", { cache: "no-store" }),
        fetch("/api/admin/about", { cache: "no-store" }),
        fetch("/api/admin/portfolio", { cache: "no-store" }),
        fetch("/api/admin/recipes", { cache: "no-store" }),
        fetch("/api/admin/videos", { cache: "no-store" }),
        fetch("/api/admin/blog", { cache: "no-store" }),
        fetch("/api/admin/contact", { cache: "no-store" }),
        fetch("/api/admin/social", { cache: "no-store" }),
      ]);

      if (
        homeRes.status === 401 ||
        aboutRes.status === 401 ||
        portfolioRes.status === 401 ||
        recipesRes.status === 401 ||
        videosRes.status === 401 ||
        blogRes.status === 401 ||
        contactRes.status === 401 ||
        socialRes.status === 401
      ) {
        setAuthenticated(false);
        return;
      }

      const homeJson = (await homeRes.json()) as {
        success?: boolean;
        data?: HomepageData;
        dbStatus?: { success: boolean };
        inquiries?: StoredContactInquiry[];
      };
      const aboutJson = (await aboutRes.json()) as {
        success?: boolean;
        data?: AboutPageData;
      };
      const portfolioJson = (await portfolioRes.json()) as {
        success?: boolean;
        data?: PortfolioPageData;
      };
      const recipesJson = (await recipesRes.json()) as {
        success?: boolean;
        data?: RecipesPageData;
      };
      const videosJson = (await videosRes.json()) as {
        success?: boolean;
        data?: VideoArchivePageData;
      };
      const blogJson = (await blogRes.json()) as {
        success?: boolean;
        data?: BlogPageData;
      };
      const contactJson = (await contactRes.json()) as {
        success?: boolean;
        data?: ContactPageData;
      };
      const socialJson = (await socialRes.json()) as {
        success?: boolean;
        data?: SocialMediaData;
      };

      if (homeJson.success && homeJson.data) {
        setHomeData(homeJson.data);
        setDbConnected(Boolean(homeJson.dbStatus?.success));
        setInquiries(homeJson.inquiries || []);
      }
      if (aboutJson.success && aboutJson.data) {
        setAboutData(aboutJson.data);
      }
      if (portfolioJson.success && portfolioJson.data) {
        setPortfolioData(portfolioJson.data);
      }
      if (recipesJson.success && recipesJson.data) {
        setRecipesData(recipesJson.data);
      }
      if (videosJson.success && videosJson.data) {
        setVideosData(videosJson.data);
      }
      if (blogJson.success && blogJson.data) {
        setBlogData(blogJson.data);
      }
      if (contactJson.success && contactJson.data) {
        setContactData(contactJson.data);
      }
      if (socialJson.success && socialJson.data) {
        setSocialData(socialJson.data);
      }
    } catch {
      setStatusBanner({
        type: "error",
        text: "Failed to load CMS settings.",
      });
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" });
        const json = (await res.json()) as { authenticated?: boolean };
        if (json.authenticated) {
          setAuthenticated(true);
          await loadAllCmsData();
        }
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [loadAllCmsData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const json = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !json.success) {
        setLoginError(json.message || "Invalid credentials.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await loadAllCmsData();
    } catch {
      setLoginError("Unable to reach authentication server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setStatusBanner(null);
  };

  const handleSave = async () => {
    if (pageMode === "inquiries") return;
    setSaving(true);
    setStatusBanner(null);
    const endpoint =
      pageMode === "homepage"
        ? "/api/admin/homepage"
        : pageMode === "about"
        ? "/api/admin/about"
        : pageMode === "portfolio"
        ? "/api/admin/portfolio"
        : pageMode === "recipes"
        ? "/api/admin/recipes"
        : pageMode === "videos"
        ? "/api/admin/videos"
        : pageMode === "blog"
        ? "/api/admin/blog"
        : pageMode === "social"
        ? "/api/admin/social"
        : "/api/admin/contact";
    const payload =
      pageMode === "homepage"
        ? homeData
        : pageMode === "about"
        ? aboutData
        : pageMode === "portfolio"
        ? portfolioData
        : pageMode === "recipes"
        ? recipesData
        : pageMode === "videos"
        ? videosData
        : pageMode === "blog"
        ? blogData
        : pageMode === "social"
        ? socialData
        : contactData;

    try {
      const res = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        success?: boolean;
        data?:
          | HomepageData
          | AboutPageData
          | PortfolioPageData
          | RecipesPageData
          | VideoArchivePageData
          | BlogPageData
          | ContactPageData
          | SocialMediaData;
        message?: string;
        dbSaved?: boolean;
      };
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Save failed");
      }
      if (json.data) {
        if (pageMode === "homepage") {
          setHomeData(json.data as HomepageData);
        } else if (pageMode === "about") {
          setAboutData(json.data as AboutPageData);
        } else if (pageMode === "portfolio") {
          setPortfolioData(json.data as PortfolioPageData);
        } else if (pageMode === "recipes") {
          setRecipesData(json.data as RecipesPageData);
        } else if (pageMode === "videos") {
          setVideosData(json.data as VideoArchivePageData);
        } else if (pageMode === "blog") {
          setBlogData(json.data as BlogPageData);
        } else if (pageMode === "social") {
          setSocialData(json.data as SocialMediaData);
        } else {
          setContactData(json.data as ContactPageData);
        }
      }
      if (typeof json.dbSaved === "boolean") setDbConnected(json.dbSaved);
      setStatusBanner({
        type: "success",
        text: json.message || "Saved and published live!",
      });
    } catch (err: unknown) {
      setStatusBanner({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save changes.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (pageMode === "inquiries") return;
    const label =
      pageMode === "homepage"
        ? "Homepage"
        : pageMode === "about"
        ? "About Us"
        : pageMode === "portfolio"
        ? "Portfolio"
        : pageMode === "recipes"
        ? "Recipes"
        : pageMode === "videos"
        ? "Video Archive"
        : pageMode === "blog"
        ? "Blog"
        : pageMode === "social"
        ? "Social Media"
        : "Contact Page";
    if (!window.confirm(`Reset all ${label} sections and items back to default?`)) {
      return;
    }
    setResetting(true);
    setStatusBanner(null);
    const endpoint =
      pageMode === "homepage"
        ? "/api/admin/homepage"
        : pageMode === "about"
        ? "/api/admin/about"
        : pageMode === "portfolio"
        ? "/api/admin/portfolio"
        : pageMode === "recipes"
        ? "/api/admin/recipes"
        : pageMode === "videos"
        ? "/api/admin/videos"
        : pageMode === "blog"
        ? "/api/admin/blog"
        : pageMode === "social"
        ? "/api/admin/social"
        : "/api/admin/contact";

    try {
      const res = await fetch(endpoint, { method: "DELETE" });
      const json = (await res.json()) as {
        success?: boolean;
        data?:
          | HomepageData
          | AboutPageData
          | PortfolioPageData
          | RecipesPageData
          | VideoArchivePageData
          | BlogPageData
          | ContactPageData
          | SocialMediaData;
        message?: string;
      };
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Reset failed");
      }
      if (json.data) {
        if (pageMode === "homepage") {
          setHomeData(json.data as HomepageData);
        } else if (pageMode === "about") {
          setAboutData(json.data as AboutPageData);
        } else if (pageMode === "portfolio") {
          setPortfolioData(json.data as PortfolioPageData);
        } else if (pageMode === "recipes") {
          setRecipesData(json.data as RecipesPageData);
        } else if (pageMode === "videos") {
          setVideosData(json.data as VideoArchivePageData);
        } else if (pageMode === "blog") {
          setBlogData(json.data as BlogPageData);
        } else if (pageMode === "social") {
          setSocialData(json.data as SocialMediaData);
        } else {
          setContactData(json.data as ContactPageData);
        }
      }
      setStatusBanner({
        type: "success",
        text: json.message || `${label} reset to defaults.`,
      });
    } catch (err: unknown) {
      setStatusBanner({
        type: "error",
        text: err instanceof Error ? err.message : "Reset failed.",
      });
    } finally {
      setResetting(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#0B0B0A] flex items-center justify-center text-white">
        <Loader2 className="w-7 h-7 text-gold animate-spin" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0B0B0A] flex items-center justify-center px-4 py-28">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md p-8 rounded-3xl bg-[#141413] border border-white/10 shadow-2xl space-y-6"
        >
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center text-gold mx-auto">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="font-serif text-3xl text-white tracking-wide">
              Website Admin CMS
            </h1>
            <p className="text-xs text-white/60">
              Sign in to edit Homepage, About Us, images, and contact inquiries
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-2.5 text-sm text-white focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gold mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl bg-black/50 border border-white/15 px-4 py-2.5 text-sm text-white focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full py-3 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] font-semibold text-sm uppercase tracking-widest transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {loggingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
            <span>{loggingIn ? "Signing In..." : "Sign In"}</span>
          </button>
        </form>
      </div>
    );
  }

  const previewHref =
    pageMode === "about"
      ? "/about"
      : pageMode === "portfolio"
      ? "/portfolio"
      : pageMode === "recipes"
      ? "/recipes"
      : pageMode === "videos"
      ? "/video-archive"
      : pageMode === "blog"
      ? "/blog"
      : pageMode === "contact"
      ? "/contact"
      : "/";
  const activePageLabel =
    pageMode === "about"
      ? "About Us"
      : pageMode === "portfolio"
      ? "Portfolio"
      : pageMode === "recipes"
      ? "Recipes"
      : pageMode === "videos"
      ? "Video Archive"
      : pageMode === "blog"
      ? "Blog"
      : pageMode === "contact"
      ? "Contact Page"
      : pageMode === "social"
      ? "Social Media"
      : "Homepage";

  return (
    <div className="min-h-screen bg-[#0B0B0A] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1440px] mx-auto space-y-6">
        {/* Top Action Bar */}
        <div className="p-5 rounded-2xl bg-[#141413] border border-white/10 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="font-serif text-2xl sm:text-3xl text-white">
                  Chef Anand Kumar — Admin CMS
                </h1>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                    dbConnected
                      ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
                      : "bg-amber-500/15 border-amber-500/35 text-amber-300"
                  }`}
                >
                  <Database className="w-3 h-3" />
                  {dbConnected ? "PostgreSQL Connected" : "Local JSON Sync (DB on Host)"}
                </span>
              </div>
              <p className="text-xs text-white/60 mt-1">
                Edit every section, text, timeline milestone, link, video, and HD image — changes go live immediately.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={previewHref}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-medium text-white transition-colors"
              >
                <span>View {activePageLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              {pageMode !== "inquiries" && (
                <>
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={resetting}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-medium text-white/80 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{resetting ? "Resetting..." : "Reset Defaults"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {saving ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>{saving ? "Saving..." : `Save ${activePageLabel}`}</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-xs font-medium text-red-300 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </div>

          {/* Page Switcher Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setPageMode("homepage");
                setStatusBanner(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                pageMode === "homepage"
                  ? "bg-gold text-[#0B0B0A]"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              Homepage (9 Sections)
            </button>
            <button
              type="button"
              onClick={() => {
                setPageMode("about");
                setStatusBanner(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                pageMode === "about"
                  ? "bg-gold text-[#0B0B0A]"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              About Us (4 Sections)
            </button>
            <button
              type="button"
              onClick={() => {
                setPageMode("portfolio");
                setStatusBanner(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                pageMode === "portfolio"
                  ? "bg-gold text-[#0B0B0A]"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              Portfolio ({portfolioData.categories.length} Categories • {portfolioData.items.length} Images)
            </button>
            <button
              type="button"
              onClick={() => {
                setPageMode("recipes");
                setStatusBanner(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                pageMode === "recipes"
                  ? "bg-gold text-[#0B0B0A]"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              Recipes ({recipesData.recipes.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setPageMode("videos");
                setStatusBanner(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                pageMode === "videos"
                  ? "bg-gold text-[#0B0B0A]"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              Videos ({videosData.videos.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setPageMode("blog");
                setStatusBanner(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                pageMode === "blog"
                  ? "bg-gold text-[#0B0B0A]"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              Blog ({blogData.posts.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setPageMode("contact");
                setStatusBanner(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                pageMode === "contact"
                  ? "bg-gold text-[#0B0B0A]"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              Contact Page
            </button>
            <button
              type="button"
              onClick={() => {
                setPageMode("social");
                setStatusBanner(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                pageMode === "social"
                  ? "bg-gold text-[#0B0B0A]"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Social Media ({socialData.links.length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPageMode("inquiries");
                setStatusBanner(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                pageMode === "inquiries"
                  ? "bg-gold text-[#0B0B0A]"
                  : "bg-white/5 text-white/75 hover:bg-white/10"
              }`}
            >
              <Inbox className="w-3.5 h-3.5" />
              <span>Contact Inquiries ({inquiries.length})</span>
            </button>
          </div>
        </div>

        {statusBanner && (
          <div
            className={`p-4 rounded-xl border text-sm flex items-center gap-2.5 ${
              statusBanner.type === "success"
                ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-200"
                : "bg-red-500/15 border-red-500/35 text-red-200"
            }`}
          >
            {statusBanner.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{statusBanner.text}</span>
          </div>
        )}

        {/* Workspace */}
        {pageMode === "inquiries" ? (
          <div className="p-6 rounded-2xl bg-[#141413] border border-white/10">
            <InquiriesViewer inquiries={inquiries} />
          </div>
        ) : pageMode === "social" ? (
          <div className="p-6 rounded-2xl bg-[#141413] border border-white/10">
            {loadingData ? (
              <div className="py-20 flex items-center justify-center">
                <Loader2 className="w-7 h-7 text-gold animate-spin" />
              </div>
            ) : (
              <SocialMediaEditor data={socialData} onChange={setSocialData} />
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <aside className="lg:col-span-3 p-3 rounded-2xl bg-[#141413] border border-white/10 space-y-1 lg:sticky lg:top-24">
              {pageMode === "homepage"
                ? HOME_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = homeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setHomeTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "bg-gold text-[#0B0B0A] font-semibold"
                            : "text-white/75 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })
                : pageMode === "about"
                ? ABOUT_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = aboutTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setAboutTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "bg-gold text-[#0B0B0A] font-semibold"
                            : "text-white/75 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })
                : pageMode === "portfolio"
                ? PORTFOLIO_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = portfolioTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPortfolioTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "bg-gold text-[#0B0B0A] font-semibold"
                            : "text-white/75 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })
                : pageMode === "recipes"
                ? RECIPES_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = recipesTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setRecipesTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "bg-gold text-[#0B0B0A] font-semibold"
                            : "text-white/75 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })
                : pageMode === "videos"
                ? VIDEOS_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = videosTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setVideosTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "bg-gold text-[#0B0B0A] font-semibold"
                            : "text-white/75 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })
                : pageMode === "blog"
                ? BLOG_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = blogTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setBlogTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "bg-gold text-[#0B0B0A] font-semibold"
                            : "text-white/75 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })
                : CONTACT_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = contactTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setContactTab(tab.id)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                          isActive
                            ? "bg-gold text-[#0B0B0A] font-semibold"
                            : "text-white/75 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })}
            </aside>

            <section className="lg:col-span-9 p-6 rounded-2xl bg-[#141413] border border-white/10">
              {loadingData ? (
                <div className="py-20 flex items-center justify-center">
                  <Loader2 className="w-7 h-7 text-gold animate-spin" />
                </div>
              ) : pageMode === "homepage" ? (
                <>
                  {homeTab === "hero" && (
                    <HeroEditor
                      data={homeData.hero}
                      onChange={(hero) => setHomeData({ ...homeData, hero })}
                    />
                  )}
                  {homeTab === "intro" && (
                    <IntroEditor
                      data={homeData.intro}
                      onChange={(intro) => setHomeData({ ...homeData, intro })}
                    />
                  )}
                  {homeTab === "categories" && (
                    <CategoriesEditor
                      items={homeData.featuredCategories}
                      onChange={(featuredCategories) =>
                        setHomeData({ ...homeData, featuredCategories })
                      }
                    />
                  )}
                  {homeTab === "latestWork" && (
                    <LatestWorkEditor
                      data={homeData.latestWork}
                      onChange={(latestWork) =>
                        setHomeData({ ...homeData, latestWork })
                      }
                    />
                  )}
                  {homeTab === "plateShowcase" && (
                    <PlateShowcaseEditor
                      data={homeData.plateShowcase}
                      onChange={(plateShowcase) =>
                        setHomeData({ ...homeData, plateShowcase })
                      }
                    />
                  )}
                  {homeTab === "featuredVideos" && (
                    <FeaturedVideosEditor
                      data={homeData.featuredVideos}
                      onChange={(featuredVideos) =>
                        setHomeData({ ...homeData, featuredVideos })
                      }
                    />
                  )}
                  {homeTab === "worksMarquee" && (
                    <WorksMarqueeEditor
                      data={homeData.worksMarquee}
                      onChange={(worksMarquee) =>
                        setHomeData({ ...homeData, worksMarquee })
                      }
                    />
                  )}
                  {homeTab === "forkTheory" && (
                    <ForkTheoryEditor
                      data={homeData.forkTheory}
                      onChange={(forkTheory) =>
                        setHomeData({ ...homeData, forkTheory })
                      }
                    />
                  )}
                  {homeTab === "enquiry" && (
                    <EnquiryEditor
                      data={homeData.enquiry}
                      onChange={(enquiry) =>
                        setHomeData({ ...homeData, enquiry })
                      }
                    />
                  )}
                </>
              ) : pageMode === "about" ? (
                <>
                  {aboutTab === "aboutHero" && (
                    <AboutHeroEditor
                      data={aboutData.hero}
                      onChange={(hero) => setAboutData({ ...aboutData, hero })}
                    />
                  )}
                  {aboutTab === "aboutBio" && (
                    <AboutBiographyEditor
                      data={aboutData.biography}
                      onChange={(biography) =>
                        setAboutData({ ...aboutData, biography })
                      }
                    />
                  )}
                  {aboutTab === "aboutTimeline" && (
                    <AboutTimelineEditor
                      data={aboutData.timeline}
                      onChange={(timeline) =>
                        setAboutData({ ...aboutData, timeline })
                      }
                    />
                  )}
                  {aboutTab === "aboutPhilosophy" && (
                    <AboutPhilosophyEditor
                      data={aboutData.philosophy}
                      onChange={(philosophy) =>
                        setAboutData({ ...aboutData, philosophy })
                      }
                    />
                  )}
                </>
              ) : pageMode === "portfolio" ? (
                <>
                  {portfolioTab === "portfolioImages" && (
                    <PortfolioImagesEditor
                      data={portfolioData}
                      onChange={setPortfolioData}
                    />
                  )}
                  {portfolioTab === "portfolioCategories" && (
                    <PortfolioCategoriesEditor
                      data={portfolioData}
                      onChange={setPortfolioData}
                    />
                  )}
                  {portfolioTab === "portfolioHeader" && (
                    <PortfolioHeaderEditor
                      data={portfolioData}
                      onChange={setPortfolioData}
                    />
                  )}
                </>
              ) : pageMode === "recipes" ? (
                <>
                  {recipesTab === "recipesList" && (
                    <RecipesListEditor
                      data={recipesData}
                      onChange={setRecipesData}
                    />
                  )}
                  {recipesTab === "recipesSettings" && (
                    <RecipesSettingsEditor
                      data={recipesData}
                      onChange={setRecipesData}
                    />
                  )}
                </>
              ) : pageMode === "videos" ? (
                <>
                  {videosTab === "videosList" && (
                    <VideosListEditor
                      data={videosData}
                      onChange={setVideosData}
                    />
                  )}
                  {videosTab === "videosHeader" && (
                    <VideosHeaderEditor
                      data={videosData}
                      onChange={setVideosData}
                    />
                  )}
                </>
              ) : pageMode === "blog" ? (
                <>
                  {blogTab === "blogPosts" && (
                    <BlogPostsEditor
                      data={blogData}
                      onChange={setBlogData}
                    />
                  )}
                  {blogTab === "blogHeader" && (
                    <BlogHeaderEditor
                      data={blogData}
                      onChange={setBlogData}
                    />
                  )}
                </>
              ) : (
                <>
                  {contactTab === "contactDetails" && (
                    <ContactPageHeaderAndDetailsEditor
                      data={contactData}
                      onChange={setContactData}
                    />
                  )}
                  {contactTab === "contactForm" && (
                    <ContactPageFormEditor
                      data={contactData}
                      onChange={setContactData}
                    />
                  )}
                </>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
