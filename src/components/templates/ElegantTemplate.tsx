import React from "react";
import { ResumeData } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface TemplateProps {
  data: ResumeData;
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

  const hasPhoto = Boolean(personalInfo.photo);

  return (
    <div
      className="bg-white text-black w-full p-10 box-border print-area select-text"
      style={{
        fontFamily: "'Times New Roman', 'Georgia', 'Cambria', serif",
        fontSize: "10pt",
        lineHeight: 1.45,
        color: "#000000",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      {/* Header */}
      <div
        className={`mb-4 ${
          hasPhoto ? "flex flex-row items-start justify-between gap-6" : ""
        }`}
      >
        <div className="flex-1 min-w-0">
          <h1
            className="text-[26px] font-bold tracking-normal text-black mb-1 leading-tight"
            style={{ fontFamily: "'Times New Roman', 'Georgia', serif" }}
          >
            {personalInfo.name || "Your Name"}
          </h1>

          {(data.jobRole || personalInfo.name) && (
            <div className="text-[13.5px] font-normal text-gray-900 mb-2 leading-snug">
              {data.jobRole || "Professional Title"}
            </div>
          )}

          <div className="text-[11.5px] text-gray-900 space-y-0.5 leading-[1.45]">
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
      {summary && (
        <ElegantSection title="PROFESSIONAL SUMMARY">
          <p className="text-[11.5px] text-gray-950 leading-[1.45] text-left">
            {summary}
          </p>
        </ElegantSection>
      )}

      {/* Core Skills (2 equal columns) */}
      {skills.length > 0 && (
        <ElegantSection title="CORE SKILLS">
          <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-[11.5px]">
            {skills.map((skill, idx) => (
              <BulletRow key={idx}>{skill}</BulletRow>
            ))}
          </div>
        </ElegantSection>
      )}

      {/* Certification */}
      {certifications.length > 0 && (
        <ElegantSection title="CERTIFICATION">
          <div className="space-y-2 text-[11.5px]">
            {certifications.map((cert) => (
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
      {experience.length > 0 && (
        <ElegantSection title="PROFESSIONAL EXPERIENCE">
          <div className="space-y-3.5">
            {experience.map((exp) => (
              <div key={exp.id} className="text-[11.5px]">
                <div className="flex items-start justify-between gap-4 leading-[1.35]">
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
                  <div className="text-[11px] text-gray-900 italic mb-1.5 leading-[1.35]">
                    {exp.company}
                  </div>
                )}
                <div className="space-y-1">
                  {exp.bullets.filter(Boolean).map((b, i) => (
                    <BulletRow key={i}>{b}</BulletRow>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ElegantSection>
      )}

      {/* Education */}
      {education.length > 0 && (
        <ElegantSection title="EDUCATION">
          <div className="space-y-2 text-[11.5px]">
            {education.map((edu) => (
              <BulletRow key={edu.id}>
                <div className="flex items-start justify-between gap-4 leading-[1.35]">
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
                  <div className="text-gray-900 text-[11px] mt-0.5 leading-[1.35]">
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
      {projects.length > 0 && (
        <ElegantSection title="PROJECTS">
          <div className="space-y-2 text-[11.5px]">
            {projects.map((proj) => (
              <BulletRow key={proj.id}>
                <div className="flex items-start justify-between gap-4 leading-[1.35]">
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
                  <p className="text-[11px] text-gray-950 mt-0.5 leading-[1.4]">
                    {proj.description}
                  </p>
                )}
              </BulletRow>
            ))}
          </div>
        </ElegantSection>
      )}

      {/* Technical Skills */}
      {tools.length > 0 && (
        <ElegantSection title="TECHNICAL SKILLS">
          <div className="text-[11.5px]">
            <BulletRow>{tools.join(", ")}</BulletRow>
          </div>
        </ElegantSection>
      )}

      {/* Languages (2 equal columns) */}
      {languages.length > 0 && (
        <ElegantSection title="LANGUAGES">
          <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-[11.5px]">
            {languages.map((lang, idx) => (
              <BulletRow key={idx}>{lang}</BulletRow>
            ))}
          </div>
        </ElegantSection>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <ElegantSection title="ACHIEVEMENTS">
          <div className="space-y-1 text-[11.5px]">
            {achievements.map((ach, idx) => (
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
      {references && (
        <ElegantSection title="REFERENCES">
          <p className="text-[11.5px] text-gray-950 leading-[1.45]">
            {references}
          </p>
        </ElegantSection>
      )}
    </div>
  );
}

function BulletRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start text-gray-950 leading-[1.45]">
      <span
        className="text-black font-bold flex-shrink-0 select-none"
        style={{ width: "14px", lineHeight: "1.45" }}
      >
        •
      </span>
      <div className="flex-1 min-w-0 leading-[1.45]">{children}</div>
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
    <div className="mb-4">
      <div
        className="font-bold text-black text-[12px] tracking-wider uppercase leading-snug"
        style={{ fontFamily: "'Times New Roman', 'Georgia', serif" }}
      >
        {title}
      </div>
      <div
        className="w-full mt-1 mb-2"
        style={{ height: "1px", backgroundColor: "#000000" }}
      />
      <div>{children}</div>
    </div>
  );
}
