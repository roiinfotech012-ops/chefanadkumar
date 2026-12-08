"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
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
  LayoutDashboard,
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
  ChevronDown,
  ChevronRight,
  PanelLeft,
  UtensilsCrossed,
  FileText,
  FileCheck2,
  FilePenLine,
  Plus,
  X,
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
  | "dashboard"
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
  { id: "hero", label: "Hero Banner Slides", icon: LayoutGrid },
  { id: "intro", label: "About Me & Portraits", icon: User },
  { id: "categories", label: "4-Category Showcase", icon: Sparkles },
  { id: "latestWork", label: "Latest Work Coverflow", icon: Layers },
  { id: "plateShowcase", label: "Signature Plate Slider", icon: Disc },
  { id: "featuredVideos", label: "Story in Motion Videos", icon: Video },
  { id: "worksMarquee", label: "Works 4-Col Gallery", icon: Images },
  { id: "forkTheory", label: "Prowess / ForkTheory", icon: Briefcase },
  { id: "enquiry", label: "Enquiry & Contact Info", icon: Mail },
];

const ABOUT_TABS: {
  id: AboutSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "aboutHero", label: "Editorial Hero & Portrait", icon: User },
  { id: "aboutBio", label: "Biography & Banner", icon: BookOpen },
  { id: "aboutTimeline", label: "Career Timeline", icon: Clock },
  { id: "aboutPhilosophy", label: "Philosophy & Pillars", icon: Award },
];

const PORTFOLIO_TABS: {
  id: PortfolioSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "portfolioImages", label: "Gallery Photos", icon: Images },
  { id: "portfolioCategories", label: "Categories", icon: Layers },
  { id: "portfolioHeader", label: "Page Header & Text", icon: LayoutGrid },
];

const RECIPES_TABS: {
  id: RecipesSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "recipesList", label: "Manage Recipes", icon: UtensilsCrossed },
  { id: "recipesSettings", label: "Header & Coming Soon", icon: LayoutGrid },
];

const VIDEOS_TABS: {
  id: VideosSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "videosList", label: "YouTube Videos", icon: Video },
  { id: "videosHeader", label: "Page Header & Text", icon: LayoutGrid },
];

const BLOG_TABS: {
  id: BlogSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "blogPosts", label: "Blog Posts", icon: BookOpen },
  { id: "blogHeader", label: "Page Header & Text", icon: LayoutGrid },
];

const CONTACT_TABS: {
  id: ContactSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "contactDetails", label: "Phone, Email & Address", icon: Mail },
  { id: "contactForm", label: "Form & Enquiry Options", icon: LayoutGrid },
];

export default function AdminDashboard() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    homepage: false,
    about: false,
    portfolio: false,
    recipes: false,
    videos: false,
    blog: true,
    contact: false,
  });

  const [pageMode, setPageMode] = useState<PageMode>("dashboard");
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

  const toggleGroup = (key: string) => {
    setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const navigateTo = (mode: PageMode, subTab?: string) => {
    setPageMode(mode);
    setStatusBanner(null);
    setMobileSidebarOpen(false);
    if (mode === "homepage" && subTab) setHomeTab(subTab as HomeSectionTab);
    if (mode === "about" && subTab) setAboutTab(subTab as AboutSectionTab);
    if (mode === "portfolio" && subTab) setPortfolioTab(subTab as PortfolioSectionTab);
    if (mode === "recipes" && subTab) setRecipesTab(subTab as RecipesSectionTab);
    if (mode === "videos" && subTab) setVideosTab(subTab as VideosSectionTab);
    if (mode === "blog" && subTab) setBlogTab(subTab as BlogSectionTab);
    if (mode === "contact" && subTab) setContactTab(subTab as ContactSectionTab);
    if (mode !== "dashboard" && mode !== "social" && mode !== "inquiries") {
      setExpandedGroups((prev) => ({ ...prev, [mode]: true }));
    }
  };

  const loadAllCmsData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [
        homeRes,
        aboutRes,
        portfolioRes,
        recipesRes,
        videosRes,
        blogRes,
        contactRes,
        socialRes,
      ] = await Promise.all([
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
      const aboutJson = (await aboutRes.json()) as { success?: boolean; data?: AboutPageData };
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
      const blogJson = (await blogRes.json()) as { success?: boolean; data?: BlogPageData };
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
      if (aboutJson.success && aboutJson.data) setAboutData(aboutJson.data);
      if (portfolioJson.success && portfolioJson.data) setPortfolioData(portfolioJson.data);
      if (recipesJson.success && recipesJson.data) setRecipesData(recipesJson.data);
      if (videosJson.success && videosJson.data) setVideosData(videosJson.data);
      if (blogJson.success && blogJson.data) setBlogData(blogJson.data);
      if (contactJson.success && contactJson.data) setContactData(contactJson.data);
      if (socialJson.success && socialJson.data) setSocialData(socialJson.data);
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
    if (pageMode === "inquiries" || pageMode === "dashboard") return;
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
        if (pageMode === "homepage") setHomeData(json.data as HomepageData);
        else if (pageMode === "about") setAboutData(json.data as AboutPageData);
        else if (pageMode === "portfolio") setPortfolioData(json.data as PortfolioPageData);
        else if (pageMode === "recipes") setRecipesData(json.data as RecipesPageData);
        else if (pageMode === "videos") setVideosData(json.data as VideoArchivePageData);
        else if (pageMode === "blog") setBlogData(json.data as BlogPageData);
        else if (pageMode === "social") setSocialData(json.data as SocialMediaData);
        else setContactData(json.data as ContactPageData);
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
    if (pageMode === "inquiries" || pageMode === "dashboard") return;
    const label = activePageLabel;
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
        if (pageMode === "homepage") setHomeData(json.data as HomepageData);
        else if (pageMode === "about") setAboutData(json.data as AboutPageData);
        else if (pageMode === "portfolio") setPortfolioData(json.data as PortfolioPageData);
        else if (pageMode === "recipes") setRecipesData(json.data as RecipesPageData);
        else if (pageMode === "videos") setVideosData(json.data as VideoArchivePageData);
        else if (pageMode === "blog") setBlogData(json.data as BlogPageData);
        else if (pageMode === "social") setSocialData(json.data as SocialMediaData);
        else setContactData(json.data as ContactPageData);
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
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center text-[#1B6B44]">
        <Loader2 className="w-7 h-7 animate-spin" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex flex-col">
        <div className="h-14 bg-[#1B6B44] px-6 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 rounded-full bg-[#141413] p-0.5 overflow-hidden">
              <Image
                src="/images/logo-bright.png"
                alt="Chef Anand Admin"
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <span className="font-sans text-sm font-semibold tracking-wide">
              CHEF ANAND ADMIN — Content Manager
            </span>
          </div>
          <Link
            href="/"
            className="text-xs text-white/85 hover:text-white inline-flex items-center gap-1.5"
          >
            <span>Back to Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-md p-8 rounded-2xl bg-white border border-[#E6E2D8] shadow-[0_10px_35px_rgba(0,0,0,0.06)] space-y-6"
          >
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#1B6B44]/10 border border-[#1B6B44]/25 flex items-center justify-center text-[#1B6B44] mx-auto">
                <Lock className="w-5 h-5" />
              </div>
              <h1 className="font-sans text-2xl font-bold text-[#1F2421]">
                Admin Sign In
              </h1>
              <p className="text-xs text-[#6B746E]">
                Manage Chef Anand Kumar website content, media, and enquiries
              </p>
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#3C443F] mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#DCD8CE] px-4 py-2.5 text-sm text-[#1F2421] focus:border-[#1B6B44] focus:outline-none focus:ring-2 focus:ring-[#1B6B44]/15"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#3C443F] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#DCD8CE] px-4 py-2.5 text-sm text-[#1F2421] focus:border-[#1B6B44] focus:outline-none focus:ring-2 focus:ring-[#1B6B44]/15"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full py-3 rounded-xl bg-[#1B6B44] hover:bg-[#155636] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              <span>{loggingIn ? "Signing In..." : "Sign In"}</span>
            </button>
          </form>
        </div>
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
    pageMode === "dashboard"
      ? "Dashboard"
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
      : pageMode === "contact"
      ? "Contact Page"
      : pageMode === "social"
      ? "Social Media"
      : pageMode === "inquiries"
      ? "Enquiries"
      : "Homepage";

  const activeSubLabel =
    pageMode === "homepage"
      ? HOME_TABS.find((t) => t.id === homeTab)?.label
      : pageMode === "about"
      ? ABOUT_TABS.find((t) => t.id === aboutTab)?.label
      : pageMode === "portfolio"
      ? PORTFOLIO_TABS.find((t) => t.id === portfolioTab)?.label
      : pageMode === "recipes"
      ? RECIPES_TABS.find((t) => t.id === recipesTab)?.label
      : pageMode === "videos"
      ? VIDEOS_TABS.find((t) => t.id === videosTab)?.label
      : pageMode === "blog"
      ? BLOG_TABS.find((t) => t.id === blogTab)?.label
      : pageMode === "contact"
      ? CONTACT_TABS.find((t) => t.id === contactTab)?.label
      : null;

  const breadcrumb = activeSubLabel
    ? `${activePageLabel} / ${activeSubLabel}`
    : activePageLabel;

  const publishedBlogs = blogData.posts.filter((p) => p.published !== false).length;
  const draftBlogs = blogData.posts.length - publishedBlogs;
  const heroSlidesCount = 3 + (homeData.hero.extraSlides?.length || 0);
  const enabledSocialCount = socialData.links.filter((l) => l.enabled !== false).length;

  const canSave = pageMode !== "dashboard" && pageMode !== "inquiries";

  const NAV_GROUPS: {
    key: PageMode;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    subTabs: { id: string; label: string; icon: React.ComponentType<{ className?: string }> }[];
    activeSub: string;
  }[] = [
    {
      key: "homepage",
      label: "Homepage",
      icon: LayoutGrid,
      subTabs: HOME_TABS,
      activeSub: homeTab,
    },
    {
      key: "about",
      label: "About Us",
      icon: User,
      subTabs: ABOUT_TABS,
      activeSub: aboutTab,
    },
    {
      key: "portfolio",
      label: "Portfolio",
      icon: Images,
      subTabs: PORTFOLIO_TABS,
      activeSub: portfolioTab,
    },
    {
      key: "recipes",
      label: "Recipes",
      icon: UtensilsCrossed,
      subTabs: RECIPES_TABS,
      activeSub: recipesTab,
    },
    {
      key: "videos",
      label: "Video Archive",
      icon: Video,
      subTabs: VIDEOS_TABS,
      activeSub: videosTab,
    },
    {
      key: "blog",
      label: "Blog",
      icon: BookOpen,
      subTabs: BLOG_TABS,
      activeSub: blogTab,
    },
    {
      key: "contact",
      label: "Contact Page",
      icon: Mail,
      subTabs: CONTACT_TABS,
      activeSub: contactTab,
    },
  ];

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-[#F3F1EC] text-[#2D3430] border-r border-[#E6E2D8]">
      {/* Brand Header */}
      <div className="h-14 px-4 flex items-center justify-between border-b border-[#E6E2D8] shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-9 h-9 rounded-full bg-[#141413] p-0.5 border border-[#C8A76B]/60 shrink-0 overflow-hidden">
            <Image
              src="/images/logo-bright.png"
              alt="Chef Anand Logo"
              fill
              unoptimized
              className="object-contain"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="text-xs font-bold text-[#1F2421] tracking-wide truncate">
              CHEF ANAND ADMIN
            </p>
            <p className="text-[11px] text-[#6B746E] truncate">Content Manager</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-[#525B55] hover:bg-black/5 cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Tree */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {/* Dashboard */}
        <button
          type="button"
          onClick={() => navigateTo("dashboard")}
          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
            pageMode === "dashboard"
              ? "bg-[#1B6B44]/12 text-[#1B6B44] font-semibold"
              : "text-[#3C443F] hover:bg-black/5"
          }`}
        >
          <LayoutDashboard className="w-4 h-4 shrink-0" />
          <span>Dashboard</span>
        </button>

        {/* Enquiries */}
        <button
          type="button"
          onClick={() => navigateTo("inquiries")}
          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
            pageMode === "inquiries"
              ? "bg-[#1B6B44]/12 text-[#1B6B44] font-semibold"
              : "text-[#3C443F] hover:bg-black/5"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <Inbox className="w-4 h-4 shrink-0" />
            <span>Enquiries</span>
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#1B6B44]/12 text-[#1B6B44]">
            {inquiries.length}
          </span>
        </button>

        {/* Accordion Page Groups */}
        {NAV_GROUPS.map((group) => {
          const GroupIcon = group.icon;
          const isOpen = Boolean(expandedGroups[group.key]);
          const isGroupActive = pageMode === group.key;

          return (
            <div key={group.key} className="space-y-0.5">
              <button
                type="button"
                onClick={() => toggleGroup(group.key)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                  isGroupActive
                    ? "bg-[#1B6B44]/10 text-[#1B6B44] font-semibold"
                    : "text-[#3C443F] hover:bg-black/5"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <GroupIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{group.label}</span>
                </span>
                {isOpen ? (
                  <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-70" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                )}
              </button>

              {isOpen && (
                <div className="ml-4 pl-2.5 border-l border-[#DDD8CC] space-y-0.5 py-0.5">
                  {group.subTabs.map((sub) => {
                    const SubIcon = sub.icon;
                    const isSubActive = isGroupActive && group.activeSub === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => navigateTo(group.key, sub.id)}
                        className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer text-left ${
                          isSubActive
                            ? "bg-[#1B6B44]/12 text-[#1B6B44] font-semibold"
                            : "text-[#525B55] hover:bg-black/5 hover:text-[#1F2421]"
                        }`}
                      >
                        <SubIcon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{sub.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {/* Social Media */}
        <button
          type="button"
          onClick={() => navigateTo("social")}
          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
            pageMode === "social"
              ? "bg-[#1B6B44]/12 text-[#1B6B44] font-semibold"
              : "text-[#3C443F] hover:bg-black/5"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <Share2 className="w-4 h-4 shrink-0" />
            <span>Social Media</span>
          </span>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/5 text-[#525B55]">
            {enabledSocialCount}
          </span>
        </button>
      </nav>

      {/* Bottom Profile & Logout Card */}
      <div className="p-3 border-t border-[#E6E2D8] shrink-0">
        <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-white border border-[#E6E2D8]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-[#1B6B44] text-white flex items-center justify-center shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="min-w-0 leading-tight">
              <p className="text-xs font-semibold text-[#1F2421] truncate">Site Admin</p>
              <p className="text-[10px] text-[#6B746E] truncate">anand_hotel@yahoo.com</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            className="p-1.5 rounded-lg text-[#525B55] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1F2421] flex">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          sidebarOpen ? "w-[260px]" : "w-0 overflow-hidden"
        }`}
      >
        <div className="fixed top-0 left-0 bottom-0 w-[260px] z-30">
          {sidebarOpen && renderSidebarContent()}
        </div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-[270px] max-w-[82vw] h-full shadow-2xl">
            {renderSidebarContent()}
          </div>
          <div
            className="flex-1 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setMobileSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Green Accent Header Bar */}
        <header className="sticky top-0 z-20 h-14 bg-[#1B6B44] text-white px-4 sm:px-6 flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileSidebarOpen((v) => !v);
                } else {
                  setSidebarOpen((v) => !v);
                }
              }}
              className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer shrink-0"
              aria-label="Toggle sidebar"
            >
              <PanelLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-medium tracking-wide truncate">
              {breadcrumb}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                dbConnected
                  ? "bg-white/15 text-white"
                  : "bg-amber-400/20 text-amber-100"
              }`}
            >
              <Database className="w-3 h-3" />
              {dbConnected ? "PostgreSQL Live" : "Local JSON Sync"}
            </span>

            <Link
              href={previewHref}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-medium text-white transition-colors"
            >
              <span className="hidden sm:inline">View Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            {canSave && (
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-[#F3F1EC] text-[#1B6B44] text-xs font-bold transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
              >
                {saving ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                <span>{saving ? "Saving..." : "Save"}</span>
              </button>
            )}
          </div>
        </header>

        {/* Page Body */}
        <div className="flex-1 p-5 sm:p-7 lg:p-8 max-w-[1360px] w-full mx-auto space-y-6">
          {/* Status Toast Banner */}
          {statusBanner && (
            <div
              className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-2.5 ${
                statusBanner.type === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-700"
              }`}
            >
              <div className="flex items-center gap-2">
                {statusBanner.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{statusBanner.text}</span>
              </div>
              <button
                type="button"
                onClick={() => setStatusBanner(null)}
                className="p-1 rounded hover:bg-black/5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {loadingData ? (
            <div className="py-24 flex items-center justify-center text-[#1B6B44]">
              <Loader2 className="w-7 h-7 animate-spin" />
            </div>
          ) : pageMode === "dashboard" ? (
            /* DASHBOARD OVERVIEW (Matching Reference Screenshot 1) */
            <div className="space-y-7">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#1F2421] tracking-tight">
                  Dashboard
                </h1>
                <p className="text-sm text-[#6B746E] mt-1">
                  Overview of your website content and enquiries.
                </p>
              </div>

              {/* 10 KPI Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                {[
                  {
                    count: blogData.posts.length,
                    title: "Total Blog Posts",
                    sub: "articles in the system",
                    icon: FileText,
                    tint: "bg-emerald-50 text-[#1B6B44]",
                    onClick: () => navigateTo("blog", "blogPosts"),
                  },
                  {
                    count: publishedBlogs,
                    title: "Published Blogs",
                    sub: "live on the website",
                    icon: FileCheck2,
                    tint: "bg-amber-50 text-amber-600",
                    onClick: () => navigateTo("blog", "blogPosts"),
                  },
                  {
                    count: draftBlogs,
                    title: "Draft Blogs",
                    sub: "drafts, hidden from site",
                    icon: FilePenLine,
                    tint: "bg-stone-100 text-stone-600",
                    onClick: () => navigateTo("blog", "blogPosts"),
                  },
                  {
                    count: portfolioData.items.length,
                    title: "Gallery Photos",
                    sub: `across ${portfolioData.categories.length} categories`,
                    icon: Images,
                    tint: "bg-amber-50 text-amber-600",
                    onClick: () => navigateTo("portfolio", "portfolioImages"),
                  },
                  {
                    count: videosData.videos.length,
                    title: "Video Gallery",
                    sub: "videos published",
                    icon: Video,
                    tint: "bg-indigo-50 text-indigo-600",
                    onClick: () => navigateTo("videos", "videosList"),
                  },
                  {
                    count: recipesData.recipes.length,
                    title: "Recipes",
                    sub: recipesData.comingSoonMode ? "coming soon mode" : "live recipe cards",
                    icon: UtensilsCrossed,
                    tint: "bg-emerald-50 text-[#1B6B44]",
                    onClick: () => navigateTo("recipes", "recipesList"),
                  },
                  {
                    count: inquiries.length,
                    title: "Contact Enquiries",
                    sub: "from contact & homepage",
                    icon: Inbox,
                    tint: "bg-emerald-50 text-[#1B6B44]",
                    onClick: () => navigateTo("inquiries"),
                  },
                  {
                    count: heroSlidesCount,
                    title: "Hero Banners",
                    sub: "homepage slider slides",
                    icon: LayoutGrid,
                    tint: "bg-rose-50 text-rose-600",
                    onClick: () => navigateTo("homepage", "hero"),
                  },
                  {
                    count: enabledSocialCount,
                    title: "Social Links",
                    sub: "menu & footer icons",
                    icon: Share2,
                    tint: "bg-teal-50 text-teal-600",
                    onClick: () => navigateTo("social"),
                  },
                  {
                    count: aboutData.timeline.milestones.length,
                    title: "Career Roles",
                    sub: "timeline milestones",
                    icon: Award,
                    tint: "bg-stone-100 text-stone-700",
                    onClick: () => navigateTo("about", "aboutTimeline"),
                  },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <button
                      key={stat.title}
                      type="button"
                      onClick={stat.onClick}
                      className="text-left p-5 rounded-2xl bg-white border border-[#E6E2D8] hover:border-[#1B6B44]/40 hover:shadow-[0_6px_22px_rgba(27,107,68,0.08)] transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4"
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${stat.tint}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-[#1F2421] leading-none">
                          {stat.count}
                        </p>
                        <p className="text-xs font-semibold text-[#1F2421] mt-2">
                          {stat.title}
                        </p>
                        <p className="text-[11px] text-[#7A837D] mt-0.5 leading-snug">
                          {stat.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions Card */}
              <div className="p-6 rounded-2xl bg-white border border-[#E6E2D8] space-y-4">
                <div>
                  <h2 className="text-base font-bold text-[#1F2421]">Quick actions</h2>
                  <p className="text-xs text-[#6B746E] mt-0.5">
                    Jump straight into adding or updating website content.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    {
                      label: "Manage Blog Posts",
                      onClick: () => navigateTo("blog", "blogPosts"),
                    },
                    {
                      label: "Manage Gallery Photos",
                      onClick: () => navigateTo("portfolio", "portfolioImages"),
                    },
                    {
                      label: "Edit Hero Banner",
                      onClick: () => navigateTo("homepage", "hero"),
                    },
                    {
                      label: "Manage Recipes",
                      onClick: () => navigateTo("recipes", "recipesList"),
                    },
                    {
                      label: "Manage YouTube Videos",
                      onClick: () => navigateTo("videos", "videosList"),
                    },
                    {
                      label: "Social Links & Icon Style",
                      onClick: () => navigateTo("social"),
                    },
                    {
                      label: "View Enquiries",
                      onClick: () => navigateTo("inquiries"),
                    },
                  ].map((act) => (
                    <button
                      key={act.label}
                      type="button"
                      onClick={act.onClick}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#DCD8CE] bg-[#FAF9F6] hover:bg-[#1B6B44] hover:border-[#1B6B44] hover:text-white text-xs font-medium text-[#2D3430] transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{act.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* EDITOR WORKSPACE VIEW (Matching Reference Screenshots 2 & 3) */
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-[#1F2421] tracking-tight">
                    {activeSubLabel || activePageLabel}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#6B746E] mt-0.5">
                    {pageMode === "inquiries"
                      ? `${inquiries.length} submitted enquiries from your website.`
                      : `Manage ${activePageLabel.toLowerCase()} content and publish live updates.`}
                  </p>
                </div>

                {canSave && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleReset}
                      disabled={resetting}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#DCD8CE] bg-white hover:bg-[#F3F1EC] text-xs font-semibold text-[#3C443F] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{resetting ? "Resetting..." : "Reset Defaults"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#1B6B44] hover:bg-[#155636] text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 shadow-sm"
                    >
                      {saving ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      <span>{saving ? "Publishing..." : `Publish ${activePageLabel}`}</span>
                    </button>
                  </div>
                )}
              </div>

              <section className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E6E2D8] shadow-[0_1px_4px_rgba(0,0,0,0.03)] admin-editor-surface">
                {pageMode === "inquiries" ? (
                  <InquiriesViewer inquiries={inquiries} />
                ) : pageMode === "social" ? (
                  <SocialMediaEditor data={socialData} onChange={setSocialData} />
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
                        onChange={(enquiry) => setHomeData({ ...homeData, enquiry })}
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
                      <BlogPostsEditor data={blogData} onChange={setBlogData} />
                    )}
                    {blogTab === "blogHeader" && (
                      <BlogHeaderEditor data={blogData} onChange={setBlogData} />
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
    </div>
  );
}
