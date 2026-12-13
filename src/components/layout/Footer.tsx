import Link from "next/link";
import { MessageCircle, ExternalLink, Share2, Code2, Lock } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Resume Builder", href: "/builder" },
    { label: "ATS Guide", href: "/ats-guide" },
    { label: "Pricing", href: "/pricing" },
    { label: "Templates", href: "/#templates" },
  ],
  Company: [
    { label: "About", href: "/#about" },
    { label: "Features", href: "/#features" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Contact", href: "https://wa.me/919747509289?text=Hi%2C%20I%20need%20help%20with%20Intellico" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Refund Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#f2f3ff] border-t border-slate-200/80 text-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center mb-4">
              <div className="flex items-center justify-center bg-[#05004c] px-3.5 py-1.5 rounded-full shadow-sm transition-transform hover:scale-105">
                <span className="font-display font-extrabold text-xl tracking-tight">
                  <span className="text-white">Intelli</span>
                  <span className="text-[#FF9900]">co</span>
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Build ATS-optimized resumes in minutes using AI. Get more interviews, land your dream job.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <a
                href="https://wa.me/919747509289?text=Hi%2C%20I%20need%20help%20with%20Intellico"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-emerald-700 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Support
              </a>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700">
                <Lock className="w-3.5 h-3.5 text-[#0052FF]" />
                <span>Secured by Razorpay</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-4">
              {[
                { icon: Share2, href: "#", label: "Twitter" },
                { icon: ExternalLink, href: "#", label: "LinkedIn" },
                { icon: Code2, href: "#", label: "GitHub" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-[#0052FF] hover:border-[#0052FF]/40 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-600 hover:text-[#0052FF] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200/80 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Intellico. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Made with ❤️ in India 🇮🇳 &nbsp;·&nbsp; Payments secured by{" "}
            <span className="font-semibold text-[#0052FF]">Razorpay</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
