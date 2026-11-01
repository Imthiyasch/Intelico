export interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin?: string;
    portfolio?: string;
    photo?: string;
    nationality?: string;
    dateOfBirth?: string;
    visaStatus?: string;
  };
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
  certifications?: CertificationItem[];
  projects?: ProjectItem[];
  achievements?: string[];
  languages?: string[];
  tools?: string[];
  references?: string;
  jobRole?: string;
  industry?: string;
  additionalInstructions?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  gpa?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
}

export type TemplateId =
  | "classic"
  | "modern"
  | "minimal"
  | "bold"
  | "executive"
  | "sapphire"
  | "elegant";

export interface Resume {
  id?: string;
  user_id?: string;
  title: string;
  content_json: ResumeData;
  template_id: TemplateId;
  created_at?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  highlighted: boolean;
  razorpayPlanId?: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "1-month",
    name: "1 Month",
    price: 499,
    period: "1 month",
    features: [
      "AI Optimization",
      "Access All ATS Templates",
      "PDF Download",
      "Access for 1 month",
    ],
    highlighted: false,
  },
  {
    id: "3-months",
    name: "3 Months",
    price: 699,
    period: "3 months",
    features: [
      "AI Optimization",
      "Access All ATS Templates",
      "PDF Download",
      "Access for 3 months",
    ],
    highlighted: true,
  },
];

export const TEMPLATES = [
  { id: "modern" as TemplateId, name: "Modern", description: "Blue accents, clean" },
  { id: "classic" as TemplateId, name: "Classic", description: "Timeless black & white" },
  { id: "sapphire" as TemplateId, name: "Sapphire Diamond", description: "Navy accents, diamond dividers, optional photo" },
  { id: "elegant" as TemplateId, name: "Elegant Serif", description: "Editorial serif style, clean horizontal rules, optional photo" },
  { id: "minimal" as TemplateId, name: "Minimal", description: "Whitespace-focused" },
  { id: "bold" as TemplateId, name: "Bold", description: "Strong dark header" },
  { id: "executive" as TemplateId, name: "Executive", description: "Conservative, professional" },
];

export const EMPTY_RESUME: ResumeData = {
  personalInfo: {
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
    photo: "",
    nationality: "",
    dateOfBirth: "",
    visaStatus: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  projects: [],
  achievements: [],
  languages: [],
  tools: [],
  references: "",
  jobRole: "",
  industry: "",
  additionalInstructions: "",
};
