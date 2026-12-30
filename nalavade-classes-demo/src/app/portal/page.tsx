"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  CheckCircle2,
  FileText,
  GraduationCap,
  Lock,
  LogOut,
  Play,
  PlayCircle,
  Search,
  X,
  Calendar,
} from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import {
  NOTICES,
  ResourcePdf,
  STUDENT_RESOURCES,
  VIDEO_TUTORIALS,
  VideoTutorial,
} from "@/data/academyData";

const SUBJECTS = ["All", "Physics", "Chemistry", "Mathematics", "Biology", "Foundation"] as const;
const WATCHED_STORAGE_KEY = "nalavade_demo_watched_videos";

export default function PortalPage() {
  const router = useRouter();
  const { student, ready, logout } = useAuth();

  const [tab, setTab] = useState<"resources" | "videos" | "notices">("resources");
  const [subject, setSubject] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [previewPdf, setPreviewPdf] = useState<ResourcePdf | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoTutorial | null>(null);
  const [watchedIds, setWatchedIds] = useState<string[]>([]);

  useEffect(() => {
    if (ready && !student) {
      router.replace("/login");
    }
  }, [ready, student, router]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(WATCHED_STORAGE_KEY);
      if (saved) setWatchedIds(JSON.parse(saved));
    } catch {
      // Ignore
    }
  }, []);

  useEffect(() => {
    if (!previewPdf) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && ["s", "p", "u"].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
      if (e.key === "Escape") {
        setPreviewPdf(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewPdf]);

  const toggleWatched = (id: string) => {
    setWatchedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem(WATCHED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const filteredResources = useMemo(() => {
    return STUDENT_RESOURCES.filter((r) => {
      const matchSub = subject === "All" || r.subject === subject;
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.subject.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q);
      return matchSub && matchQ;
    });
  }, [subject, search]);

  const filteredVideos = useMemo(() => {
    return VIDEO_TUTORIALS.filter((v) => {
      const matchSub = subject === "All" || v.subject === subject;
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.subject.toLowerCase().includes(q) ||
        v.faculty.toLowerCase().includes(q);
      return matchSub && matchQ;
    });
  }, [subject, search]);

  if (!ready || !student) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">
        Loading student portal...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      {/* Student Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-navy via-[#0c355c] to-brand-blue rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <GraduationCap className="w-8 h-8 text-brand-gold" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-brand-gold">
              Student Learning Portal • Demo Mode
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-0.5">
              Welcome, {student.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-200 mt-1">
              {student.batch} • Roll No: <span className="font-mono">{student.rollNo}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-center">
            <div className="text-lg font-extrabold text-brand-gold">
              {student.attendance}
            </div>
            <div className="text-[11px] text-slate-200">Attendance</div>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-center">
            <div className="text-lg font-extrabold text-white">
              {student.testsCompleted}
            </div>
            <div className="text-[11px] text-slate-200">Tests Done</div>
          </div>
          <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-center">
            <div className="text-lg font-extrabold text-emerald-300">
              {watchedIds.length} / {VIDEO_TUTORIALS.length}
            </div>
            <div className="text-[11px] text-slate-200">Videos Watched</div>
          </div>
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="px-4 py-3 rounded-xl bg-white/10 hover:bg-red-500/80 border border-white/25 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm w-fit">
        <button
          onClick={() => setTab("resources")}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
            tab === "resources"
              ? "bg-brand-blue text-white shadow-sm"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <FileText className="w-4 h-4" />
          Study Notes (Read Only) ({STUDENT_RESOURCES.length})
        </button>
        <button
          onClick={() => setTab("videos")}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
            tab === "videos"
              ? "bg-brand-blue text-white shadow-sm"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <PlayCircle className="w-4 h-4" />
          Video Lectures (Demo) ({VIDEO_TUTORIALS.length})
        </button>
        <button
          onClick={() => setTab("notices")}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors ${
            tab === "notices"
              ? "bg-brand-blue text-white shadow-sm"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Bell className="w-4 h-4" />
          Batch Notices
        </button>
      </div>

      {/* Shared Filters for Resources & Videos */}
      {tab !== "notices" && (
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {SUBJECTS.map((sub) => (
              <button
                key={sub}
                onClick={() => setSubject(sub)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  subject === sub
                    ? "bg-brand-orange text-white"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                tab === "resources" ? "Search PDF notes..." : "Search video lectures..."
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
            />
          </div>
        </div>
      )}

      {/* TAB 1: PDF RESOURCES */}
      {tab === "resources" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredResources.length === 0 ? (
            <div className="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
              No PDF resources match your search.
            </div>
          ) : (
            filteredResources.map((pdf) => (
              <div
                key={pdf.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-brand-sky text-brand-blue text-xs font-bold">
                      {pdf.subject}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-semibold">
                      <Lock className="w-3 h-3" />
                      Read-Only
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {pdf.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {pdf.description}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-3">
                    {pdf.tag} • Batch: {pdf.batch} • Updated {pdf.updatedAt}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    onClick={() => setPreviewPdf(pdf)}
                    className="w-full py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blueDark text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    Read Notes Online
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: VIDEO TUTORIALS */}
      {tab === "videos" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredVideos.length === 0 ? (
            <div className="col-span-full bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
              No video tutorials match your search.
            </div>
          ) : (
            filteredVideos.map((vid) => {
              const watched = watchedIds.includes(vid.id);
              return (
                <div
                  key={vid.id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <button
                    onClick={() => setActiveVideo(vid)}
                    className="relative h-52 w-full bg-slate-900 overflow-hidden group text-left"
                  >
                    <img
                      src={vid.thumbnail}
                      alt={vid.title}
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-75 transition-all duration-300"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 ml-0.5 fill-current" />
                      </div>
                    </div>
                    <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/75 text-white text-xs font-mono">
                      {vid.duration}
                    </span>
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-brand-blue text-white text-[11px] font-bold">
                      {vid.subject}
                    </span>
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold tracking-wide uppercase">
                      Demo Lecture
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span>{vid.chapter}</span>
                        {watched && (
                          <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Watched
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mt-1">
                        {vid.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                        {vid.description}
                      </p>
                      <p className="text-xs font-semibold text-brand-blue mt-2">
                        Faculty: {vid.faculty}
                      </p>
                      {vid.source && (
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {vid.source}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => setActiveVideo(vid)}
                        className="flex-1 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-blueDark text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <PlayCircle className="w-4 h-4" />
                        Watch Lecture
                      </button>
                      <button
                        onClick={() => toggleWatched(vid.id)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                          watched
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                            : "bg-white border-slate-300 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {watched ? "Completed" : "Mark Watched"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 3: BATCH NOTICES */}
      {tab === "notices" && (
        <div className="space-y-4">
          {NOTICES.slice(0, 4).map((n) => (
            <div
              key={n.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-sky text-brand-blue">
                  {n.category}
                </span>
                <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {n.date}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{n.title}</h3>
              <p className="text-sm text-slate-600 mt-1.5">{n.summary}</p>
            </div>
          ))}
        </div>
      )}

      {/* PDF READ-ONLY VIEWER MODAL */}
      {previewPdf && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 select-none"
          onClick={() => setPreviewPdf(null)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden shadow-2xl animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-bold text-slate-900 truncate">
                  {previewPdf.title}
                </h3>
                <p className="text-xs text-slate-500">
                  {previewPdf.subject} • {previewPdf.batch}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  Read-Only • No Download
                </span>
                <button
                  onClick={() => setPreviewPdf(null)}
                  className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600"
                  aria-label="Close reader"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="relative flex-1 w-full bg-slate-100 overflow-hidden">
              <iframe
                src={`${previewPdf.fileUrl}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
                title={previewPdf.title}
                className="w-full h-full border-0 bg-slate-100"
                onContextMenu={(e) => e.preventDefault()}
              />
              <div className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden">
                <span className="text-slate-900/10 font-extrabold text-xl sm:text-3xl tracking-widest uppercase -rotate-12 text-center px-6">
                  {student.name} • {student.rollNo} • Read Only
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIDEO PLAYER MODAL */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="text-[11px] font-bold uppercase text-brand-orange">
                  {activeVideo.subject} • {activeVideo.faculty}
                </span>
                <h3 className="font-bold text-slate-900 truncate">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="px-6 py-4 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-600">{activeVideo.description}</p>
                {activeVideo.source && (
                  <p className="text-[11px] text-slate-400 mt-1">{activeVideo.source}</p>
                )}
              </div>
              <button
                onClick={() => toggleWatched(activeVideo.id)}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  watchedIds.includes(activeVideo.id)
                    ? "bg-emerald-600 text-white"
                    : "bg-brand-orange text-white hover:bg-brand-orangeDark"
                }`}
              >
                {watchedIds.includes(activeVideo.id)
                  ? "Marked as Completed ✓"
                  : "Mark as Watched"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
