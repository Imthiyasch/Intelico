"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowDown,
  Check,
  X,
  FileText,
  Sparkles,
  Zap,
  User,
  Briefcase,
  Wrench,
  Globe,
  Users,
  Layers,
  Eye,
} from "lucide-react";

export default function BeforeAfterShowcase() {
  const [inspectIssues, setInspectIssues] = useState(false);

  return (
    <section id="ats-transformation" className="py-24 px-4 bg-[#f4f3fa] border-t border-[#05004c]/10">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#05004c]/10 text-[#05004c] text-xs font-bold tracking-widest uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#FF9900]" />
            ATS Transformation
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#05004c] leading-tight font-display tracking-tight">
            See the Difference: <span className="text-[#FF9900]">42/100 to 98/100</span>
          </h2>
          <p className="text-slate-600 mt-4 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Graphic templates with photos, icons, and sidebars silently fail automated screening. Watch how Intellico restructures the exact same candidate into an ATS-ready resume.
          </p>
        </div>

        {/* Dark Showcase Window */}
        <div className="rounded-3xl bg-[#040038] border border-white/10 ambient-shadow-lg overflow-hidden relative p-5 sm:p-8 md:p-10">
          {/* Dotted Background Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#2c267a_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none" />
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#FF9900]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#342a9e]/25 rounded-full blur-3xl pointer-events-none" />

          {/* Window Title Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0a0557] border border-white/15 text-xs font-medium text-slate-200 shadow-inner">
              <FileText className="w-3.5 h-3.5 text-[#FF9900]" />
              resume_optimized.pdf
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInspectIssues((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  inspectIssues
                    ? "bg-[#FF9900]/20 border-[#FF9900]/60 text-[#FF9900]"
                    : "bg-[#0a0557] border-white/15 text-slate-200 hover:border-[#FF9900]/40"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                {inspectIssues ? "Hide Parser Highlights" : "Inspect Parser Issues"}
              </button>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF9900]/15 border border-[#FF9900]/40 text-[#FF9900] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                AI optimized
              </span>
            </div>
          </div>

          {/* Before vs After Comparison */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            {/* Center Arrow Connector (Desktop) */}
            <div className="hidden lg:flex absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-30">
              <div className="w-12 h-12 rounded-full bg-[#FF9900] border-4 border-[#040038] shadow-lg shadow-[#FF9900]/30 flex items-center justify-center text-[#05004c]">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>

            {/* LEFT: BEFORE */}
            <div className="flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between mb-3.5 px-1">
                <span className="px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs font-bold tracking-wider uppercase">
                  BEFORE
                </span>
                <span className="text-sm font-semibold text-rose-300">
                  ATS score: <span className="font-bold text-rose-200">42/100</span>
                </span>
              </div>

              {/* Before Resume Paper */}
              <div className="bg-white rounded-xl overflow-hidden shadow-2xl border border-slate-700/50 flex-1 flex flex-col text-slate-800 select-none relative">
                {/* Navy Top Banner */}
                <div className="bg-[#163d66] text-white px-5 py-4 relative overflow-hidden">
                  {/* Decorative graphics that confuse ATS */}
                  <div className="absolute -left-6 -top-6 w-24 h-24 rounded-full bg-[#4a7c9b]/35" />
                  <div className="absolute left-4 top-8 w-16 h-16 rounded-full bg-[#6ba3be]/25" />

                  <div className="relative z-10 flex items-center gap-4">
                    {/* Profile Photo */}
                    <div
                      className={`relative flex-shrink-0 rounded-full p-0.5 transition-all ${
                        inspectIssues ? "ring-2 ring-rose-500 ring-offset-2 ring-offset-[#163d66]" : ""
                      }`}
                    >
                      <img
                        src="https://i.pravatar.cc/150?img=11"
                        alt="Candidate portrait"
                        className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full object-cover border-2 border-white/80"
                      />
                      {inspectIssues && (
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-rose-600 text-white text-[7px] font-bold px-1.5 py-0.5 rounded whitespace-nowrap shadow">
                          Image Ignored
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[8px] text-blue-200/90 truncate mb-1">
                        Operations &amp; Admin Specialist · +974 5512 3456 · james.anderson@email.com
                      </p>
                      <h3 className="text-xl sm:text-2xl font-light tracking-widest uppercase leading-tight text-white">
                        JAMES
                        <br />
                        ANDERSON
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Two-Column Broken Layout */}
                <div className="grid grid-cols-12 flex-1 text-[8.5px] leading-snug">
                  {/* Left Sidebar */}
                  <div
                    className={`col-span-5 bg-slate-50 p-3.5 border-r border-slate-200 space-y-3 transition-all ${
                      inspectIssues ? "bg-rose-50/40 outline outline-1 -outline-offset-2 outline-rose-400/70" : ""
                    }`}
                  >
                    <div>
                      <div className="inline-flex items-center gap-1 bg-[#163d66] text-white text-[7.5px] font-bold px-2 py-0.5 rounded-full mb-1.5 uppercase tracking-wide">
                        <User className="w-2.5 h-2.5" />
                        Profile
                      </div>
                      <p className="text-slate-600 text-[7.5px] leading-relaxed">
                        Hardworking professional with experience in office administration, customer service, and coordinating daily tasks across departments with strong communication.
                      </p>
                    </div>

                    <div>
                      <div className="inline-flex items-center gap-1 bg-[#163d66] text-white text-[7.5px] font-bold px-2 py-0.5 rounded-full mb-1.5 uppercase tracking-wide">
                        <Layers className="w-2.5 h-2.5" />
                        Skills
                      </div>
                      <ul className="space-y-0.5 text-slate-600 text-[7.5px]">
                        <li>• Office Administration</li>
                        <li>• Customer Support</li>
                        <li>• Record Keeping</li>
                        <li>• Scheduling</li>
                        <li>• Vendor Coordination</li>
                      </ul>
                    </div>

                    <div>
                      <div className="inline-flex items-center gap-1 bg-[#163d66] text-white text-[7.5px] font-bold px-2 py-0.5 rounded-full mb-1.5 uppercase tracking-wide">
                        <Wrench className="w-2.5 h-2.5" />
                        Software
                      </div>
                      <ul className="space-y-0.5 text-slate-600 text-[7.5px]">
                        <li>• MS Word &amp; Excel</li>
                        <li>• PowerPoint</li>
                        <li>• Outlook Email</li>
                        <li>• Tally ERP</li>
                      </ul>
                    </div>

                    <div>
                      <div className="inline-flex items-center gap-1 bg-[#163d66] text-white text-[7.5px] font-bold px-2 py-0.5 rounded-full mb-1 uppercase tracking-wide">
                        <Globe className="w-2.5 h-2.5" />
                        Languages
                      </div>
                      <p className="text-slate-600 text-[7.5px]">English | Hindi | Arabic</p>
                    </div>
                  </div>

                  {/* Right Main Column */}
                  <div className="col-span-7 p-3.5 space-y-3 bg-white">
                    <div>
                      <div className="inline-flex items-center gap-1 bg-[#163d66] text-white text-[7.5px] font-bold px-2 py-0.5 rounded-full mb-2 uppercase tracking-wide">
                        <Briefcase className="w-2.5 h-2.5" />
                        Work Experience
                      </div>

                      <div className="space-y-2.5">
                        <div>
                          <div className="text-[7px] text-slate-400">01/2022 – Present</div>
                          <div className="font-bold text-slate-900 text-[8px]">Global Business Solutions</div>
                          <div className="font-semibold text-[#163d66] text-[7.5px] mb-0.5">Administrative Assistant</div>
                          <p className="text-slate-600 text-[7.5px]">
                            Did office work, kept files, answered phone calls and emails, prepared reports and helped staff with travel and meeting bookings.
                          </p>
                        </div>

                        <div>
                          <div className="text-[7px] text-slate-400">06/2021 – 12/2022</div>
                          <div className="font-bold text-slate-900 text-[8px]">Al Noor Trading Company</div>
                          <div className="font-semibold text-[#163d66] text-[7.5px] mb-0.5">Customer Service Executive</div>
                          <p className="text-slate-600 text-[7.5px]">
                            Helped customers daily, solved complaints, handled orders and updated sales records accurately.
                          </p>
                        </div>

                        <div>
                          <div className="text-[7px] text-slate-400">2018 – 2021</div>
                          <div className="font-bold text-slate-900 text-[8px]">University of Calicut</div>
                          <div className="text-slate-600 text-[7.5px]">Bachelor of Business Administration</div>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`pt-1 ${
                        inspectIssues ? "bg-rose-50/40 p-1.5 rounded border border-rose-300/70" : ""
                      }`}
                    >
                      <div className="inline-flex items-center gap-1 bg-[#163d66] text-white text-[7.5px] font-bold px-2 py-0.5 rounded-full mb-1.5 uppercase tracking-wide">
                        <Users className="w-2.5 h-2.5" />
                        References
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[7px] text-slate-600">
                        <div>
                          <div className="font-bold text-slate-800">John Smith</div>
                          <div>Senior Manager</div>
                          <div>+974 5500 1232</div>
                        </div>
                        <div>
                          <div className="font-bold text-slate-800">Jane Doe</div>
                          <div>Operations Lead</div>
                          <div>+974 5500 3190</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Before Summary Points */}
              <div className="mt-4 space-y-2 px-1">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-rose-500/15 border border-rose-500/30 flex items-center justify-center flex-shrink-0">
                    <X className="w-3 h-3 text-rose-400" />
                  </span>
                  <span>Photo, icons and columns confuse ATS parsers</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-rose-500/15 border border-rose-500/30 flex items-center justify-center flex-shrink-0">
                    <X className="w-3 h-3 text-rose-400" />
                  </span>
                  <span>Key details scattered across graphics and sidebars</span>
                </div>
              </div>
            </div>

            {/* Mobile Arrow Separator */}
            <div className="flex lg:hidden justify-center -my-2">
              <div className="w-10 h-10 rounded-full bg-[#FF9900] shadow-lg shadow-[#FF9900]/30 flex items-center justify-center text-[#05004c]">
                <ArrowDown className="w-5 h-5" />
              </div>
            </div>

            {/* RIGHT: AFTER */}
            <div className="flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between mb-3.5 px-1">
                <span className="px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold tracking-wider uppercase">
                  AFTER
                </span>
                <span className="text-sm font-semibold text-emerald-400">
                  ATS score: <span className="font-bold text-emerald-300">98/100</span>
                </span>
              </div>

              {/* After Clean Single-Column Resume Paper */}
              <div className="bg-white rounded-xl overflow-hidden shadow-2xl border border-emerald-500/30 flex-1 flex flex-col p-5 sm:p-6 text-slate-800 select-none">
                {/* Clean Centered Header */}
                <div className="text-center border-b border-slate-200 pb-2.5 mb-3">
                  <h3 className="text-sm sm:text-base font-extrabold tracking-wide text-[#1e3a8a] uppercase">
                    JAMES ANDERSON
                  </h3>
                  <p className="text-[7.5px] font-bold text-slate-700 uppercase tracking-wider mt-0.5">
                    ADMINISTRATIVE ASSISTANT | CUSTOMER SERVICE | OFFICE ADMINISTRATION
                  </p>
                  <p className="text-[7px] text-slate-500 mt-1 leading-relaxed">
                    Phone: +974 5512 3456 | Email: james.anderson@email.com | LinkedIn: linkedin.com/in/jamesanderson
                    <br />
                    Location: Doha, Qatar | Nationality: Indian
                  </p>
                </div>

                {/* Professional Summary */}
                <div
                  className={`mb-2.5 transition-all ${
                    inspectIssues ? "bg-emerald-50/70 p-1.5 rounded border border-emerald-300/70" : ""
                  }`}
                >
                  <h4 className="text-[8px] font-bold text-[#1e3a8a] uppercase tracking-wider border-b border-slate-200 pb-0.5 mb-1">
                    Professional Summary
                  </h4>
                  <p className="text-[7.5px] text-slate-600 leading-relaxed">
                    Detail-oriented and results-driven administrative professional with over 4 years of experience in office administration, customer service, documentation, and operational coordination. Skilled in managing daily administrative activities, maintaining accurate records, handling client inquiries, and streamlining workflows across cross-functional teams.
                  </p>
                </div>

                {/* Professional Experience */}
                <div className="mb-2.5">
                  <h4 className="text-[8px] font-bold text-[#1e3a8a] uppercase tracking-wider border-b border-slate-200 pb-0.5 mb-1.5">
                    Professional Experience
                  </h4>

                  <div className="mb-2">
                    <div className="flex justify-between items-baseline text-[8px]">
                      <span className="font-bold text-slate-900">Administrative Assistant | January 2022 – Present</span>
                    </div>
                    <div className="text-[7.5px] italic text-slate-500 mb-0.5">Global Business Solutions LLC, Dubai, UAE</div>
                    <ul className="list-disc pl-3.5 space-y-0.5 text-[7.5px] text-slate-600 leading-snug">
                      <li>Manage daily administrative operations, ensuring smooth office workflow and on-time task completion.</li>
                      <li>Maintain over 500 digital and physical records, ensuring 100% audit readiness and rapid retrieval.</li>
                      <li>Handle incoming calls, emails, and executive scheduling while coordinating across 6 departments.</li>
                      <li>Support procurement, inventory tracking, and vendor invoice processing using MS Office &amp; Tally ERP.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline text-[8px]">
                      <span className="font-bold text-slate-900">Customer Service Executive | June 2021 – December 2022</span>
                    </div>
                    <div className="text-[7.5px] italic text-slate-500 mb-0.5">Al Noor Trading Company, Sharjah, UAE</div>
                    <ul className="list-disc pl-3.5 space-y-0.5 text-[7.5px] text-slate-600 leading-snug">
                      <li>Resolved an average of 40–50 customer inquiries daily, maintaining a 98% satisfaction score.</li>
                      <li>Processed client orders, service requests, and documentation with zero billing discrepancies.</li>
                    </ul>
                  </div>
                </div>

                {/* Education */}
                <div className="mb-2.5">
                  <h4 className="text-[8px] font-bold text-[#1e3a8a] uppercase tracking-wider border-b border-slate-200 pb-0.5 mb-1">
                    Education
                  </h4>
                  <div className="text-[7.5px] text-slate-700">
                    <span className="font-bold text-slate-900">Bachelor of Business Administration (BBA)</span> | 2021 — University of Calicut, India
                  </div>
                </div>

                {/* Core Skills */}
                <div className="mb-2">
                  <h4 className="text-[8px] font-bold text-[#1e3a8a] uppercase tracking-wider border-b border-slate-200 pb-0.5 mb-1">
                    Core Skills
                  </h4>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[7.5px] text-slate-600 pl-3 list-disc">
                    <div className="flex items-center gap-1.5"><span className="text-[#1e3a8a]">•</span> Office Administration &amp; Management</div>
                    <div className="flex items-center gap-1.5"><span className="text-[#1e3a8a]">•</span> Scheduling &amp; Appointment Coordination</div>
                    <div className="flex items-center gap-1.5"><span className="text-[#1e3a8a]">•</span> Customer Service &amp; Client Relations</div>
                    <div className="flex items-center gap-1.5"><span className="text-[#1e3a8a]">•</span> Microsoft Office (Word, Excel, PowerPoint)</div>
                    <div className="flex items-center gap-1.5"><span className="text-[#1e3a8a]">•</span> Data Entry &amp; Record Management</div>
                    <div className="flex items-center gap-1.5"><span className="text-[#1e3a8a]">•</span> Invoice Processing &amp; Documentation</div>
                  </div>
                </div>

                {/* Languages & Additional */}
                <div className="grid grid-cols-2 gap-4 pt-1 border-t border-slate-100 text-[7.5px] text-slate-600">
                  <div>
                    <span className="font-bold text-[#1e3a8a] uppercase">Languages: </span>
                    English | Hindi | Arabic
                  </div>
                  <div>
                    <span className="font-bold text-[#1e3a8a] uppercase">Visa Status: </span>
                    Employment Visa
                  </div>
                </div>
              </div>

              {/* After Summary Points */}
              <div className="mt-4 space-y-2 px-1">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </span>
                  <span>Clear sections, scannable at a glance</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-emerald-400" />
                  </span>
                  <span>Single column, standard headings, ATS-safe</span>
                </div>
              </div>
            </div>
          </div>

          {/* Window Footer */}
          <div className="relative z-10 mt-8 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <Zap className="w-3.5 h-3.5 text-[#FF9900]" />
              <span>Tailored ATS feedback powered by GPT-4o-mini</span>
            </div>
            <Link
              href="/builder?new=true"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF9900] hover:bg-[#e68a00] text-[#05004c] text-xs font-bold transition-all shadow-lg shadow-[#FF9900]/25"
            >
              Transform Your Resume Now
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

