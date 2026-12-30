"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Clock, Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import { ACADEMY_INFO } from "@/data/academyData";
import EnquiryForm from "@/components/EnquiryForm";

function ContactContent() {
  const searchParams = useSearchParams();
  const defaultCourse = searchParams.get("course") || undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
      <div className="bg-gradient-to-r from-brand-navy to-brand-blue rounded-3xl p-8 sm:p-12 text-white">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold">
          <MessageSquare className="w-4 h-4" />
          We&apos;re Here to Help
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
          Contact & Admission Enquiry
        </h1>
        <p className="text-slate-200 mt-2 max-w-2xl text-sm sm:text-base">
          Visit our campus in Satara, call our admission desk, or submit the
          enquiry form below for a quick callback.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Info Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-5">
            <h2 className="text-lg font-extrabold text-slate-900">
              Main Campus Details
            </h2>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-brand-sky text-brand-blue shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">
                  Address
                </p>
                <p className="text-sm text-slate-800 leading-relaxed mt-0.5">
                  {ACADEMY_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-orange-50 text-brand-orange shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">
                  Phone Numbers
                </p>
                <div className="mt-0.5 space-y-1">
                  {ACADEMY_INFO.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s+/g, "")}`}
                      className="block text-sm font-semibold text-brand-blue hover:underline"
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-brand-sky text-brand-blue shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">
                  Email
                </p>
                <a
                  href={`mailto:${ACADEMY_INFO.email}`}
                  className="text-sm font-semibold text-brand-blue hover:underline mt-0.5 block break-all"
                >
                  {ACADEMY_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">
                  Office Hours
                </p>
                <p className="text-sm text-slate-800 mt-0.5">
                  {ACADEMY_INFO.hours}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm h-64">
            <iframe
              title="Nalavade Classes Satara Map"
              src={ACADEMY_INFO.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-extrabold text-slate-900">
              Send an Admission Enquiry
            </h2>
            <p className="text-sm text-slate-600 mt-1 mb-6">
              Takes less than 30 seconds. Our staff will reach out with batch
              timings, fee structure, and scholarship test info.
            </p>
            <EnquiryForm defaultCourse={defaultCourse} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-500">
          Loading contact page...
        </div>
      }
    >
      <ContactContent />
    </Suspense>
  );
}
