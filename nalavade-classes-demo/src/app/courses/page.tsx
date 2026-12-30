import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2, Clock, Users } from "lucide-react";
import { COURSES } from "@/data/academyData";

export default function CoursesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
      <div className="bg-gradient-to-r from-brand-navy to-brand-blue rounded-3xl p-8 sm:p-12 text-white">
        <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-brand-gold text-xs font-bold uppercase tracking-wider">
          Courses & Programs
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold mt-3">
          Structured Coaching for Every Academic Goal
        </h1>
        <p className="text-slate-200 mt-3 max-w-2xl text-sm sm:text-base">
          Choose from our flagship competitive exam batches or strong school
          foundation programs. Every batch includes printed notes, weekly mock
          tests, and student portal access.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {COURSES.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider ${
                    course.color === "orange"
                      ? "bg-orange-100 text-brand-orangeDark"
                      : course.color === "gold"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-brand-sky text-brand-blue"
                  }`}
                >
                  {course.shortTag}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {course.seatsLeft} Seats Available
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-slate-900">
                {course.name}
              </h2>

              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-xs font-medium text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-brand-blue" />
                  {course.target}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-blue" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-orange" />
                  Starts: {course.nextBatch}
                </span>
              </div>

              <div className="mt-5 pt-5 border-t border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  What Students Get
                </p>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  {course.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/contact?course=${encodeURIComponent(course.name)}`}
                className="flex-1 min-w-[160px] py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeDark text-white text-sm font-semibold text-center transition-colors inline-flex items-center justify-center gap-1.5"
              >
                Enquire Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold text-center transition-colors"
              >
                Sample Notes
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
