import React from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { ACADEMY_INFO } from "@/data/academyData";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white p-1 shrink-0">
              <img
                src="/images/logo.png"
                alt="Nalavade Classes Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white leading-tight">
                NALAVADE <span className="text-brand-gold">CLASSES</span>
              </h3>
              <p className="text-xs text-slate-400">
                Since {ACADEMY_INFO.since} • {ACADEMY_INFO.city}
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-300/90 leading-relaxed">
            Empowering students across Satara for over 35 years with strong academic
            fundamentals, personal mentorship, and proven results in IIT-JEE,
            NEET-UG, MHT-CET & SSC/CBSE Board exams.
          </p>
          <p className="text-xs italic text-brand-gold">
            &ldquo;{ACADEMY_INFO.tagline}&rdquo;
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-brand-gold transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/courses" className="hover:text-brand-gold transition-colors">
                Courses & Programs
              </Link>
            </li>
            <li>
              <Link href="/updates" className="hover:text-brand-gold transition-colors">
                Latest Updates & Notices
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-brand-gold transition-colors">
                Photo Gallery
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-brand-gold transition-colors">
                Admission Enquiry & Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Student Corner */}
        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
            Student Corner
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/login" className="hover:text-brand-gold transition-colors">
                Demo Student Login
              </Link>
            </li>
            <li>
              <Link href="/portal" className="hover:text-brand-gold transition-colors">
                Download PDF Notes
              </Link>
            </li>
            <li>
              <Link href="/portal" className="hover:text-brand-gold transition-colors">
                Video Tutorials
              </Link>
            </li>
            <li>
              <Link href="/updates" className="hover:text-brand-gold transition-colors">
                Scholarship Exam Alerts
              </Link>
            </li>
            <li>
              <a
                href={ACADEMY_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-brand-gold transition-colors"
              >
                Official Website
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
            Reach Our Campus
          </h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <span>{ACADEMY_INFO.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                {ACADEMY_INFO.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/\s+/g, "")}`}
                    className="block hover:text-brand-gold transition-colors"
                  >
                    {p}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-brand-orange shrink-0" />
              <a
                href={`mailto:${ACADEMY_INFO.email}`}
                className="hover:text-brand-gold transition-colors break-all"
              >
                {ACADEMY_INFO.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
              <span>{ACADEMY_INFO.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {ACADEMY_INFO.name}, Satara. All rights reserved.</p>
          <p>
            Interactive Frontend Demo • No live backend connected (uses sample data & PDFs)
          </p>
        </div>
      </div>
    </footer>
  );
}
