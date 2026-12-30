"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Camera, X } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/academyData";

const FILTERS: ("All" | GalleryItem["category"])[] = [
  "All",
  "Campus",
  "Felicitation",
  "Workshops",
  "Student Life",
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<"All" | GalleryItem["category"]>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const items =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, items.length]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-orange">
            <Camera className="w-4 h-4" />
            Campus Moments
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            Academy Photo Gallery
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl">
            Click any photo to view it full-screen. Explore our classrooms,
            orientation seminars, topper felicitations, and student milestones.
          </p>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setFilter(cat);
              setSelectedIndex(null);
            }}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              filter === cat
                ? "bg-brand-blue text-white shadow-sm"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => setSelectedIndex(idx)}
            className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-brand-blue"
          >
            <div className="relative h-52 overflow-hidden bg-slate-100">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-navy/80 backdrop-blur-sm text-white text-[10px] font-bold">
                {item.category}
              </span>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900 line-clamp-1">
                  {item.title}
                </h3>
                <span className="text-[11px] text-slate-400 shrink-0">
                  {item.year}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                {item.caption}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedIndex(null)}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-slate-900 flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full max-h-[65vh] object-contain"
              />
              {items.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + items.length) % items.length
                      )
                    }
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % items.length)
                    }
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">
                  {activeItem.category} • {activeItem.year}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  {activeItem.caption}
                </p>
              </div>
              <div className="text-xs text-slate-400 shrink-0 font-medium">
                {selectedIndex + 1} / {items.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
