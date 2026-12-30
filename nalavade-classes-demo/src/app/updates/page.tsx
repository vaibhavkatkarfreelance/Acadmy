"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bell, Calendar, Search, AlertCircle } from "lucide-react";
import { NOTICES, NoticeCategory } from "@/data/academyData";

const CATEGORIES: ("All" | NoticeCategory)[] = [
  "All",
  "Admissions",
  "New Batch",
  "Exam Alert",
  "Result",
  "Event",
];

export default function UpdatesPage() {
  const [activeCategory, setActiveCategory] = useState<"All" | NoticeCategory>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return NOTICES.filter((n) => {
      const matchCat = activeCategory === "All" || n.category === activeCategory;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-orange">
            <Bell className="w-4 h-4" />
            Official Notice Board (Demo)
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Latest Updates & Announcements
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Stay informed about new batch openings, scholarship exams, test
            timetables, parent seminars, and result celebrations.
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 max-w-sm">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
            <div className="text-xs text-slate-700 leading-relaxed">
              <strong className="text-slate-900 block mb-0.5">
                Easy for Staff & Parents
              </strong>
              Use the category buttons or search box below to instantly find any
              admission opening or exam date.
            </div>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                activeCategory === cat
                  ? "bg-brand-blue text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notices..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
          />
        </div>
      </div>

      {/* Notice List */}
      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
            No announcements match your filter. Try selecting &ldquo;All&rdquo;.
          </div>
        ) : (
          filtered.map((notice) => (
            <article
              key={notice.id}
              className={`bg-white rounded-2xl p-6 border transition-all hover:shadow-md ${
                notice.isUrgent
                  ? "border-l-4 border-l-brand-orange border-slate-200"
                  : "border-slate-200"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-sky text-brand-blue">
                    {notice.category}
                  </span>
                  {notice.badge && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-brand-orange text-white">
                      {notice.badge}
                    </span>
                  )}
                  {notice.isUrgent && (
                    <span className="text-[11px] font-semibold text-brand-orangeDark">
                      • Pinned Announcement
                    </span>
                  )}
                </div>
                <span className="text-xs font-medium text-slate-500 inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {notice.date}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {notice.title}
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {notice.summary}
              </p>

              {notice.ctaLabel && notice.ctaHref && (
                <div className="mt-4">
                  <Link
                    href={notice.ctaHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-sky hover:bg-brand-blue text-brand-blue hover:text-white text-xs font-semibold transition-colors"
                  >
                    {notice.ctaLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}
