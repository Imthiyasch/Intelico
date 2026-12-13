import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BeforeAfterShowcase from "@/components/landing/BeforeAfterShowcase";
import { ArrowRight, Sparkles, TrendingUp, CheckCircle2, FileText, Check, Cpu, Target, Upload, Columns2, Download } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] overflow-x-hidden font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-28 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Text & Actions */}
          <div className="max-w-xl animate-fade-in z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold tracking-wider uppercase mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Backed by AI &amp; Built for Your Career
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.08] tracking-tight mb-6 text-[#131b2e]">
              Build an ATS-Friendly Resume That Gets You <span className="text-[#0052FF] italic">Noticed</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
              Stop getting filtered out by automated tracking systems. Transform your experience into recruiter-ready, quantified impact statements in seconds.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0052FF] hover:bg-[#003ec7] text-white rounded-xl font-semibold transition-all duration-200 active:scale-95 ambient-shadow"
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#templates"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 border-2 border-[#0052FF] text-[#0052FF] hover:bg-[#0052FF]/5 rounded-xl font-semibold transition-all duration-200 active:scale-95"
              >
                See Templates
              </a>
            </div>
            
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-3.5">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative shadow-sm">
                      <Image src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" fill className="object-cover" unoptimized />
                    </div>
                  ))}
                </div>
                <div className="text-sm font-medium text-slate-600">
                  <div className="font-bold text-[#131b2e]">1M+ Active users</div>
                  <div className="text-xs text-slate-500">Trusted globally</div>
                </div>
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block" />
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200/80 ambient-shadow">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0052FF]" />
                <span className="text-xs font-bold text-[#131b2e] tracking-wide">98% ATS Pass Rate</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Resume Optimizer Dashboard */}
          <div className="relative h-[600px] w-full rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 ambient-shadow-lg animate-slide-up flex flex-col justify-between p-6 md:p-8">
            {/* Background Grid Accent */}
            <div className="absolute inset-0 bg-[radial-gradient(#312e81_1px,transparent_1px)] [background-size:20px_20px] opacity-40"></div>
            
            {/* Ambient Glowing Orbs */}
            <div className="absolute top-10 right-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-10 left-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

            {/* Dashboard Header Bar */}
            <div className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                </div>
                <span className="text-xs font-semibold text-slate-400 bg-slate-800/80 px-3 py-1 rounded-full border border-slate-700/60 flex items-center gap-1.5 ml-2">
                  <FileText className="w-3.5 h-3.5 text-blue-400" />
                  resume_v2_optimized.pdf
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full flex items-center gap-1.5 animate-pulse-slow">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Score: 98/100
                </span>
              </div>
            </div>

            {/* Resume Workspace / Document Simulator */}
            <div className="relative z-10 flex-1 flex flex-col justify-center max-w-lg mx-auto w-full">
              {/* Paper Sheet Representation */}
              <div className="bg-white text-slate-800 p-5 md:p-6 rounded-2xl shadow-2xl border border-slate-200 w-full font-sans transition-all duration-300">
                {/* Simulated Header */}
                <div className="text-center border-b border-slate-200 pb-3 mb-4">
                  <h3 className="font-extrabold text-base tracking-widest text-slate-900 leading-none">SARAH M. JENKINS</h3>
                  <p className="text-[10px] text-slate-500 font-semibold mt-1.5 uppercase tracking-wide">
                    Senior Software Engineer • San Francisco, CA • contact@sarahjenkins.dev
                  </p>
                </div>

                {/* Section */}
                <div className="mb-4">
                  <h4 className="text-[11px] font-bold tracking-widest text-blue-600 border-b border-blue-100 pb-1 mb-2 uppercase">Professional Experience</h4>
                  
                  {/* Job Header */}
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-xs font-bold text-slate-900">Senior React Architect</span>
                    <span className="text-[10px] text-slate-500 font-semibold">2023 - Present</span>
                  </div>
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-[10px] italic text-slate-600">GlobalTech Solutions Inc.</span>
                    <span className="text-[10px] text-slate-500">San Francisco, CA</span>
                  </div>

                  {/* Bullet points with Before/After visual comparison */}
                  <div className="space-y-3.5 text-[10.5px] leading-relaxed text-slate-700">
                    {/* Before Draft (Weak) */}
                    <div className="bg-red-50/70 border border-red-100 p-2.5 rounded-lg relative overflow-hidden group">
                      <div className="absolute top-0 right-0 bg-red-100 px-1.5 py-0.5 rounded-bl text-[8px] font-bold text-red-600 uppercase tracking-wider">
                        Weak Bullet
                      </div>
                      <span className="font-medium text-slate-500 line-through decoration-red-400 decoration-2">
                        Wrote code for the user login page and resolved database performance issues.
                      </span>
                    </div>

                    {/* AI Optimization Animation / Divider */}
                    <div className="flex items-center justify-center gap-3">
                      <div className="h-px flex-1 bg-gradient-to-r from-transparent to-blue-200"></div>
                      <div className="px-2.5 py-1 bg-blue-50 border border-blue-200 text-blue-600 font-bold text-[9px] uppercase tracking-widest rounded-full shadow-sm flex items-center gap-1">
                        <Cpu className="w-2.5 h-2.5 animate-spin" style={{ animationDuration: '6s' }} />
                        AI ATS Optimizer
                      </div>
                      <div className="h-px flex-1 bg-gradient-to-l from-transparent to-blue-200"></div>
                    </div>

                    {/* After Draft (Strong & Optimized) */}
                    <div className="bg-emerald-50/80 border border-emerald-200 p-2.5 rounded-lg relative overflow-hidden shadow-sm">
                      <div className="absolute top-0 right-0 bg-emerald-500 text-white px-1.5 py-0.5 rounded-bl text-[8px] font-bold uppercase tracking-wider flex items-center gap-0.5">
                        <Sparkles className="w-2.5 h-2.5 animate-pulse" />
                        ATS Score Up
                      </div>
                      <span className="font-semibold text-emerald-800 flex gap-1.5 items-start">
                        <span className="text-emerald-500 font-bold mt-0.5">✓</span>
                        Architected and delivered high-traffic authentication flows, reducing query latency by 42% and optimizing load speeds.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Overlays */}
            {/* Left Overlay */}
            <div className="absolute left-4 top-24 z-20 bg-slate-950/90 backdrop-blur-md border border-slate-800/80 p-3.5 rounded-xl shadow-glow w-44 hover:scale-105 transition-transform duration-300 animate-float hidden md:block">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1 rounded-lg bg-blue-500/10 text-blue-400">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-slate-200">Keywords Injected</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-snug">
                Added: <span className="text-blue-400 font-semibold">CI/CD, RESTful API, Performance Tuning</span>
              </p>
            </div>

            {/* Right Overlay */}
            <div className="absolute right-4 bottom-24 z-20 bg-slate-950/90 backdrop-blur-md border border-slate-800/80 p-3.5 rounded-xl shadow-glow w-44 hover:scale-105 transition-transform duration-300 [animation-delay:3s] animate-float hidden md:block">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="p-1 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-slate-200">ATS Formatting</span>
              </div>
              <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1">
                ✓ Standard margins ok
              </p>
              <p className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                ✓ No graphics blocking parser
              </p>
            </div>

            {/* Decorative Scanning Laser Line */}
            <div className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500/80 to-transparent pointer-events-none animate-scan z-30"></div>

            {/* Small Footer Text */}
            <div className="relative z-10 text-center text-[10px] text-slate-500 font-medium tracking-wide border-t border-slate-800/60 pt-3">
              ⚡ Tailored ATS feedback powered by GPT-4o-mini
            </div>
          </div>
        </div>
      </section>

      {/* Before & After ATS Transformation Showcase */}
      <BeforeAfterShowcase />

      {/* Secondary Section: Template Previews */}
      <section id="templates" className="py-24 px-4 bg-[#faf8ff] border-t border-slate-200/60">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold tracking-widest uppercase mb-4">
            Proven Templates
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-[#131b2e] leading-tight tracking-tight">
            Proven, ATS-Optimized <span className="text-[#0052FF]">Templates</span>
          </h2>
          <p className="text-slate-600 mt-4 text-base md:text-lg max-w-2xl mx-auto">
            Recruiter-approved layouts engineered for zero parsing errors and maximum visual clarity.
          </p>
        </div>
        
        {/* Real-looking Template Previews */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Classic Professional */}
          <div className="group bg-white rounded-2xl p-6 border border-slate-200/70 ambient-shadow hover:ambient-shadow-lg transition-all duration-300 flex flex-col">
            <div className="aspect-[3/4] bg-[#f2f3ff] rounded-xl border border-slate-200/80 mb-5 p-4 overflow-hidden flex flex-col select-none relative">
              <div className="bg-white rounded-lg p-4 shadow-sm flex-1 flex flex-col">
              {/* Miniature Classic Resume Layout */}
              <div className="font-serif text-slate-800 text-[9px] flex-1 flex flex-col justify-start">
                <div className="text-center border-b border-slate-800 pb-1.5 mb-2.5">
                  <h4 className="font-bold text-xs uppercase tracking-wide text-slate-900">JONATHAN R. VANCE</h4>
                  <p className="text-[7.5px] text-slate-500 mt-0.5">Finance Partner • New York, NY • j.vance@email.com</p>
                </div>
                
                {/* Summary */}
                <div className="mb-2">
                  <h5 className="font-bold text-[8.5px] border-b border-slate-300 pb-0.5 mb-1 uppercase tracking-wider text-slate-900">Professional Summary</h5>
                  <p className="text-slate-600 leading-normal text-[7.5px] italic">
                    Analytical and detail-oriented Corporate Finance Professional with 6+ years of experience leading strategic operations, financial forecasting, and cost-reduction initiatives.
                  </p>
                </div>

                {/* Experience */}
                <div className="mb-2">
                  <h5 className="font-bold text-[8.5px] border-b border-slate-300 pb-0.5 mb-1 uppercase tracking-wider text-slate-900">Professional Experience</h5>
                  <div className="mb-1.5">
                    <div className="flex justify-between font-bold text-[8px] text-slate-900">
                      <span>Lead Financial Analyst | Apex Advisory</span>
                      <span>2021 – Present</span>
                    </div>
                    <ul className="list-disc pl-3 text-slate-600 space-y-0.5 text-[7px] leading-normal mt-0.5">
                      <li>Directed $12M budgeting workflow, reducing operational variance by 14%.</li>
                      <li>Developed automated forecast pipelines across 4 business segments.</li>
                    </ul>
                  </div>
                  <div>
                    <div className="flex justify-between font-bold text-[8px] text-slate-900">
                      <span>Junior Analyst | Vantage Analytics</span>
                      <span>2019 – 2021</span>
                    </div>
                    <ul className="list-disc pl-3 text-slate-600 space-y-0.5 text-[7px] leading-normal mt-0.5">
                      <li>Conducted strategic research to support $18M client acquisition.</li>
                    </ul>
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h5 className="font-bold text-[8.5px] border-b border-slate-300 pb-0.5 mb-1 uppercase tracking-wider text-slate-900">Education</h5>
                  <div className="flex justify-between font-bold text-[8px] text-slate-900">
                    <span>MBA in Corporate Finance | Wharton School</span>
                    <span>Class of 2019</span>
                  </div>
                </div>
              </div>
              </div>
              <div className="absolute inset-0 bg-[#131b2e]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded-xl">
                <Link href="/builder?new=true" className="px-6 py-3 rounded-xl bg-[#0052FF] hover:bg-[#003ec7] text-white font-semibold text-sm shadow-lg transition-colors">
                  Use Template
                </Link>
              </div>
            </div>
            <h3 className="font-display font-bold text-[#131b2e] text-xl group-hover:text-[#0052FF] transition-colors mb-1.5">Classic Professional</h3>
            <p className="text-sm text-slate-600 mb-4 flex-1">Perfect for banking, consulting, law, and corporate finance.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-[11px] font-semibold">Finance</span>
              <span className="px-2.5 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-[11px] font-semibold">Consulting</span>
            </div>
          </div>

          {/* Card 2: Creative Modern */}
          <div className="group bg-white rounded-2xl p-6 border border-slate-200/70 ambient-shadow hover:ambient-shadow-lg transition-all duration-300 flex flex-col">
            <div className="aspect-[3/4] bg-[#f2f3ff] rounded-xl border border-slate-200/80 mb-5 overflow-hidden flex flex-col select-none relative">
              <div className="h-2 bg-gradient-to-r from-[#0052FF] via-indigo-500 to-purple-500 w-full"></div>
              <div className="bg-white flex-1 flex flex-col">
              
              {/* Miniature Creative Resume Layout */}
              <div className="font-sans text-slate-800 text-[9px] flex-1 flex flex-col justify-start p-4 pt-3.5">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-extrabold text-sm tracking-tight text-slate-900">ALEXA CHEN</h4>
                    <p className="text-[7.5px] font-bold text-blue-600 uppercase tracking-wider mt-0.5">Senior UX/UI & Product Designer</p>
                  </div>
                  <div className="text-[7px] text-right text-slate-500 leading-normal">
                    <p>Seattle, WA</p>
                    <p>alexa.design@email.com</p>
                  </div>
                </div>
                
                {/* Skills Row */}
                <div className="mb-3">
                  <div className="flex flex-wrap gap-1">
                    {["Figma", "Design Systems", "React", "Webflow", "Research"].map((sk) => (
                      <span key={sk} className="text-[6.5px] font-bold text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded-full border border-indigo-100/60">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div className="mb-3">
                  <div className="flex items-center gap-1 mb-1">
                    <h5 className="font-bold text-[8.5px] text-slate-900">EXPERIENCE</h5>
                    <div className="h-px flex-1 bg-slate-100"></div>
                  </div>
                  
                  <div className="mb-2">
                    <div className="flex justify-between font-bold text-[8px] text-slate-900">
                      <span>Lead Product Designer | PixelForge Studios</span>
                      <span className="font-normal text-slate-500">2022 – Present</span>
                    </div>
                    <ul className="list-disc pl-3 text-slate-600 space-y-0.5 text-[7px] leading-normal mt-0.5">
                      <li>Architected core design system, reducing design-to-dev shipping latency by 32%.</li>
                      <li>Re-designed mobile checkout funnel, driving a 24% increase in conversion rate.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between font-bold text-[8px] text-slate-900">
                      <span>Product Designer | TechLaunch Mobile</span>
                      <span className="font-normal text-slate-500">2020 – 2022</span>
                    </div>
                    <ul className="list-disc pl-3 text-slate-600 space-y-0.5 text-[7px] leading-normal mt-0.5">
                      <li>Shipped iOS companion app rated 4.8★ with 150k+ downloads.</li>
                    </ul>
                  </div>
                </div>

                {/* Education */}
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <h5 className="font-bold text-[8.5px] text-slate-900">EDUCATION</h5>
                    <div className="h-px flex-1 bg-slate-100"></div>
                  </div>
                  <div className="flex justify-between text-[7.5px] text-slate-700">
                    <span className="font-bold text-slate-900">B.S. Human-Computer Interaction</span>
                    <span>Univ. of Washington</span>
                  </div>
                </div>
              </div>
              </div>
              <div className="absolute inset-0 bg-[#131b2e]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded-xl z-20">
                <Link href="/builder?new=true" className="px-6 py-3 rounded-xl bg-[#0052FF] hover:bg-[#003ec7] text-white font-semibold text-sm shadow-lg transition-colors">
                  Use Template
                </Link>
              </div>
            </div>
            <h3 className="font-display font-bold text-[#131b2e] text-xl group-hover:text-[#0052FF] transition-colors mb-1.5">Creative Modern</h3>
            <p className="text-sm text-slate-600 mb-4 flex-1">Ideal for tech startups, product designers, software engineers, and marketers.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-[11px] font-semibold">Product</span>
              <span className="px-2.5 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-[11px] font-semibold">Engineering</span>
            </div>
          </div>

          {/* Card 3: Executive Layout */}
          <div className="group bg-white rounded-2xl p-6 border border-slate-200/70 ambient-shadow hover:ambient-shadow-lg transition-all duration-300 flex flex-col">
            <div className="aspect-[3/4] bg-white rounded-xl border border-slate-200/80 mb-5 overflow-hidden flex flex-col select-none relative">
              
              {/* Miniature Executive Resume Layout */}
              <div className="font-sans text-slate-800 text-[9px] flex-1 flex flex-col justify-start">
                {/* Bold Dark Header */}
                <div className="bg-slate-900 text-white p-3.5 pb-3">
                  <h4 className="font-black text-sm tracking-tight text-white">DERRICK S. VANCE</h4>
                  <p className="text-[7.5px] text-slate-300 font-semibold tracking-wider mt-0.5 uppercase">VP of Engineering & Tech Operations</p>
                  <p className="text-[6.5px] text-slate-400 mt-1">Austin, TX • d.vance@cloudcore.io • (512) 555-0199</p>
                </div>
                
                <div className="p-4 pt-3 flex-1 flex flex-col justify-between">
                  {/* Executive Summary */}
                  <div className="mb-2">
                    <h5 className="font-extrabold text-[8.5px] text-slate-900 border-b border-slate-900 pb-0.5 mb-1.5 uppercase">Executive Summary</h5>
                    <p className="text-slate-600 leading-normal text-[7.5px]">
                      Transformational Technology Leader with 12+ years of experience scaling global cloud infrastructure, building high-performing engineering orgs, and orchestrating multi-million dollar digital migrations.
                    </p>
                  </div>

                  {/* Core Experience */}
                  <div className="mb-2">
                    <h5 className="font-extrabold text-[8.5px] text-slate-900 border-b border-slate-900 pb-0.5 mb-1.5 uppercase">Key Leadership</h5>
                    
                    <div className="mb-1.5">
                      <div className="flex justify-between font-bold text-[8px] text-slate-900">
                        <span>VP of Infrastructure | CloudCore Tech</span>
                        <span className="font-semibold text-slate-500">2020 – Present</span>
                      </div>
                      <ul className="list-disc pl-3 text-slate-600 space-y-0.5 text-[7px] leading-normal mt-0.5">
                        <li>Spearheaded multi-cloud migration saving $1.4M in annual operating costs.</li>
                        <li>Scales engineering organization from 12 to 95+ engineers.</li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex justify-between font-bold text-[8px] text-slate-900">
                        <span>Director of DevOps | Global scale Inc.</span>
                        <span className="font-semibold text-slate-500">2016 – 2020</span>
                      </div>
                      <ul className="list-disc pl-3 text-slate-600 space-y-0.5 text-[7px] leading-normal mt-0.5">
                        <li>Architected high-availability orchestration platform, achieving 99.99% uptime.</li>
                      </ul>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div>
                    <h5 className="font-extrabold text-[8.5px] text-slate-900 border-b border-slate-900 pb-0.5 mb-1 uppercase">Core Competencies</h5>
                    <p className="text-[7.5px] text-slate-600 leading-normal mt-0.5 font-medium">
                      Cloud Architecture (AWS/GCP) • Scale Organization • Cybersecurity • Executive Strategy
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-[#131b2e]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded-xl z-20">
                <Link href="/builder?new=true" className="px-6 py-3 rounded-xl bg-[#0052FF] hover:bg-[#003ec7] text-white font-semibold text-sm shadow-lg transition-colors">
                  Use Template
                </Link>
              </div>
            </div>
            <h3 className="font-display font-bold text-[#131b2e] text-xl group-hover:text-[#0052FF] transition-colors mb-1.5">Executive Premium</h3>
            <p className="text-sm text-slate-600 mb-4 flex-1">Tailored for VPs, directors, team leaders, and senior executives.</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-[11px] font-semibold">Leadership</span>
              <span className="px-2.5 py-1 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-[11px] font-semibold">Director+</span>
            </div>
          </div>

        </div>
      </section>

      {/* About Intellico Section */}
      <section id="about" className="py-20 md:py-28 px-6 sm:px-10 bg-[#05004c] text-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Logo */}
          <div className="flex items-center justify-center">
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight font-display select-none">
              <span className="text-white">Intellic</span>
              <span className="text-[#FF9900]">o</span>
            </h2>
          </div>

          {/* Description */}
          <div className="flex flex-col items-center text-center max-w-xl mx-auto">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white tracking-normal mb-3">
              The End-to-End AI-Powered Resume Builder
            </h3>
            <p className="text-slate-200 text-xs sm:text-sm md:text-[15px] leading-relaxed">
              At Intellico, we believe that job searching shouldn&apos;t be held back by formatting rules and writer&apos;s block. We build tools that integrate state-of-the-art LLMs (GPT-4o-mini &amp; Gemini) with professional resume writing expertise. Our platform parses your existing credentials, structures them into clean, ATS-compliant formats, and tailors every bullet point to hit target job keywords.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="py-24 px-4 bg-[#070b14] text-white border-t border-slate-800/60">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/25 text-indigo-300 text-xs font-bold tracking-widest uppercase mb-4">
              Powerful Capabilities
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight font-display tracking-tight">
              Packed with <span className="text-blue-400">Advanced Features</span>
            </h2>
            <p className="text-slate-400 mt-4 text-base md:text-lg max-w-xl mx-auto">
              Everything you need to create, optimize, customize, and export professional resumes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {[
              {
                icon: Sparkles,
                title: "AI Resume Optimization",
                description:
                  "Improve your summary, skills and experience descriptions with clearer, stronger wording.",
              },
              {
                icon: Target,
                title: "Job-Specific Tailoring",
                description:
                  "Adjust your content to match the role you are applying for, so each version speaks to that employer.",
              },
              {
                icon: FileText,
                title: "ATS-Friendly Templates",
                description:
                  "Structured layouts designed so applicant tracking systems can read every section correctly.",
              },
              {
                icon: Upload,
                title: "Existing CV Upload",
                description:
                  "Upload the resume you already have and improve it, with no need to retype anything.",
              },
              {
                icon: Columns2,
                title: "Live Editing & Preview",
                description:
                  "Edit the AI-generated content yourself while watching the final resume update beside it.",
              },
              {
                icon: Download,
                title: "PDF & Word Export",
                description:
                  "Download the completed resume in the format each employer asks for.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-[#0e1526] hover:bg-[#121b31] p-5 rounded-2xl border border-slate-800/90 hover:border-slate-400/60 transition-all duration-300 flex flex-col group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#18223d] border border-indigo-400/20 group-hover:border-indigo-400/40 flex items-center justify-center mb-5 transition-colors">
                  <feature.icon className="w-4 h-4 text-indigo-300" />
                </div>
                <h3 className="text-[15px] font-bold text-white leading-snug mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-[13px] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-4 bg-[#faf8ff] border-t border-slate-200/60">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold tracking-widest uppercase mb-4">
              Transparent Pricing
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#131b2e] leading-tight font-display tracking-tight">
              Simple, Transparent <span className="text-[#0052FF]">Pricing</span>
            </h2>
            <p className="text-slate-600 mt-4 text-base md:text-lg max-w-xl mx-auto">
              No hidden subscriptions. Choose the plan that fits your job search timeline.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto items-stretch">
            {/* 1 Month Plan */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-8 sm:p-10 ambient-shadow hover:ambient-shadow-lg transition-all flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-2xl text-[#131b2e] mb-1.5">1 Month</h3>
                <p className="text-sm text-slate-500 mb-6">Ideal for quick resume refreshes and active applications.</p>
                <div className="flex items-baseline gap-1.5 mb-8">
                  <span className="font-display text-5xl font-extrabold text-[#131b2e]">₹499</span>
                  <span className="text-slate-500 text-sm">/ 1 month</span>
                </div>
                <ul className="space-y-3.5 text-sm text-slate-700 mb-8">
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#0052FF]" /> AI Optimization</li>
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#0052FF]" /> Access All ATS Templates</li>
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#0052FF]" /> PDF Download</li>
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#0052FF]" /> Access for 1 month</li>
                </ul>
              </div>
              <Link href="/pricing" className="w-full text-center py-3.5 border-2 border-[#0052FF] text-[#0052FF] hover:bg-[#0052FF]/5 rounded-xl font-semibold transition-colors text-sm">
                Choose 1 Month
              </Link>
            </div>
            
            {/* 3 Months Plan */}
            <div className="bg-white border-2 border-[#0052FF] rounded-2xl p-8 sm:p-10 ambient-shadow-lg transition-all flex flex-col justify-between relative">
              <div className="absolute -top-3.5 right-6 bg-[#0052FF] text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-md">
                ⭐ Most Popular
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl text-[#131b2e] mb-1.5">3 Months</h3>
                <p className="text-sm text-slate-500 mb-6">Best value for comprehensive job hunting and tailoring.</p>
                <div className="flex items-baseline gap-1.5 mb-8">
                  <span className="font-display text-5xl font-extrabold text-[#131b2e]">₹699</span>
                  <span className="text-slate-500 text-sm">/ 3 months</span>
                </div>
                <ul className="space-y-3.5 text-sm text-slate-700 mb-8">
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#0052FF]" /> AI Optimization</li>
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#0052FF]" /> Access All ATS Templates</li>
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#0052FF]" /> PDF Download</li>
                  <li className="flex items-center gap-2.5"><CheckCircle2 className="w-4 h-4 text-[#0052FF]" /> Access for 3 months</li>
                </ul>
              </div>
              <Link href="/pricing" className="w-full text-center py-3.5 bg-[#0052FF] hover:bg-[#003ec7] text-white rounded-xl font-semibold transition-colors text-sm ambient-shadow">
                Get 3 Months Access
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
