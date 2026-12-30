"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, RotateCcw } from "lucide-react";

interface EnquiryFormProps {
  defaultCourse?: string;
  compact?: boolean;
}

const COURSE_OPTIONS = [
  "IIT-JEE (Main & Advanced)",
  "NEET-UG Medical Coaching",
  "MHT-CET Excellence Batch",
  "Foundation (Class 5 to 10)",
  "Scholarship Exam Registration",
  "Free Demo Lecture / Counselling",
];

export default function EnquiryForm({
  defaultCourse = "IIT-JEE (Main & Advanced)",
  compact = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [studentClass, setStudentClass] = useState("Class 11");
  const [course, setCourse] = useState(
    COURSE_OPTIONS.includes(defaultCourse) ? defaultCourse : COURSE_OPTIONS[0]
  );
  const [message, setMessage] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter the student or parent name.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    const refNo = `NC-ENQ-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refNo);
  };

  if (submittedRef) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 sm:p-8 text-center space-y-4 animate-fadeIn">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">
            Enquiry Submitted Successfully!
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Thank you, <span className="font-semibold text-slate-800">{name}</span>.
            Our admission counsellor will call you shortly on{" "}
            <span className="font-semibold text-slate-800">{phone}</span>.
          </p>
        </div>
        <div className="inline-block bg-white border border-emerald-200 rounded-xl px-4 py-2 text-xs text-slate-600">
          Demo Reference ID:{" "}
          <span className="font-mono font-bold text-emerald-700">{submittedRef}</span>
        </div>
        <p className="text-[11px] text-slate-500">
          (Demo mode: No data is sent to a server.)
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setName("");
            setPhone("");
            setMessage("");
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-white border border-emerald-300 text-emerald-700 hover:bg-emerald-100 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700 font-medium">
          {error}
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-4`}>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Student / Parent Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Rohan Deshmukh"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Mobile Number (WhatsApp) *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g., 9876543210"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue bg-white"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-4`}>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Current Class
          </label>
          <select
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue bg-white"
          >
            {["Class 5–7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12", "Repeater / Dropper"].map(
              (cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Interested Course / Purpose
          </label>
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue bg-white"
          >
            {COURSE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Message / Preferred Call Time (Optional)
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Let us know your board (SSC/CBSE/HSC) or any questions..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue bg-white resize-none"
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeDark text-white font-semibold text-sm shadow-sm transition-colors inline-flex items-center justify-center gap-2"
      >
        <Send className="w-4 h-4" />
        Request Free Callback & Counselling
      </button>
    </form>
  );
}
