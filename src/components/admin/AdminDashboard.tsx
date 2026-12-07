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
} from "lucide-react";
import {
  DEFAULT_HOMEPAGE_DATA,
  type HomepageData,
} from "@/lib/homepage-types";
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

type SectionTab =
  | "hero"
  | "intro"
  | "categories"
  | "latestWork"
  | "plateShowcase"
  | "featuredVideos"
  | "worksMarquee"
  | "forkTheory"
  | "enquiry"
  | "inquiries";

const TABS: { id: SectionTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "hero", label: "1. Hero Banner (3 Slides)", icon: LayoutGrid },
  { id: "intro", label: "2. About Me & Portraits", icon: User },
  { id: "categories", label: "3. 4-Category Showcase", icon: Sparkles },
  { id: "latestWork", label: "4. Latest Work Coverflow", icon: Layers },
  { id: "plateShowcase", label: "5. Signature Plate Slider", icon: Disc },
  { id: "featuredVideos", label: "6. Story in Motion Videos", icon: Video },
  { id: "worksMarquee", label: "7. Works 4-Col Gallery", icon: Images },
  { id: "forkTheory", label: "8. Prowess / ForkTheory", icon: Briefcase },
  { id: "enquiry", label: "9. Enquiry & Contact Info", icon: Mail },
  { id: "inquiries", label: "Contact Inquiries (DB)", icon: Inbox },
];

export default function AdminDashboard() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<SectionTab>("hero");
  const [data, setData] = useState<HomepageData>(DEFAULT_HOMEPAGE_DATA);
  const [inquiries, setInquiries] = useState<StoredContactInquiry[]>([]);
  const [dbConnected, setDbConnected] = useState<boolean | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadHomepage = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/homepage", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const json = (await res.json()) as {
        success?: boolean;
        data?: HomepageData;
        dbStatus?: { success: boolean };
        inquiries?: StoredContactInquiry[];
      };
      if (json.success && json.data) {
        setData(json.data);
        setDbConnected(Boolean(json.dbStatus?.success));
        setInquiries(json.inquiries || []);
      }
    } catch {
      setStatusBanner({
        type: "error",
        text: "Failed to load homepage settings.",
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
          await loadHomepage();
        }
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [loadHomepage]);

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
      await loadHomepage();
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
    setSaving(true);
    setStatusBanner(null);
    try {
      const res = await fetch("/api/admin/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as {
        success?: boolean;
        data?: HomepageData;
        message?: string;
        dbSaved?: boolean;
      };
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Save failed");
      }
      if (json.data) setData(json.data);
      if (typeof json.dbSaved === "boolean") setDbConnected(json.dbSaved);
      setStatusBanner({
        type: "success",
        text: json.message || "Homepage saved and published live!",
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
    if (!window.confirm("Reset all homepage sections and images back to default?")) {
      return;
    }
    setResetting(true);
    setStatusBanner(null);
    try {
      const res = await fetch("/api/admin/homepage", { method: "DELETE" });
      const json = (await res.json()) as {
        success?: boolean;
        data?: HomepageData;
        message?: string;
      };
      if (!res.ok || !json.success) {
        throw new Error(json.message || "Reset failed");
      }
      if (json.data) setData(json.data);
      setStatusBanner({
        type: "success",
        text: json.message || "Homepage reset to defaults.",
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
              Homepage Admin
            </h1>
            <p className="text-xs text-white/60">
              Sign in to edit every section, text, link, and image on chefanandkumar.com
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

  return (
    <div className="min-h-screen bg-[#0B0B0A] text-white pt-28 pb-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1440px] mx-auto space-y-6">
        {/* Top Action Bar */}
        <div className="p-5 rounded-2xl bg-[#141413] border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="font-serif text-2xl sm:text-3xl text-white">
                Homepage CMS Admin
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
              Edit any text, button, link, video, or upload new HD images — changes go live on the homepage immediately.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-medium text-white transition-colors"
            >
              <span>View Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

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
              <span>{saving ? "Saving..." : "Save & Publish"}</span>
            </button>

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

        {/* Main Workspace: Sidebar + Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-3 p-3 rounded-2xl bg-[#141413] border border-white/10 space-y-1 lg:sticky lg:top-24">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-gold text-[#0B0B0A] font-semibold"
                      : "text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                  {tab.id === "inquiries" && inquiries.length > 0 && (
                    <span
                      className={`ml-auto px-1.5 py-0.5 rounded-full text-[10px] ${
                        isActive ? "bg-black/20 text-black" : "bg-gold/20 text-gold"
                      }`}
                    >
                      {inquiries.length}
                    </span>
                  )}
                </button>
              );
            })}
          </aside>

          <section className="lg:col-span-9 p-6 rounded-2xl bg-[#141413] border border-white/10">
            {loadingData ? (
              <div className="py-20 flex items-center justify-center">
                <Loader2 className="w-7 h-7 text-gold animate-spin" />
              </div>
            ) : (
              <>
                {activeTab === "hero" && (
                  <HeroEditor
                    data={data.hero}
                    onChange={(hero) => setData({ ...data, hero })}
                  />
                )}
                {activeTab === "intro" && (
                  <IntroEditor
                    data={data.intro}
                    onChange={(intro) => setData({ ...data, intro })}
                  />
                )}
                {activeTab === "categories" && (
                  <CategoriesEditor
                    items={data.featuredCategories}
                    onChange={(featuredCategories) =>
                      setData({ ...data, featuredCategories })
                    }
                  />
                )}
                {activeTab === "latestWork" && (
                  <LatestWorkEditor
                    data={data.latestWork}
                    onChange={(latestWork) => setData({ ...data, latestWork })}
                  />
                )}
                {activeTab === "plateShowcase" && (
                  <PlateShowcaseEditor
                    data={data.plateShowcase}
                    onChange={(plateShowcase) =>
                      setData({ ...data, plateShowcase })
                    }
                  />
                )}
                {activeTab === "featuredVideos" && (
                  <FeaturedVideosEditor
                    data={data.featuredVideos}
                    onChange={(featuredVideos) =>
                      setData({ ...data, featuredVideos })
                    }
                  />
                )}
                {activeTab === "worksMarquee" && (
                  <WorksMarqueeEditor
                    data={data.worksMarquee}
                    onChange={(worksMarquee) =>
                      setData({ ...data, worksMarquee })
                    }
                  />
                )}
                {activeTab === "forkTheory" && (
                  <ForkTheoryEditor
                    data={data.forkTheory}
                    onChange={(forkTheory) => setData({ ...data, forkTheory })}
                  />
                )}
                {activeTab === "enquiry" && (
                  <EnquiryEditor
                    data={data.enquiry}
                    onChange={(enquiry) => setData({ ...data, enquiry })}
                  />
                )}
                {activeTab === "inquiries" && (
                  <InquiriesViewer inquiries={inquiries} />
                )}
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
