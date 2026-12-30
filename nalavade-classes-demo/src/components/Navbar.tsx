"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  GraduationCap,
  Menu,
  Phone,
  X,
  ArrowRight,
  LogOut,
  UserCircle2,
} from "lucide-react";
import { ACADEMY_INFO, NOTICES } from "@/data/academyData";
import { useAuth } from "./AuthContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/updates", label: "Updates & Notices" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { student, logout } = useAuth();
  const urgentNotices = NOTICES.filter((n) => n.isUrgent);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80">
      {/* Top Latest Updates Ticker Bar */}
      <div className="bg-brand-navy text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between gap-4 overflow-hidden">
          <div className="flex items-center gap-2 shrink-0 font-semibold text-brand-gold">
            <Bell className="w-3.5 h-3.5 animate-pulse" />
            <span className="hidden sm:inline">Latest Updates:</span>
          </div>
          <div className="marquee-wrapper flex-1 overflow-hidden whitespace-nowrap">
            <div className="marquee-track inline-flex items-center gap-10 animate-marquee">
              {[...urgentNotices, ...urgentNotices].map((item, idx) => (
                <Link
                  key={`${item.id}-${idx}`}
                  href="/updates"
                  className="inline-flex items-center gap-2 hover:text-brand-gold transition-colors"
                >
                  <span className="px-1.5 py-0.5 rounded bg-brand-orange text-white text-[10px] font-bold tracking-wide">
                    {item.badge || "UPDATE"}
                  </span>
                  <span>{item.title}</span>
                </Link>
              ))}
            </div>
          </div>
          <a
            href={`tel:${ACADEMY_INFO.phones[0].replace(/\s+/g, "")}`}
            className="hidden md:inline-flex items-center gap-1.5 shrink-0 text-slate-200 hover:text-brand-gold transition-colors font-medium"
          >
            <Phone className="w-3.5 h-3.5" />
            {ACADEMY_INFO.phones[0]}
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white p-1 border border-slate-100 shadow-sm flex items-center justify-center">
            <img
              src="/images/logo.png"
              alt="Nalavade Classes Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900">
              NALAVADE <span className="text-brand-blue">CLASSES</span>
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              Since {ACADEMY_INFO.since} • {ACADEMY_INFO.tagline}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? "bg-brand-sky text-brand-blue"
                      : "text-slate-700 hover:text-brand-blue hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Action Buttons */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            href="/contact"
            className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-brand-orange hover:bg-brand-orangeDark text-white shadow-sm transition-colors inline-flex items-center gap-1.5"
          >
            Enquire Now
            <ArrowRight className="w-4 h-4" />
          </Link>

          {student ? (
            <div className="flex items-center gap-2">
              <Link
                href="/portal"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-brand-blue hover:bg-brand-blueDark text-white shadow-sm transition-colors inline-flex items-center gap-1.5"
              >
                <UserCircle2 className="w-4 h-4" />
                Portal
              </Link>
              <button
                onClick={logout}
                title="Logout"
                className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-brand-blue text-brand-blue hover:bg-brand-sky transition-colors inline-flex items-center gap-1.5"
            >
              <GraduationCap className="w-4 h-4" />
              Student Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
          aria-label="Toggle Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2 shadow-lg animate-fadeIn">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  active
                    ? "bg-brand-sky text-brand-blue"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="w-full py-2.5 rounded-xl text-center text-sm font-semibold bg-brand-orange text-white"
            >
              Enquire Now
            </Link>
            {student ? (
              <>
                <Link
                  href="/portal"
                  onClick={() => setOpen(false)}
                  className="w-full py-2.5 rounded-xl text-center text-sm font-semibold bg-brand-blue text-white"
                >
                  Open Student Portal ({student.name.split(" ")[0]})
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  className="w-full py-2.5 rounded-xl text-center text-sm font-semibold border border-red-200 text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="w-full py-2.5 rounded-xl text-center text-sm font-semibold border border-brand-blue text-brand-blue"
              >
                Student Login (Demo)
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
