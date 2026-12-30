import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  GraduationCap,
  PlayCircle,
  Quote,
  Sparkles,
  Users,
  FileDown,
} from "lucide-react";
import {
  ACADEMY_INFO,
  ACHIEVERS,
  COURSES,
  KEY_STATS,
  NOTICES,
  TESTIMONIALS,
} from "@/data/academyData";
import EnquiryForm from "@/components/EnquiryForm";

export default function HomePage() {
  const latestNotices = NOTICES.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy via-[#0c355c] to-brand-blue text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(244,196,48,0.18),transparent_42%),radial-gradient(circle_at_bottom_left,rgba(232,117,47,0.16),transparent_45%)]" />
        <div className="relative max-w-7xl mx-auto px-4 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs sm:text-sm font-medium text-brand-gold">
              <Sparkles className="w-4 h-4" />
              <span>Admissions Open 2027–28 • Scholarship Test on 17 Jan</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.12] tracking-tight">
              Shaping Future Doctors & Engineers in Satara{" "}
              <span className="text-brand-gold">Since {ACADEMY_INFO.since}</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Structured coaching for{" "}
              <strong className="text-white">
                IIT-JEE, NEET-UG, MHT-CET & SSC/CBSE Foundation (Class 5–10)
              </strong>
              . Small batches, dedicated doubt solving, and complete parent-teacher
              transparency.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orangeDark text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-900/30 transition-all inline-flex items-center gap-2"
              >
                Book Free Counselling
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/login"
                className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm sm:text-base transition-all inline-flex items-center gap-2"
              >
                <GraduationCap className="w-5 h-5 text-brand-gold" />
                Try Student Portal Demo
              </Link>
            </div>

            {/* Trust Micro-pills */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                Weekly Mock Tests
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                PDF Notes & Recorded Lectures
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                Deshmukh Colony Campus
              </span>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-3 shadow-2xl">
              <div className="bg-white rounded-2xl overflow-hidden">
                <img
                  src="/images/hero.png"
                  alt="Nalavade Classes Students and Learning"
                  className="w-full h-64 sm:h-72 object-contain bg-gradient-to-b from-brand-sky to-white p-4"
                />
                <div className="p-4 sm:p-5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                      Next Batch Starting
                    </p>
                    <p className="text-sm sm:text-base font-bold text-slate-900">
                      12 January 2027 • Morning & Evening
                    </p>
                  </div>
                  <Link
                    href="/updates"
                    className="shrink-0 px-3.5 py-2 rounded-xl bg-brand-blue hover:bg-brand-blueDark text-white text-xs font-semibold transition-colors"
                  >
                    See All
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="max-w-7xl mx-auto px-4 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {KEY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-5 shadow-md border border-slate-100 text-center"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-brand-blue">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-slate-800 mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{stat.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Updates & Notifications */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-orange">
              <Bell className="w-3.5 h-3.5" />
              Live Notice Board
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Latest Updates, Openings & Alerts
            </h2>
          </div>
          <Link
            href="/updates"
            className="text-sm font-semibold text-brand-blue hover:text-brand-blueDark inline-flex items-center gap-1"
          >
            View All Notifications
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {latestNotices.map((notice) => (
            <div
              key={notice.id}
              className={`bg-white rounded-2xl p-6 border transition-shadow hover:shadow-md ${
                notice.isUrgent
                  ? "border-brand-orange/40 ring-1 ring-brand-orange/15"
                  : "border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-sky text-brand-blue">
                    {notice.category}
                  </span>
                  {notice.badge && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-orange text-white">
                      {notice.badge}
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {notice.date}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 leading-snug">
                {notice.title}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {notice.summary}
              </p>
              {notice.ctaLabel && notice.ctaHref && (
                <div className="mt-4">
                  <Link
                    href={notice.ctaHref}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand-blue hover:text-brand-orange transition-colors"
                  >
                    {notice.ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Courses Overview */}
      <section className="bg-white border-y border-slate-200/80 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-blue">
                <BookOpen className="w-3.5 h-3.5" />
                Academic Programs
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Courses Designed for Top Ranks
              </h2>
            </div>
            <Link
              href="/courses"
              className="text-sm font-semibold text-brand-blue hover:text-brand-blueDark inline-flex items-center gap-1"
            >
              Explore All Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSES.map((course) => (
              <div
                key={course.id}
                className="flex flex-col bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-brand-blue/50 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider ${
                      course.color === "orange"
                        ? "bg-orange-100 text-brand-orangeDark"
                        : course.color === "gold"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-brand-sky text-brand-blue"
                    }`}
                  >
                    {course.shortTag}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    {course.seatsLeft} seats left
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {course.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {course.target} • {course.duration}
                </p>

                <ul className="mt-4 space-y-2 text-xs text-slate-700 flex-1">
                  {course.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?course=${encodeURIComponent(course.name)}`}
                  className="mt-5 w-full py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-brand-blue hover:text-white hover:border-brand-blue text-slate-800 text-xs font-semibold text-center transition-colors"
                >
                  Enquire for Batch
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Nalavade Classes + Director Highlight */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white">
              <img
                src="/images/why.png"
                alt="Why Choose Nalavade Classes"
                className="w-full h-56 sm:h-64 object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200 bg-white mt-6">
              <img
                src="/images/director.png"
                alt="Director's Message"
                className="w-full h-56 sm:h-64 object-cover"
              />
            </div>
          </div>

          <div className="space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-orange">
              <Users className="w-3.5 h-3.5" />
              Why Families Trust Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              A Legacy of Curiosity, Discipline & Personal Mentorship
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              At Nalavade Classes, we don&apos;t believe in overcrowded halls. Every
              student gets personal academic attention, printed concept notes,
              regular chapter tests, and easy access to faculty for clearing doubts.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                {
                  title: "Student Resource Portal",
                  desc: "Instant PDF downloads & video tutorials for revision.",
                  icon: FileDown,
                },
                {
                  title: "Recorded Backup Classes",
                  desc: "Never miss a concept even if you miss a lecture.",
                  icon: PlayCircle,
                },
                {
                  title: "35+ Years Track Record",
                  desc: "Consistent top ranks in Satara since 1990.",
                  icon: Award,
                },
                {
                  title: "Simple Parent Updates",
                  desc: "Clear test reports & attendance tracking.",
                  icon: CheckCircle2,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-xl p-4 border border-slate-200 flex items-start gap-3"
                  >
                    <div className="p-2 rounded-lg bg-brand-sky text-brand-blue shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Achievers Banner */}
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                Pride of Satara
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                Recent Achievers & Toppers
              </h2>
            </div>
            <Link
              href="/gallery"
              className="text-sm font-semibold text-brand-gold hover:underline inline-flex items-center gap-1"
            >
              View Felicitation Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACHIEVERS.map((a) => (
              <div
                key={a.name}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5"
              >
                <div className="text-2xl font-extrabold text-brand-gold">
                  {a.score}
                </div>
                <div className="text-base font-bold text-white mt-2">
                  {a.name}
                </div>
                <div className="text-xs font-semibold text-sky-200 mt-0.5">
                  {a.exam}
                </div>
                <p className="text-xs text-slate-200/90 mt-2">{a.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
            Voices of Trust
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            What Parents & Students Say
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <Quote className="w-7 h-7 text-brand-gold mb-3" />
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="font-bold text-sm text-slate-900">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Enquiry & Demo Portal Callout */}
      <section className="max-w-7xl mx-auto px-4 pb-8">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 bg-brand-sky p-8 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-brand-blue text-white text-xs font-bold">
                Admission Enquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Not sure which batch fits best? Let us guide you.
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Fill in this short form and our friendly academic team will call
                you to discuss syllabus, fees, scholarship dates, and free demo
                lectures.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                Already a Student?
              </p>
              <p className="text-xs text-slate-600">
                Try the interactive Demo Student Portal to download sample PDF
                notes and watch revision video lectures.
              </p>
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-orange hover:text-brand-orangeDark"
              >
                Open Student Login
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
