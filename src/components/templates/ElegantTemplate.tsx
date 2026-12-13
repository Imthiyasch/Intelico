import React from "react";
import { ResumeData } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface TemplateProps {
  data: ResumeData;
}

function formatDisplayName(name?: string): string {
  const trimmed = (name || "").trim();
  if (!trimmed) return "Your Name";
  // Auto-capitalize only if user typed everything in lowercase
  if (trimmed === trimmed.toLowerCase()) {
    return trimmed.replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return trimmed;
}

export function ElegantTemplate({ data }: TemplateProps) {
  const {
    personalInfo,
    summary,
    experience = [],
    education = [],
    skills = [],
    projects = [],
    achievements = [],
    languages = [],
    certifications = [],
    tools = [],
    references,
  } = data;

  const hasPhoto = Boolean(personalInfo.photo?.trim());
  const cleanSummary = (summary || "").trim();
  const cleanJobRole = (data.jobRole || "").trim();
  const cleanReferences = (references || "").trim();

  // Filter out empty/blank entries so orphan bullets never appear in the PDF
  const validSkills = skills.map((s) => (s || "").trim()).filter(Boolean);
  const validTools = tools.map((t) => (t || "").trim()).filter(Boolean);
  const validLanguages = languages.map((l) => (l || "").trim()).filter(Boolean);
  const validAchievements = achievements.map((a) => (a || "").trim()).filter(Boolean);
  const validCertifications = certifications.filter(
    (c) => Boolean(c?.name?.trim() || c?.issuer?.trim() || c?.date?.trim())
  );
  const validExperience = experience.filter(
    (e) =>
      Boolean(
        e?.role?.trim() ||
          e?.company?.trim() ||
          (Array.isArray(e?.bullets) && e.bullets.some((b) => Boolean((b || "").trim())))
      )
  );
  const validEducation = education.filter(
    (e) => Boolean(e?.degree?.trim() || e?.field?.trim() || e?.institution?.trim())
  );
  const validProjects = projects.filter(
    (p) => Boolean(p?.name?.trim() || p?.description?.trim())
  );

  return (
    <div
      className="bg-white text-black w-full px-12 py-11 box-border print-area select-text"
      style={{
        fontFamily: "'Times New Roman', 'Georgia', 'Cambria', serif",
        fontSize: "10.5pt",
        lineHeight: 1.45,
        color: "#000000",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* Header */}
      <div
        className={`mb-6 ${
          hasPhoto ? "flex flex-row items-start justify-between gap-6" : ""
        }`}
      >
        <div className="flex-1 min-w-0">
          <h1
            className="text-[28px] font-bold tracking-normal text-black mb-1 leading-tight"
            style={{ fontFamily: "'Times New Roman', 'Georgia', serif" }}
          >
            {formatDisplayName(personalInfo.name)}
          </h1>

          {cleanJobRole && (
            <div className="text-[14px] font-normal text-gray-800 mb-2.5 leading-snug">
              {cleanJobRole}
            </div>
          )}

          <div className="text-[11.5px] text-gray-900 space-y-1 leading-[1.45]">
            {(personalInfo.phone || personalInfo.email) && (
              <div>
                {personalInfo.phone && (
                  <span>
                    <strong className="font-bold text-black">Phone:</strong>{" "}
                    {personalInfo.phone}
                  </span>
                )}
                {personalInfo.phone && personalInfo.email && (
                  <span className="text-gray-400 mx-2">|</span>
                )}
                {personalInfo.email && (
                  <span>
                    <strong className="font-bold text-black">Email:</strong>{" "}
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-blue-700 hover:underline"
                    >
                      {personalInfo.email}
                    </a>
                  </span>
                )}
              </div>
            )}

            {(personalInfo.location || personalInfo.nationality) && (
              <div>
                {personalInfo.location && (
                  <span>
                    <strong className="font-bold text-black">Location:</strong>{" "}
                    {personalInfo.location}
                  </span>
                )}
                {personalInfo.location && personalInfo.nationality && (
                  <span className="text-gray-400 mx-2">|</span>
                )}
                {personalInfo.nationality && (
                  <span>
                    <strong className="font-bold text-black">Nationality:</strong>{" "}
                    {personalInfo.nationality}
                  </span>
                )}
              </div>
            )}

            {personalInfo.linkedin && (
              <div>
                <strong className="font-bold text-black">LinkedIn:</strong>{" "}
                <a
                  href={
                    personalInfo.linkedin.startsWith("http")
                      ? personalInfo.linkedin
                      : `https://${personalInfo.linkedin}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline"
                >
                  {personalInfo.linkedin}
                </a>
              </div>
            )}

            {personalInfo.portfolio && (
              <div>
                <strong className="font-bold text-black">Portfolio:</strong>{" "}
                <a
                  href={
                    personalInfo.portfolio.startsWith("http")
                      ? personalInfo.portfolio
                      : `https://${personalInfo.portfolio}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline"
                >
                  {personalInfo.portfolio}
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Profile Photo — backgroundImage prevents aspect-ratio distortion in html2canvas */}
        {hasPhoto && (
          <div className="flex-shrink-0 pt-0.5">
            <div
              role="img"
              aria-label={personalInfo.name || "Profile"}
              className="rounded-full border border-gray-900"
              style={{
                width: "92px",
                height: "92px",
                backgroundImage: `url("${personalInfo.photo}")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }}
            />
          </div>
        )}
      </div>

      {/* Professional Summary */}
      {cleanSummary && (
        <ElegantSection title="PROFESSIONAL SUMMARY">
          <p className="text-[11.5px] text-gray-950 leading-[1.5] text-left">
            {cleanSummary}
          </p>
        </ElegantSection>
      )}

      {/* Core Skills (2 equal columns) */}
      {validSkills.length > 0 && (
        <ElegantSection title="CORE SKILLS">
          <div className="grid grid-cols-2 gap-x-10 gap-y-1.5 text-[11.5px]">
            {validSkills.map((skill, idx) => (
              <BulletRow key={idx}>{skill}</BulletRow>
            ))}
          </div>
        </ElegantSection>
      )}

      {/* Certification */}
      {validCertifications.length > 0 && (
        <ElegantSection title="CERTIFICATION">
          <div className="space-y-2 text-[11.5px]">
            {validCertifications.map((cert) => (
              <BulletRow key={cert.id}>
                <div className="font-bold text-black leading-[1.4]">
                  {cert.name}
                  {cert.date && (
                    <span className="font-normal text-gray-800 ml-1.5">
                      | {cert.date}
                    </span>
                  )}
                </div>
                {cert.issuer && (
                  <div className="text-gray-900 text-[11px] mt-0.5 leading-[1.35]">
                    {cert.issuer}
                  </div>
                )}
              </BulletRow>
            ))}
          </div>
        </ElegantSection>
      )}

      {/* Professional Experience */}
      {validExperience.length > 0 && (
        <ElegantSection title="PROFESSIONAL EXPERIENCE">
          <div className="space-y-4">
            {validExperience.map((exp) => {
              const validBullets = (exp.bullets || [])
                .map((b) => (b || "").trim())
                .filter(Boolean);
              return (
                <div key={exp.id} className="text-[11.5px]">
                  <div className="flex items-start justify-between gap-4 leading-[1.4]">
                    <span className="font-bold text-black text-[12px]">
                      {exp.role}
                    </span>
                    {(exp.startDate || exp.endDate) && (
                      <span className="font-bold text-black text-[11px] flex-shrink-0 text-right">
                        {formatDate(exp.startDate)} –{" "}
                        {exp.current ? "Present" : formatDate(exp.endDate)}
                      </span>
                    )}
                  </div>
                  {exp.company && (
                    <div className="text-[11px] text-gray-800 italic mt-0.5 mb-2 leading-[1.35]">
                      {exp.company}
                    </div>
                  )}
                  {validBullets.length > 0 && (
                    <div className="space-y-1">
                      {validBullets.map((b, i) => (
                        <BulletRow key={i}>{b}</BulletRow>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ElegantSection>
      )}

      {/* Education */}
      {validEducation.length > 0 && (
        <ElegantSection title="EDUCATION">
          <div className="space-y-2.5 text-[11.5px]">
            {validEducation.map((edu) => (
              <BulletRow key={edu.id}>
                <div className="flex items-start justify-between gap-4 leading-[1.4]">
                  <span className="font-bold text-black">
                    {edu.degree}
                    {edu.field ? ` in ${edu.field}` : ""}
                  </span>
                  {(edu.startYear || edu.endYear) && (
                    <span className="font-bold text-black text-[11px] flex-shrink-0 text-right">
                      {edu.startYear ? `${edu.startYear} – ` : ""}
                      {edu.endYear || ""}
                    </span>
                  )}
                </div>
                {edu.institution && (
                  <div className="text-gray-800 text-[11px] mt-0.5 leading-[1.35]">
                    {edu.institution}
                    {edu.gpa ? ` · GPA: ${edu.gpa}` : ""}
                  </div>
                )}
              </BulletRow>
            ))}
          </div>
        </ElegantSection>
      )}

      {/* Projects */}
      {validProjects.length > 0 && (
        <ElegantSection title="PROJECTS">
          <div className="space-y-2.5 text-[11.5px]">
            {validProjects.map((proj) => (
              <BulletRow key={proj.id}>
                <div className="flex items-start justify-between gap-4 leading-[1.4]">
                  <span className="font-bold text-black">
                    {proj.link ? (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        {proj.name}
                      </a>
                    ) : (
                      proj.name
                    )}
                  </span>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <span className="text-[11px] text-gray-700 italic flex-shrink-0 text-right">
                      {proj.technologies.join(", ")}
                    </span>
                  )}
                </div>
                {proj.description && (
                  <p className="text-[11px] text-gray-950 mt-0.5 leading-[1.45]">
                    {proj.description}
                  </p>
                )}
              </BulletRow>
            ))}
          </div>
        </ElegantSection>
      )}

      {/* Technical Skills */}
      {validTools.length > 0 && (
        <ElegantSection title="TECHNICAL SKILLS">
          <div className="text-[11.5px]">
            <BulletRow>{validTools.join(", ")}</BulletRow>
          </div>
        </ElegantSection>
      )}

      {/* Languages (2 equal columns) */}
      {validLanguages.length > 0 && (
        <ElegantSection title="LANGUAGES">
          <div className="grid grid-cols-2 gap-x-10 gap-y-1.5 text-[11.5px]">
            {validLanguages.map((lang, idx) => (
              <BulletRow key={idx}>{lang}</BulletRow>
            ))}
          </div>
        </ElegantSection>
      )}

      {/* Achievements */}
      {validAchievements.length > 0 && (
        <ElegantSection title="ACHIEVEMENTS">
          <div className="space-y-1 text-[11.5px]">
            {validAchievements.map((ach, idx) => (
              <BulletRow key={idx}>{ach}</BulletRow>
            ))}
          </div>
        </ElegantSection>
      )}

      {/* Personal Details */}
      {(personalInfo.dateOfBirth ||
        personalInfo.visaStatus ||
        personalInfo.nationality) && (
        <ElegantSection title="PERSONAL DETAILS">
          <div className="space-y-1 text-[11.5px] text-gray-950 leading-[1.45]">
            {personalInfo.dateOfBirth && (
              <div>
                <span className="font-bold text-black">Date of Birth:</span>{" "}
                {personalInfo.dateOfBirth}
              </div>
            )}
            {personalInfo.nationality && (
              <div>
                <span className="font-bold text-black">Nationality:</span>{" "}
                {personalInfo.nationality}
              </div>
            )}
            {personalInfo.visaStatus && (
              <div>
                <span className="font-bold text-black">Visa Status:</span>{" "}
                {personalInfo.visaStatus}
              </div>
            )}
          </div>
        </ElegantSection>
      )}

      {/* References */}
      {cleanReferences && (
        <ElegantSection title="REFERENCES">
          <p className="text-[11.5px] text-gray-950 leading-[1.45]">
            {cleanReferences}
          </p>
        </ElegantSection>
      )}
    </div>
  );
}

function BulletRow({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="text-gray-950 leading-[1.45]"
      style={{ display: "table", width: "100%" }}
    >
      <div
        className="text-black font-bold select-none"
        style={{
          display: "table-cell",
          width: "14px",
          verticalAlign: "top",
          lineHeight: "1.45",
        }}
      >
        •
      </div>
      <div
        style={{
          display: "table-cell",
          verticalAlign: "top",
          lineHeight: "1.45",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function ElegantSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5">
      <div
        className="font-bold text-black text-[12px] tracking-[0.06em] uppercase"
        style={{
          fontFamily: "'Times New Roman', 'Georgia', serif",
          lineHeight: 1.3,
          marginBottom: "7px",
        }}
      >
        {title}
      </div>
      <div
        className="w-full"
        style={{
          height: "1px",
          backgroundColor: "#111111",
          marginBottom: "10px",
        }}
      />
      <div>{children}</div>
    </div>
  );
}
