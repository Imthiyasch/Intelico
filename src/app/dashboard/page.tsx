"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  FileText,
  Trash2,
  Edit,
  Download,
  Loader2,
  Zap,
  LayoutDashboard,
  Sparkles,
  Calendar,
  Crown,
  AlertCircle
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { supabase } from "@/lib/supabase";
import { Resume, TEMPLATES } from "@/lib/types";
import { truncate } from "@/lib/utils";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<{ email?: string; id?: string; user_metadata?: any } | null>(null);
  const [profile, setProfile] = useState<{ name?: string; plan?: string } | null>(null);
  const [subscription, setSubscription] = useState<{
    plan?: string | null;
    status?: string | null;
    expiresAt?: string | null;
  } | null>(null);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) {
        router.push("/auth");
        return;
      }
      setUser({
        email: data.user.email,
        id: data.user.id,
        user_metadata: data.user.user_metadata,
      });

      // 1. Fetch user profile
      const { data: profileData } = await supabase
        .from("users")
        .select("name, plan")
        .eq("id", data.user.id)
        .maybeSingle();

      if (profileData) {
        setProfile(profileData);
      }

      // 2. Fetch subscription details (plan and expiry)
      try {
        const { data: subData } = await supabase
          .from("subscriptions")
          .select("plan, status, expires_at, created_at")
          .eq("user_id", data.user.id)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (subData) {
          setSubscription({
            plan: subData.plan,
            status: subData.status,
            expiresAt: subData.expires_at,
          });
        } else if (profileData?.plan && profileData.plan.toLowerCase() !== "free") {
          setSubscription({
            plan: profileData.plan,
            status: "active",
            expiresAt: null,
          });
        } else {
          setSubscription(null);
        }
      } catch (err) {
        console.error("Subscription query error:", err);
        if (profileData?.plan && profileData.plan.toLowerCase() !== "free") {
          setSubscription({
            plan: profileData.plan,
            status: "active",
            expiresAt: null,
          });
        }
      }

      fetchResumes(data.user.id);
    });
  }, [router]);

  const fetchResumes = async (userId: string) => {
    setLoading(true);
    const { data } = await supabase
      .from("resumes")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });
    setResumes(data || []);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this resume? This cannot be undone.")) return;
    setDeleting(id);
    await supabase.from("resumes").delete().eq("id", id);
    setResumes((prev) => prev.filter((r) => r.id !== id));
    setDeleting(null);
  };

  const handleEdit = (resume: Resume) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("intellico_resume", JSON.stringify(resume.content_json));
      localStorage.setItem("intellico_template", resume.template_id);
      localStorage.setItem("intellico_resume_id", resume.id || "");
      localStorage.setItem("intellico_resume_title", resume.title);
    }
    router.push("/builder");
  };

  const handleTailor = (resume: Resume) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("intellico_resume", JSON.stringify(resume.content_json));
      localStorage.setItem("intellico_template", resume.template_id);
      localStorage.setItem("intellico_resume_id", resume.id || "");
      localStorage.setItem("intellico_resume_title", resume.title);
    }
    router.push("/builder");
  };

  const handleDownload = (resume: Resume) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("intellico_resume", JSON.stringify(resume.content_json));
      localStorage.setItem("intellico_template", resume.template_id);
      localStorage.setItem("intellico_resume_id", resume.id || "");
      localStorage.setItem("intellico_resume_title", resume.title);
    }
    router.push("/builder/preview?download=true");
  };

  const getTemplateName = (id: string) => TEMPLATES.find((t) => t.id === id)?.name || id;

  // Format plan name cleanly without ever showing "free"
  const getPlanDisplayName = (rawPlan?: string | null) => {
    if (!rawPlan) return null;
    const p = rawPlan.toLowerCase().trim();
    if (p === "free" || p === "none" || p === "") return null;
    if (p === "1-month" || p === "1_month" || p === "1month" || p === "starter") return "1 Month Plan";
    if (p === "3-months" || p === "3_months" || p === "3months" || p === "popular" || p === "pro") return "3 Months Plan";
    if (p === "best-value" || p === "best_value" || p === "premium") return "Best Value Plan";
    return `${rawPlan.charAt(0).toUpperCase() + rawPlan.slice(1)} Plan`;
  };

  // Format expiry date
  const formatExpiryDate = (dateStr?: string | null) => {
    if (!dateStr) return null;
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return null;
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return null;
    }
  };

  // Format user welcome name
  const getFormattedUserName = () => {
    if (profile?.name?.trim()) return profile.name.trim();
    const metaName = user?.user_metadata?.full_name || user?.user_metadata?.name;
    if (metaName?.trim()) return metaName.trim();
    if (user?.email) {
      const raw = user.email.split("@")[0];
      return raw.charAt(0).toUpperCase() + raw.slice(1);
    }
    return "there";
  };

  const activePlanKey = subscription?.plan || (profile?.plan && profile.plan.toLowerCase() !== "free" ? profile.plan : null);
  const currentPlanDisplayName = getPlanDisplayName(activePlanKey);
  const formattedExpiry = formatExpiryDate(subscription?.expiresAt);
  const isExpired = subscription?.expiresAt ? new Date(subscription.expiresAt) < new Date() : false;

  if (!user && loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9ff] text-[#0b0835]">
      <Navbar />

      <main className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header with Welcome Message */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <LayoutDashboard className="w-5 h-5 text-[#FF9900]" />
                <span className="text-sm text-[#05004c] font-semibold">Dashboard</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#05004c] tracking-tight">
                Welcome, <span className="text-[#FF9900]">{getFormattedUserName()}</span>! 👋
              </h1>
              <div className="text-slate-500 text-sm mt-2 flex items-center flex-wrap gap-2.5">
                <span>{user?.email}</span>
                <span>·</span>
                {currentPlanDisplayName ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Zap className="w-3.5 h-3.5 text-emerald-600" />
                    {currentPlanDisplayName}
                    {formattedExpiry && (
                      <span className="font-normal text-emerald-600">· Expires {formattedExpiry}</span>
                    )}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                    No Active Plan
                  </span>
                )}
                <Link
                  href="/pricing"
                  className="text-blue-600 hover:text-blue-700 font-semibold text-xs hover:underline flex items-center gap-0.5 ml-1"
                >
                  {currentPlanDisplayName ? "Manage Plan & Billing →" : "Upgrade Plan & Billing →"}
                </Link>
              </div>
            </div>

            <Link
              href="/builder"
              className="btn-primary"
              onClick={() => {
                if (typeof window !== "undefined") {
                  localStorage.removeItem("intellico_resume");
                  localStorage.removeItem("intellico_template");
                  localStorage.removeItem("intellico_resume_id");
                  localStorage.removeItem("intellico_resume_title");
                }
              }}
            >
              <Plus className="w-4 h-4" />
              New Resume
            </Link>
          </div>

          {/* Stats Bar & Current Subscription Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {/* Total Resumes */}
            <div className="glass rounded-2xl p-5 border border-slate-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-100 flex-shrink-0">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900">{resumes.length}</div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Resumes</div>
              </div>
            </div>

            {/* Current Subscription Plan */}
            <div className="glass rounded-2xl p-5 border border-slate-200 flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center border flex-shrink-0 ${
                  currentPlanDisplayName
                    ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                    : "bg-amber-50 border-amber-200 text-amber-600"
                }`}
              >
                <Zap className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-lg font-black text-slate-900 truncate">
                  {currentPlanDisplayName || "No Active Plan"}
                </div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Current Plan</div>
              </div>
            </div>

            {/* Plan Expiry Date */}
            <div className="glass rounded-2xl p-5 border border-slate-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center border border-purple-200 text-purple-600 flex-shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <div className="text-lg font-black text-slate-900 truncate">
                  {formattedExpiry || (currentPlanDisplayName ? "Active" : "—")}
                </div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {isExpired ? "Expired Date" : "Expiry Date"}
                </div>
              </div>
            </div>

            {/* Upgrade / Manage CTA */}
            <div className="glass rounded-2xl p-5 border border-slate-200 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {currentPlanDisplayName ? "Subscription" : "Upgrade"}
                </span>
                <Crown className="w-4 h-4 text-amber-500" />
              </div>
              <Link
                href="/pricing"
                className="btn-primary !py-2.5 !px-3 text-xs w-full text-center flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                {currentPlanDisplayName ? "Change Plan" : "Choose Plan (₹499)"}
              </Link>
            </div>
          </div>

          {/* Resumes Grid */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold font-display text-slate-900">Your Resumes</h2>
            <span className="text-xs font-medium text-slate-500">{resumes.length} {resumes.length === 1 ? "resume" : "resumes"}</span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass rounded-2xl h-56 shimmer-bg" />
              ))}
            </div>
          ) : resumes.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 border border-blue-100">
                <FileText className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-2xl font-display font-bold mb-3">No resumes yet</h2>
              <p className="text-slate-500 text-sm max-w-sm mb-8">
                Create your first ATS-optimized resume. It takes less than 5 minutes with AI assistance.
              </p>
              <Link href="/builder" className="btn-primary">
                <Plus className="w-4 h-4" />
                Create Your First Resume
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume) => (
                <div
                  key={resume.id}
                  className="glass rounded-2xl p-6 group border border-slate-200 hover:border-blue-200 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Preview Mockup */}
                    <div
                      onClick={() => handleEdit(resume)}
                      className="h-32 rounded-xl bg-slate-50 border border-slate-200 mb-4 flex flex-col gap-2 p-4 overflow-hidden cursor-pointer hover:border-blue-300 transition-colors"
                      title="Click to edit resume"
                    >
                      <div className="h-3 bg-slate-300 rounded w-2/3" />
                      <div className="h-2 bg-slate-200 rounded w-full" />
                      <div className="h-2 bg-slate-200 rounded w-4/5" />
                      <div className="h-px bg-slate-200" />
                      <div className="h-2 bg-slate-200 rounded w-1/3" />
                      <div className="h-2 bg-slate-200 rounded w-full" />
                    </div>

                    {/* Title & Metadata with Delete */}
                    <div className="flex items-start justify-between mb-4 gap-2">
                      <div className="min-w-0">
                        <h3
                          onClick={() => handleEdit(resume)}
                          className="font-semibold text-base leading-snug cursor-pointer hover:text-blue-600 transition-colors truncate"
                          title={resume.title}
                        >
                          {truncate(resume.title, 32)}
                        </h3>
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                          <span className="badge-brand text-xs">{getTemplateName(resume.template_id)}</span>
                          <span className="text-xs text-slate-400">
                            {new Date(resume.created_at || "").toLocaleDateString("en-IN")}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => resume.id && handleDelete(resume.id)}
                        disabled={deleting === resume.id}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all border border-transparent hover:border-red-200 flex-shrink-0"
                        title="Delete resume"
                        aria-label="Delete resume"
                      >
                        {deleting === resume.id ? (
                          <Loader2 className="w-4 h-4 animate-spin text-red-500" />
                        ) : (
                          <Trash2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Resume actions: Edit, Tailor, Download */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => handleEdit(resume)}
                      className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-all border border-slate-200"
                      title="Edit resume"
                    >
                      <Edit className="w-3.5 h-3.5 text-slate-500" />
                      Edit
                    </button>

                    <button
                      onClick={() => handleTailor(resume)}
                      className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-semibold text-purple-700 hover:text-purple-800 bg-purple-50 hover:bg-purple-100 border border-purple-200 transition-all"
                      title="Tailor resume with AI"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                      Tailor
                    </button>

                    <button
                      onClick={() => handleDownload(resume)}
                      className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-semibold text-blue-700 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-all"
                      title="Download PDF"
                    >
                      <Download className="w-3.5 h-3.5 text-blue-600" />
                      Download
                    </button>
                  </div>
                </div>
              ))}

              {/* Add new card */}
              <Link
                href="/builder"
                className="glass rounded-2xl p-6 border-dashed border-slate-300 flex flex-col items-center justify-center gap-3 hover:border-blue-400 hover:bg-blue-50/50 transition-all group min-h-[220px]"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    localStorage.removeItem("intellico_resume");
                    localStorage.removeItem("intellico_template");
                    localStorage.removeItem("intellico_resume_id");
                    localStorage.removeItem("intellico_resume_title");
                  }
                }}
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors border border-blue-100">
                  <Plus className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-slate-500 group-hover:text-blue-700">New Resume</span>
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
