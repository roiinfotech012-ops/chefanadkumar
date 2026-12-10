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
import {
  DEFAULT_FORK_THEORY_DATA,
  type ForkTheoryBookData,
} from "@/lib/fork-theory-types";
import {
  adminFetch,
  clearClientAdminToken,
  saveClientAdminToken,
} from "@/lib/admin-client-auth";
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
  RecipesAddEditor,
  RecipesListEditor,
  RecipesSettingsEditor,
} from "./RecipesEditors";
import {
  VideosHeaderEditor,
  VideosListEditor,
} from "./VideosEditors";
import {
  BlogAddPostEditor,
  BlogHeaderEditor,
  BlogPostsEditor,
} from "./BlogEditors";
import {
  ContactPageFormEditor,
  ContactPageHeaderAndDetailsEditor,
} from "./ContactPageEditors";
import { SocialMediaEditor } from "./SocialEditors";
import { ForkTheoryAdminEditor } from "./ForkTheoryAdminEditor";
import {
  FeaturedVideoAddForm,
  ForkTheoryAddCardForm,
  HeroAddSlideForm,
  IntroAddPortraitForm,
  LatestWorkAddForm,
  PlateAddSlideForm,
  TimelineAddMilestoneForm,
  WorksMarqueeAddForm,
} from "./SectionAddForms";
import {
  AboutTimelineTableView,
  FeaturedVideosTableView,
  ForkTheoryTableView,
  HeroSlidesTableView,
  IntroPortraitsTableView,
  LatestWorkTableView,
  PlateShowcaseTableView,
  WorksMarqueeTableView,
} from "./SectionTableViews";

type PageMode =
  | "dashboard"
  | "homepage"
  | "about"
  | "portfolio"
  | "recipes"
  | "videos"
  | "blog"
  | "forkTheory"
  | "contact"
  | "social"
  | "inquiries";

type HomeSectionTab =
  | "heroAdd"
  | "hero"
  | "introAdd"
  | "intro"
  | "categories"
  | "latestWorkAdd"
  | "latestWork"
  | "plateShowcaseAdd"
  | "plateShowcase"
  | "featuredVideosAdd"
  | "featuredVideos"
  | "worksMarqueeAdd"
  | "worksMarquee"
  | "forkTheoryAdd"
  | "forkTheory"
  | "enquiry";

type AboutSectionTab =
  | "aboutHero"
  | "aboutBio"
  | "aboutTimelineAdd"
  | "aboutTimeline"
  | "aboutPhilosophy";
type PortfolioSectionTab = "portfolioAdd" | "portfolioImages" | "portfolioCategories" | "portfolioHeader";
type RecipesSectionTab = "recipesAdd" | "recipesList" | "recipesSettings";
type VideosSectionTab = "videosAdd" | "videosList" | "videosHeader";
type BlogSectionTab = "blogAdd" | "blogPosts" | "blogHeader";
type ForkTheorySectionTab = "forkTheoryUpload" | "forkTheoryView";
type ContactSectionTab = "contactDetails" | "contactForm";
type SocialSectionTab = "socialAdd" | "socialList";

interface SidebarSubItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

const HOME_TABS: SidebarSubItem[] = [
  {
    id: "hero",
    label: "Hero Banner Slides",
    icon: LayoutGrid,
    children: [
      { id: "heroAdd", label: "Add New Slide", icon: Plus },
      { id: "hero", label: "View Existing Slides", icon: LayoutGrid },
    ],
  },
  {
    id: "intro",
    label: "About Me & Portraits",
    icon: User,
    children: [
      { id: "introAdd", label: "Add New Portrait", icon: Plus },
      { id: "intro", label: "View Existing & Text", icon: User },
    ],
  },
  { id: "categories", label: "4-Category Showcase", icon: Sparkles },
  {
    id: "latestWork",
    label: "Latest Work Coverflow",
    icon: Layers,
    children: [
      { id: "latestWorkAdd", label: "Add New Work", icon: Plus },
      { id: "latestWork", label: "View Existing Works", icon: Layers },
    ],
  },
  {
    id: "plateShowcase",
    label: "Signature Plate Slider",
    icon: Disc,
    children: [
      { id: "plateShowcaseAdd", label: "Add New Plate", icon: Plus },
      { id: "plateShowcase", label: "View Existing Plates", icon: Disc },
    ],
  },
  {
    id: "featuredVideos",
    label: "Story in Motion Videos",
    icon: Video,
    children: [
      { id: "featuredVideosAdd", label: "Add New Video", icon: Plus },
      { id: "featuredVideos", label: "View Existing Videos", icon: Video },
    ],
  },
  {
    id: "worksMarquee",
    label: "Works 4-Col Gallery",
    icon: Images,
    children: [
      { id: "worksMarqueeAdd", label: "Add New Image", icon: Plus },
      { id: "worksMarquee", label: "View Existing Images", icon: Images },
    ],
  },
  {
    id: "forkTheory",
    label: "Prowess / ForkTheory",
    icon: Briefcase,
    children: [
      { id: "forkTheoryAdd", label: "Add New Card", icon: Plus },
      { id: "forkTheory", label: "View Existing Cards", icon: Briefcase },
    ],
  },
  { id: "enquiry", label: "Enquiry & Contact Info", icon: Mail },
];

const ABOUT_TABS: SidebarSubItem[] = [
  { id: "aboutHero", label: "Editorial Hero & Portrait", icon: User },
  { id: "aboutBio", label: "Biography & Banner", icon: BookOpen },
  {
    id: "aboutTimeline",
    label: "Career Timeline",
    icon: Clock,
    children: [
      { id: "aboutTimelineAdd", label: "Add New Milestone", icon: Plus },
      { id: "aboutTimeline", label: "View Existing Milestones", icon: Clock },
    ],
  },
  { id: "aboutPhilosophy", label: "Philosophy & Pillars", icon: Award },
];

const PORTFOLIO_TABS: {
  id: PortfolioSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "portfolioAdd", label: "Add New Photo", icon: Plus },
  { id: "portfolioImages", label: "View Existing Photos", icon: Images },
  { id: "portfolioCategories", label: "Categories", icon: Layers },
  { id: "portfolioHeader", label: "Page Header & Text", icon: LayoutGrid },
];

const RECIPES_TABS: {
  id: RecipesSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "recipesAdd", label: "Add New Recipe", icon: Plus },
  { id: "recipesList", label: "View Existing Recipes", icon: UtensilsCrossed },
  { id: "recipesSettings", label: "Header & Coming Soon", icon: LayoutGrid },
];

const VIDEOS_TABS: {
  id: VideosSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "videosAdd", label: "Add New Video", icon: Plus },
  { id: "videosList", label: "View Existing Videos", icon: Video },
  { id: "videosHeader", label: "Page Header & Text", icon: LayoutGrid },
];

const BLOG_TABS: {
  id: BlogSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "blogAdd", label: "Add New Blog", icon: Plus },
  { id: "blogPosts", label: "View Existing Blogs", icon: BookOpen },
  { id: "blogHeader", label: "Page Header & Text", icon: LayoutGrid },
];

const SOCIAL_TABS: {
  id: SocialSectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "socialAdd", label: "Add Social Link", icon: Plus },
  { id: "socialList", label: "View Links & Icon Style", icon: Share2 },
];

const FORK_THEORY_TABS: {
  id: ForkTheorySectionTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "forkTheoryUpload", label: "Upload PDF / PPT", icon: Plus },
  { id: "forkTheoryView", label: "View Existing Pages", icon: BookOpen },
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
    blog: false,
    forkTheory: false,
    contact: false,
    social: false,
  });

  const [pageMode, setPageMode] = useState<PageMode>("dashboard");
  const [homeTab, setHomeTab] = useState<HomeSectionTab>("hero");
  const [aboutTab, setAboutTab] = useState<AboutSectionTab>("aboutHero");
  const [portfolioTab, setPortfolioTab] = useState<PortfolioSectionTab>("portfolioImages");
  const [recipesTab, setRecipesTab] = useState<RecipesSectionTab>("recipesList");
  const [videosTab, setVideosTab] = useState<VideosSectionTab>("videosList");
  const [blogTab, setBlogTab] = useState<BlogSectionTab>("blogPosts");
  const [forkTheoryTab, setForkTheoryTab] = useState<ForkTheorySectionTab>("forkTheoryUpload");
  const [contactTab, setContactTab] = useState<ContactSectionTab>("contactDetails");
  const [socialTab, setSocialTab] = useState<SocialSectionTab>("socialList");

  const [homeData, setHomeData] = useState<HomepageData>(DEFAULT_HOMEPAGE_DATA);
  const [aboutData, setAboutData] = useState<AboutPageData>(DEFAULT_ABOUT_DATA);
  const [portfolioData, setPortfolioData] = useState<PortfolioPageData>(DEFAULT_PORTFOLIO_DATA);
  const [recipesData, setRecipesData] = useState<RecipesPageData>(DEFAULT_RECIPES_DATA);
  const [videosData, setVideosData] = useState<VideoArchivePageData>(DEFAULT_VIDEO_ARCHIVE_DATA);
  const [blogData, setBlogData] = useState<BlogPageData>(DEFAULT_BLOG_DATA);
  const [forkTheoryData, setForkTheoryData] = useState<ForkTheoryBookData>(DEFAULT_FORK_THEORY_DATA);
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

  const [expandedSubGroups, setExpandedSubGroups] = useState<Record<string, boolean>>({
    "homepage:hero": true,
  });

  const toggleSubGroup = (key: string) => {
    setExpandedSubGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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
    if (mode === "forkTheory" && subTab) setForkTheoryTab(subTab as ForkTheorySectionTab);
    if (mode === "contact" && subTab) setContactTab(subTab as ContactSectionTab);
    if (mode === "social" && subTab) setSocialTab(subTab as SocialSectionTab);
    if (mode === "inquiries") {
      void loadAllCmsData();
    }
    if (mode !== "dashboard" && mode !== "inquiries") {
      setExpandedGroups((prev) => ({ ...prev, [mode]: true }));
    }
  };

  const loadAllCmsData = useCallback(async (tokenOverride?: string) => {
    setLoadingData(true);
    try {
      const [
        homeRes,
        aboutRes,
        portfolioRes,
        recipesRes,
        videosRes,
        blogRes,
        forkTheoryRes,
        contactRes,
        socialRes,
      ] = await Promise.all([
        adminFetch("/api/admin/homepage", {}, tokenOverride),
        adminFetch("/api/admin/about", {}, tokenOverride),
        adminFetch("/api/admin/portfolio", {}, tokenOverride),
        adminFetch("/api/admin/recipes", {}, tokenOverride),
        adminFetch("/api/admin/videos", {}, tokenOverride),
        adminFetch("/api/admin/blog", {}, tokenOverride),
        adminFetch("/api/admin/fork-theory", {}, tokenOverride),
        adminFetch("/api/admin/contact", {}, tokenOverride),
        adminFetch("/api/admin/social", {}, tokenOverride),
      ]);

      if (
        homeRes.status === 401 ||
        aboutRes.status === 401 ||
        portfolioRes.status === 401 ||
        recipesRes.status === 401 ||
        videosRes.status === 401 ||
        blogRes.status === 401 ||
        forkTheoryRes.status === 401 ||
        contactRes.status === 401 ||
        socialRes.status === 401
      ) {
        clearClientAdminToken();
        setAuthenticated(false);
        setLoginError(
          "Session expired or rejected by server. Please sign in again."
        );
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
      const forkTheoryJson = (await forkTheoryRes.json()) as {
        success?: boolean;
        data?: ForkTheoryBookData;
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
      if (aboutJson.success && aboutJson.data) setAboutData(aboutJson.data);
      if (portfolioJson.success && portfolioJson.data) setPortfolioData(portfolioJson.data);
      if (recipesJson.success && recipesJson.data) setRecipesData(recipesJson.data);
      if (videosJson.success && videosJson.data) setVideosData(videosJson.data);
      if (blogJson.success && blogJson.data) setBlogData(blogJson.data);
      if (forkTheoryJson.success && forkTheoryJson.data) setForkTheoryData(forkTheoryJson.data);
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
        const res = await adminFetch("/api/admin/session");
        const json = (await res.json()) as { authenticated?: boolean };
        if (json.authenticated) {
          setAuthenticated(true);
          await loadAllCmsData();
        } else {
          clearClientAdminToken();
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
        credentials: "include",
        cache: "no-store",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const rawText = await res.text();
      let json: {
        success?: boolean;
        message?: string;
        token?: string;
      } = {};
      try {
        json = JSON.parse(rawText);
      } catch {
        setLoginError(
          `Authentication endpoint returned HTTP ${res.status} (non-JSON). Please verify Node.js proxy is running on this domain.`
        );
        return;
      }
      if (!res.ok || !json.success) {
        setLoginError(json.message || `Invalid credentials (HTTP ${res.status}).`);
        return;
      }
      saveClientAdminToken(json.token);
      setAuthenticated(true);
      setPassword("");
      await loadAllCmsData(json.token);
    } catch {
      setLoginError("Unable to reach authentication server.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    clearClientAdminToken();
    await adminFetch("/api/admin/logout", { method: "POST" }).catch(() => {});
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
        : pageMode === "forkTheory"
        ? "/api/admin/fork-theory"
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
        : pageMode === "forkTheory"
        ? forkTheoryData
        : pageMode === "social"
        ? socialData
        : contactData;

    try {
      const res = await adminFetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const rawText = await res.text();
      let json: {
        success?: boolean;
        data?:
          | HomepageData
          | AboutPageData
          | PortfolioPageData
          | RecipesPageData
          | VideoArchivePageData
          | BlogPageData
          | ForkTheoryBookData
          | ContactPageData
          | SocialMediaData;
        message?: string;
        dbSaved?: boolean;
      } = {};
      try {
        json = JSON.parse(rawText);
      } catch {
        throw new Error(`Server returned HTTP ${res.status} (non-JSON) while saving.`);
      }
      if (!res.ok || !json.success) {
        throw new Error(json.message || `Save failed (HTTP ${res.status})`);
      }
      if (json.data) {
        if (pageMode === "homepage") setHomeData(json.data as HomepageData);
        else if (pageMode === "about") setAboutData(json.data as AboutPageData);
        else if (pageMode === "portfolio") setPortfolioData(json.data as PortfolioPageData);
        else if (pageMode === "recipes") setRecipesData(json.data as RecipesPageData);
        else if (pageMode === "videos") setVideosData(json.data as VideoArchivePageData);
        else if (pageMode === "blog") setBlogData(json.data as BlogPageData);
        else if (pageMode === "forkTheory") setForkTheoryData(json.data as ForkTheoryBookData);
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
        : pageMode === "forkTheory"
        ? "/api/admin/fork-theory"
        : pageMode === "social"
        ? "/api/admin/social"
        : "/api/admin/contact";

    try {
      const res = await adminFetch(endpoint, { method: "DELETE" });
      const json = (await res.json()) as {
        success?: boolean;
        data?:
          | HomepageData
          | AboutPageData
          | PortfolioPageData
          | RecipesPageData
          | VideoArchivePageData
          | BlogPageData
          | ForkTheoryBookData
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
        else if (pageMode === "forkTheory") setForkTheoryData(json.data as ForkTheoryBookData);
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
      <div className="min-h-screen bg-[#0B0B0A] flex items-center justify-center text-gold">
        <Loader2 className="w-7 h-7 animate-spin" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#0B0B0A] flex flex-col">
        <div className="h-14 bg-[#141413] border-b border-white/10 px-6 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 rounded-full bg-black p-0.5 border border-gold/50 overflow-hidden">
              <Image
                src="/images/logo-bright.png"
                alt="Chef Anand Admin"
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            <span className="font-sans text-sm font-semibold tracking-wide text-gold">
              CHEF ANAND ADMIN — Content Manager
            </span>
          </div>
          <Link
            href="/"
            className="text-xs text-white/75 hover:text-gold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Back to Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 py-12">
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
                Manage Chef Anand Kumar website content, media, and enquiries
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
      : pageMode === "forkTheory"
      ? "/fork-theory"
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
      : pageMode === "forkTheory"
      ? "Fork Theory"
      : pageMode === "contact"
      ? "Contact Page"
      : pageMode === "social"
      ? "Social Media"
      : pageMode === "inquiries"
      ? "Enquiries"
      : "Homepage";

  const findSubLabel = (tabs: SidebarSubItem[], activeId: string): string | undefined => {
    for (const tab of tabs) {
      if (tab.children) {
        const match = tab.children.find((c) => c.id === activeId);
        if (match) return `${tab.label} — ${match.label}`;
      }
      if (tab.id === activeId) return tab.label;
    }
    return undefined;
  };

  const activeSubLabel =
    pageMode === "homepage"
      ? findSubLabel(HOME_TABS, homeTab)
      : pageMode === "about"
      ? findSubLabel(ABOUT_TABS, aboutTab)
      : pageMode === "portfolio"
      ? PORTFOLIO_TABS.find((t) => t.id === portfolioTab)?.label
      : pageMode === "recipes"
      ? RECIPES_TABS.find((t) => t.id === recipesTab)?.label
      : pageMode === "videos"
      ? VIDEOS_TABS.find((t) => t.id === videosTab)?.label
      : pageMode === "blog"
      ? BLOG_TABS.find((t) => t.id === blogTab)?.label
      : pageMode === "forkTheory"
      ? FORK_THEORY_TABS.find((t) => t.id === forkTheoryTab)?.label
      : pageMode === "contact"
      ? CONTACT_TABS.find((t) => t.id === contactTab)?.label
      : pageMode === "social"
      ? SOCIAL_TABS.find((t) => t.id === socialTab)?.label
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
    subTabs: SidebarSubItem[];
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
      key: "forkTheory",
      label: "Fork Theory",
      icon: Briefcase,
      subTabs: FORK_THEORY_TABS,
      activeSub: forkTheoryTab,
    },
    {
      key: "contact",
      label: "Contact Page",
      icon: Mail,
      subTabs: CONTACT_TABS,
      activeSub: contactTab,
    },
    {
      key: "social",
      label: "Social Media",
      icon: Share2,
      subTabs: SOCIAL_TABS,
      activeSub: socialTab,
    },
  ];

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full bg-[#111110] text-white/85 border-r border-white/10">
      {/* Brand Header */}
      <div className="h-14 px-4 flex items-center justify-between border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative w-9 h-9 rounded-full bg-black p-0.5 border border-gold/60 shrink-0 overflow-hidden">
            <Image
              src="/images/logo-bright.png"
              alt="Chef Anand Logo"
              fill
              unoptimized
              className="object-contain"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="text-xs font-bold text-gold tracking-wider truncate">
              CHEF ANAND ADMIN
            </p>
            <p className="text-[11px] text-white/55 truncate">Content Manager</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-white/60 hover:bg-white/10 cursor-pointer"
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
              ? "bg-gold text-[#0B0B0A] font-semibold"
              : "text-white/75 hover:bg-white/5 hover:text-white"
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
              ? "bg-gold text-[#0B0B0A] font-semibold"
              : "text-white/75 hover:bg-white/5 hover:text-white"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <Inbox className="w-4 h-4 shrink-0" />
            <span>Enquiries</span>
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
              pageMode === "inquiries"
                ? "bg-black/20 text-[#0B0B0A]"
                : "bg-gold/15 text-gold"
            }`}
          >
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
                    ? "bg-gold/15 text-gold font-semibold"
                    : "text-white/75 hover:bg-white/5 hover:text-white"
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
                <div className="ml-4 pl-2.5 border-l border-white/10 space-y-0.5 py-0.5">
                  {group.subTabs.map((sub) => {
                    const SubIcon = sub.icon;
                    if (sub.children && sub.children.length > 0) {
                      const subKey = `${group.key}:${sub.id}`;
                      const isSubOpen = Boolean(expandedSubGroups[subKey]);
                      const hasActiveChild =
                        isGroupActive && sub.children.some((c) => c.id === group.activeSub);
                      return (
                        <div key={sub.id} className="space-y-0.5">
                          <button
                            type="button"
                            onClick={() => toggleSubGroup(subKey)}
                            className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer text-left ${
                              hasActiveChild
                                ? "bg-gold/15 text-gold font-semibold"
                                : "text-white/70 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <SubIcon className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{sub.label}</span>
                            </span>
                            {isSubOpen ? (
                              <ChevronDown className="w-3 h-3 shrink-0 opacity-70" />
                            ) : (
                              <ChevronRight className="w-3 h-3 shrink-0 opacity-70" />
                            )}
                          </button>

                          {isSubOpen && (
                            <div className="ml-3.5 pl-2 border-l border-white/10 space-y-0.5 py-0.5">
                              {sub.children.map((child) => {
                                const ChildIcon = child.icon;
                                const isChildActive =
                                  isGroupActive && group.activeSub === child.id;
                                return (
                                  <button
                                    key={child.id}
                                    type="button"
                                    onClick={() => navigateTo(group.key, child.id)}
                                    className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] transition-colors cursor-pointer text-left ${
                                      isChildActive
                                        ? "bg-gold text-[#0B0B0A] font-semibold"
                                        : "text-white/60 hover:bg-white/5 hover:text-white"
                                    }`}
                                  >
                                    <ChildIcon className="w-3 h-3 shrink-0" />
                                    <span className="truncate">{child.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    }

                    const isSubActive = isGroupActive && group.activeSub === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => navigateTo(group.key, sub.id)}
                        className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs transition-colors cursor-pointer text-left ${
                          isSubActive
                            ? "bg-gold text-[#0B0B0A] font-semibold"
                            : "text-white/65 hover:bg-white/5 hover:text-white"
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
      </nav>

      {/* Bottom Profile & Logout Card */}
      <div className="p-3 border-t border-white/10 shrink-0">
        <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-[#181816] border border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-gold text-[#0B0B0A] flex items-center justify-center shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="min-w-0 leading-tight">
              <p className="text-xs font-semibold text-white truncate">Site Admin</p>
              <p className="text-[10px] text-white/55 truncate">anand_hotel@yahoo.com</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            className="p-1.5 rounded-lg text-white/60 hover:text-red-300 hover:bg-red-500/15 transition-colors cursor-pointer shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0B0B0A] text-white flex">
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
            className="flex-1 bg-black/65 backdrop-blur-[2px]"
            onClick={() => setMobileSidebarOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Obsidian & Gold Header Bar */}
        <header className="sticky top-0 z-20 h-14 bg-[#141413] border-b border-gold/25 text-white px-4 sm:px-6 flex items-center justify-between gap-3">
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
              className="p-1.5 rounded-lg text-gold hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              aria-label="Toggle sidebar"
            >
              <PanelLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-medium tracking-wide text-white truncate">
              {breadcrumb}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                dbConnected
                  ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
                  : "bg-amber-500/15 border-amber-500/35 text-amber-300"
              }`}
            >
              <Database className="w-3 h-3" />
              {dbConnected ? "PostgreSQL Live" : "Local JSON Sync"}
            </span>

            <Link
              href={previewHref}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-medium text-white transition-colors"
            >
              <span className="hidden sm:inline">View Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            {canSave && (
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gold hover:bg-[#d8b779] text-[#0B0B0A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60"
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
                  ? "bg-emerald-500/15 border-emerald-500/35 text-emerald-200"
                  : "bg-red-500/15 border-red-500/35 text-red-200"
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
                className="p-1 rounded hover:bg-white/10 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {loadingData ? (
            <div className="py-24 flex items-center justify-center text-gold">
              <Loader2 className="w-7 h-7 animate-spin" />
            </div>
          ) : pageMode === "dashboard" ? (
            /* DASHBOARD OVERVIEW (Obsidian & Gold) */
            <div className="space-y-7">
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl text-white tracking-wide">
                  Dashboard
                </h1>
                <p className="text-sm text-white/60 mt-1">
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
                    tint: "bg-gold/15 text-gold border border-gold/25",
                    onClick: () => navigateTo("blog", "blogPosts"),
                  },
                  {
                    count: publishedBlogs,
                    title: "Published Blogs",
                    sub: "live on the website",
                    icon: FileCheck2,
                    tint: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25",
                    onClick: () => navigateTo("blog", "blogPosts"),
                  },
                  {
                    count: draftBlogs,
                    title: "Draft Blogs",
                    sub: "drafts, hidden from site",
                    icon: FilePenLine,
                    tint: "bg-white/10 text-white/75 border border-white/15",
                    onClick: () => navigateTo("blog", "blogPosts"),
                  },
                  {
                    count: portfolioData.items.length,
                    title: "Gallery Photos",
                    sub: `across ${portfolioData.categories.length} categories`,
                    icon: Images,
                    tint: "bg-gold/15 text-gold border border-gold/25",
                    onClick: () => navigateTo("portfolio", "portfolioImages"),
                  },
                  {
                    count: videosData.videos.length,
                    title: "Video Gallery",
                    sub: "videos published",
                    icon: Video,
                    tint: "bg-amber-500/15 text-amber-300 border border-amber-500/25",
                    onClick: () => navigateTo("videos", "videosList"),
                  },
                  {
                    count: recipesData.recipes.length,
                    title: "Recipes",
                    sub: recipesData.comingSoonMode ? "coming soon mode" : "live recipe cards",
                    icon: UtensilsCrossed,
                    tint: "bg-gold/15 text-gold border border-gold/25",
                    onClick: () => navigateTo("recipes", "recipesList"),
                  },
                  {
                    count: inquiries.length,
                    title: "Contact Enquiries",
                    sub: "from contact & homepage",
                    icon: Inbox,
                    tint: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25",
                    onClick: () => navigateTo("inquiries"),
                  },
                  {
                    count: heroSlidesCount,
                    title: "Hero Banners",
                    sub: "homepage slider slides",
                    icon: LayoutGrid,
                    tint: "bg-gold/15 text-gold border border-gold/25",
                    onClick: () => navigateTo("homepage", "hero"),
                  },
                  {
                    count: enabledSocialCount,
                    title: "Social Links",
                    sub: "menu & footer icons",
                    icon: Share2,
                    tint: "bg-amber-500/15 text-amber-300 border border-amber-500/25",
                    onClick: () => navigateTo("social"),
                  },
                  {
                    count: aboutData.timeline.milestones.length,
                    title: "Career Roles",
                    sub: "timeline milestones",
                    icon: Award,
                    tint: "bg-gold/15 text-gold border border-gold/25",
                    onClick: () => navigateTo("about", "aboutTimeline"),
                  },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <button
                      key={stat.title}
                      type="button"
                      onClick={stat.onClick}
                      className="text-left p-5 rounded-2xl bg-[#141413] border border-white/10 hover:border-gold/50 hover:bg-[#191917] transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4"
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${stat.tint}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-white leading-none">
                          {stat.count}
                        </p>
                        <p className="text-xs font-semibold text-gold mt-2">
                          {stat.title}
                        </p>
                        <p className="text-[11px] text-white/55 mt-0.5 leading-snug">
                          {stat.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions Card */}
              <div className="p-6 rounded-2xl bg-[#141413] border border-white/10 space-y-4">
                <div>
                  <h2 className="font-serif text-xl text-white">Quick Actions</h2>
                  <p className="text-xs text-white/60 mt-0.5">
                    Jump straight into adding or updating website content.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    {
                      label: "Add New Blog",
                      onClick: () => navigateTo("blog", "blogAdd"),
                    },
                    {
                      label: "Add New Photo",
                      onClick: () => navigateTo("portfolio", "portfolioAdd"),
                    },
                    {
                      label: "Add New Recipe",
                      onClick: () => navigateTo("recipes", "recipesAdd"),
                    },
                    {
                      label: "Add New Video",
                      onClick: () => navigateTo("videos", "videosAdd"),
                    },
                    {
                      label: "Add Social Link",
                      onClick: () => navigateTo("social", "socialAdd"),
                    },
                    {
                      label: "Edit Hero Banner",
                      onClick: () => navigateTo("homepage", "hero"),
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
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-gold hover:border-gold hover:text-[#0B0B0A] text-xs font-medium text-white/85 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{act.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* EDITOR WORKSPACE VIEW (Obsidian & Gold) */
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-2xl sm:text-3xl text-white tracking-wide">
                    {activeSubLabel || activePageLabel}
                  </h1>
                  <p className="text-xs sm:text-sm text-white/60 mt-0.5">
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
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-medium text-white/80 transition-colors cursor-pointer disabled:opacity-50"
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
                      <span>{saving ? "Publishing..." : `Publish ${activePageLabel}`}</span>
                    </button>
                  </div>
                )}
              </div>

              <section className="p-5 sm:p-6 rounded-2xl bg-[#141413] border border-white/10">
                {pageMode === "inquiries" ? (
                  <InquiriesViewer inquiries={inquiries} />
                ) : pageMode === "social" ? (
                  <SocialMediaEditor
                    data={socialData}
                    onChange={setSocialData}
                    viewMode={socialTab === "socialAdd" ? "add" : "list"}
                    onAdded={() => {
                      setSocialTab("socialList");
                      setStatusBanner({
                        type: "success",
                        text: 'Social link added! Click "Publish Social Media" to save live.',
                      });
                    }}
                  />
                ) : pageMode === "homepage" ? (
                  <>
                    {homeTab === "heroAdd" && (
                      <HeroAddSlideForm
                        data={homeData.hero}
                        onChange={(hero) => setHomeData({ ...homeData, hero })}
                        onAdded={() => {
                          setHomeTab("hero");
                          setStatusBanner({
                            type: "success",
                            text: 'Banner slide added! Click "Publish Homepage" to save live.',
                          });
                        }}
                      />
                    )}
                    {homeTab === "hero" && (
                      <HeroSlidesTableView
                        data={homeData.hero}
                        onChange={(hero) => setHomeData({ ...homeData, hero })}
                        onAdd={() => setHomeTab("heroAdd")}
                      />
                    )}
                    {homeTab === "introAdd" && (
                      <IntroAddPortraitForm
                        data={homeData.intro}
                        onChange={(intro) => setHomeData({ ...homeData, intro })}
                        onAdded={() => {
                          setHomeTab("intro");
                          setStatusBanner({
                            type: "success",
                            text: 'Portrait slide added! Click "Publish Homepage" to save live.',
                          });
                        }}
                      />
                    )}
                    {homeTab === "intro" && (
                      <IntroPortraitsTableView
                        data={homeData.intro}
                        onChange={(intro) => setHomeData({ ...homeData, intro })}
                        onAdd={() => setHomeTab("introAdd")}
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
                    {homeTab === "latestWorkAdd" && (
                      <LatestWorkAddForm
                        data={homeData.latestWork}
                        onChange={(latestWork) =>
                          setHomeData({ ...homeData, latestWork })
                        }
                        onAdded={() => {
                          setHomeTab("latestWork");
                          setStatusBanner({
                            type: "success",
                            text: 'Latest work item added! Click "Publish Homepage" to save live.',
                          });
                        }}
                      />
                    )}
                    {homeTab === "latestWork" && (
                      <LatestWorkTableView
                        data={homeData.latestWork}
                        onChange={(latestWork) =>
                          setHomeData({ ...homeData, latestWork })
                        }
                        onAdd={() => setHomeTab("latestWorkAdd")}
                      />
                    )}
                    {homeTab === "plateShowcaseAdd" && (
                      <PlateAddSlideForm
                        data={homeData.plateShowcase}
                        onChange={(plateShowcase) =>
                          setHomeData({ ...homeData, plateShowcase })
                        }
                        onAdded={() => {
                          setHomeTab("plateShowcase");
                          setStatusBanner({
                            type: "success",
                            text: 'Plate slide added! Click "Publish Homepage" to save live.',
                          });
                        }}
                      />
                    )}
                    {homeTab === "plateShowcase" && (
                      <PlateShowcaseTableView
                        data={homeData.plateShowcase}
                        onChange={(plateShowcase) =>
                          setHomeData({ ...homeData, plateShowcase })
                        }
                        onAdd={() => setHomeTab("plateShowcaseAdd")}
                      />
                    )}
                    {homeTab === "featuredVideosAdd" && (
                      <FeaturedVideoAddForm
                        data={homeData.featuredVideos}
                        onChange={(featuredVideos) =>
                          setHomeData({ ...homeData, featuredVideos })
                        }
                        onAdded={() => {
                          setHomeTab("featuredVideos");
                          setStatusBanner({
                            type: "success",
                            text: 'Featured video added! Click "Publish Homepage" to save live.',
                          });
                        }}
                      />
                    )}
                    {homeTab === "featuredVideos" && (
                      <FeaturedVideosTableView
                        data={homeData.featuredVideos}
                        onChange={(featuredVideos) =>
                          setHomeData({ ...homeData, featuredVideos })
                        }
                        onAdd={() => setHomeTab("featuredVideosAdd")}
                      />
                    )}
                    {homeTab === "worksMarqueeAdd" && (
                      <WorksMarqueeAddForm
                        data={homeData.worksMarquee}
                        onChange={(worksMarquee) =>
                          setHomeData({ ...homeData, worksMarquee })
                        }
                        onAdded={() => {
                          setHomeTab("worksMarquee");
                          setStatusBanner({
                            type: "success",
                            text: 'Gallery image added! Click "Publish Homepage" to save live.',
                          });
                        }}
                      />
                    )}
                    {homeTab === "worksMarquee" && (
                      <WorksMarqueeTableView
                        data={homeData.worksMarquee}
                        onChange={(worksMarquee) =>
                          setHomeData({ ...homeData, worksMarquee })
                        }
                        onAdd={() => setHomeTab("worksMarqueeAdd")}
                      />
                    )}
                    {homeTab === "forkTheoryAdd" && (
                      <ForkTheoryAddCardForm
                        data={homeData.forkTheory}
                        onChange={(forkTheory) =>
                          setHomeData({ ...homeData, forkTheory })
                        }
                        onAdded={() => {
                          setHomeTab("forkTheory");
                          setStatusBanner({
                            type: "success",
                            text: 'Prowess card added! Click "Publish Homepage" to save live.',
                          });
                        }}
                      />
                    )}
                    {homeTab === "forkTheory" && (
                      <ForkTheoryTableView
                        data={homeData.forkTheory}
                        onChange={(forkTheory) =>
                          setHomeData({ ...homeData, forkTheory })
                        }
                        onAdd={() => setHomeTab("forkTheoryAdd")}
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
                    {aboutTab === "aboutTimelineAdd" && (
                      <TimelineAddMilestoneForm
                        data={aboutData.timeline}
                        onChange={(timeline) =>
                          setAboutData({ ...aboutData, timeline })
                        }
                        onAdded={() => {
                          setAboutTab("aboutTimeline");
                          setStatusBanner({
                            type: "success",
                            text: 'Career milestone added! Click "Publish About Us" to save live.',
                          });
                        }}
                      />
                    )}
                    {aboutTab === "aboutTimeline" && (
                      <AboutTimelineTableView
                        data={aboutData.timeline}
                        onChange={(timeline) =>
                          setAboutData({ ...aboutData, timeline })
                        }
                        onAdd={() => setAboutTab("aboutTimelineAdd")}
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
                    {portfolioTab === "portfolioAdd" && (
                      <PortfolioImagesEditor
                        data={portfolioData}
                        onChange={setPortfolioData}
                        viewMode="add"
                        onAdded={() => {
                          setPortfolioTab("portfolioImages");
                          setStatusBanner({
                            type: "success",
                            text: 'Photo added! Click "Publish Portfolio" to save live.',
                          });
                        }}
                      />
                    )}
                    {portfolioTab === "portfolioImages" && (
                      <PortfolioImagesEditor
                        data={portfolioData}
                        onChange={setPortfolioData}
                        viewMode="list"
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
                    {recipesTab === "recipesAdd" && (
                      <RecipesAddEditor
                        data={recipesData}
                        onChange={setRecipesData}
                        onAdded={() => {
                          setRecipesTab("recipesList");
                          setStatusBanner({
                            type: "success",
                            text: 'Recipe added! Click "Publish Recipes" to save live.',
                          });
                        }}
                      />
                    )}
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
                    {videosTab === "videosAdd" && (
                      <VideosListEditor
                        data={videosData}
                        onChange={setVideosData}
                        viewMode="add"
                        onAdded={() => {
                          setVideosTab("videosList");
                          setStatusBanner({
                            type: "success",
                            text: 'YouTube video added! Click "Publish Video Archive" to save live.',
                          });
                        }}
                      />
                    )}
                    {videosTab === "videosList" && (
                      <VideosListEditor
                        data={videosData}
                        onChange={setVideosData}
                        viewMode="list"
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
                    {blogTab === "blogAdd" && (
                      <BlogAddPostEditor
                        data={blogData}
                        onChange={setBlogData}
                        onAdded={() => {
                          setBlogTab("blogPosts");
                          setStatusBanner({
                            type: "success",
                            text: 'Blog post added! Click "Publish Blog" to save live.',
                          });
                        }}
                      />
                    )}
                    {blogTab === "blogPosts" && (
                      <BlogPostsEditor data={blogData} onChange={setBlogData} />
                    )}
                    {blogTab === "blogHeader" && (
                      <BlogHeaderEditor data={blogData} onChange={setBlogData} />
                    )}
                  </>
                ) : pageMode === "forkTheory" ? (
                  <ForkTheoryAdminEditor
                    data={forkTheoryData}
                    setData={setForkTheoryData}
                    mode={forkTheoryTab === "forkTheoryUpload" ? "upload" : "view"}
                    onSwitchToUpload={() => setForkTheoryTab("forkTheoryUpload")}
                    onDocumentUploaded={(_nextData, msg) => {
                      setStatusBanner({ type: "success", text: msg });
                    }}
                  />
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
