"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileDown,
  Lock,
  PlayCircle,
  Sparkles,
  User,
} from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { DEMO_STUDENT } from "@/data/academyData";

export default function LoginPage() {
  const router = useRouter();
  const { student, ready, login, loginDemo } = useAuth();
  const [identifier, setIdentifier] = useState(DEMO_STUDENT.email);
  const [password, setPassword] = useState(DEMO_STUDENT.password);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && student) {
      router.replace("/portal");
    }
  }, [ready, student, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(identifier, password);
    if (res.ok) {
      router.push("/portal");
    } else {
      setError(res.error || "Login failed.");
    }
  };

  const handleQuickDemo = () => {
    loginDemo();
    router.push("/portal");
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 sm:py-16">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-brand-navy via-[#0c355c] to-brand-blue text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-md">
              <img
                src="/images/logo.png"
                alt="Nalavade Classes Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-gold">
                <Sparkles className="w-3.5 h-3.5" />
                Demo Student Portal
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold mt-2 leading-tight">
                Welcome Back, Future Achiever
              </h1>
              <p className="text-sm text-slate-200 mt-3 leading-relaxed">
                Access your batch&apos;s downloadable PDF notes, formula sheets,
                and recorded video tutorials — all in one easy-to-use dashboard.
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-slate-100">
            <div className="flex items-center gap-2.5">
              <FileDown className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Instant PDF Preview & Download</span>
            </div>
            <div className="flex items-center gap-2.5">
              <PlayCircle className="w-4 h-4 text-brand-gold shrink-0" />
              <span>HD Concept Video Tutorials</span>
            </div>
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Personal Progress & Batch Notices</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Student Login
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Frontend demo only — no real account required.
              </p>
            </div>

            {/* One-Click Demo Banner */}
            <div className="bg-brand-sky border border-brand-blue/25 rounded-2xl p-4 space-y-3">
              <div className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-brand-navy block mb-1">
                  Demo Credentials (Pre-filled):
                </strong>
                <div>
                  Email / ID:{" "}
                  <code className="bg-white px-1.5 py-0.5 rounded font-mono text-brand-blue">
                    {DEMO_STUDENT.email}
                  </code>
                </div>
                <div className="mt-1">
                  Password:{" "}
                  <code className="bg-white px-1.5 py-0.5 rounded font-mono text-brand-blue">
                    {DEMO_STUDENT.password}
                  </code>
                </div>
              </div>
              <button
                type="button"
                onClick={handleQuickDemo}
                className="w-full py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orangeDark text-white font-semibold text-sm shadow-sm transition-colors inline-flex items-center justify-center gap-2"
              >
                Enter Demo Portal in One Click
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-slate-200" />
              <span className="bg-white px-3 text-xs text-slate-400 font-medium absolute">
                or sign in manually
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Student Email or Roll ID
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="student@nalavadeclasses.in"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="demo123"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-brand-blue hover:bg-brand-blueDark text-white font-semibold text-sm transition-colors"
              >
                Sign In to Student Portal
              </button>
            </form>

            <p className="text-center text-xs text-slate-500">
              Need help with admission or portal access?{" "}
              <Link href="/contact" className="text-brand-blue font-semibold hover:underline">
                Contact Office
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
