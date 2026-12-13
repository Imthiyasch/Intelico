import { NextRequest, NextResponse } from "next/server";
import { openai, aiModel } from "@/lib/ai";
import { requireAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

export const maxDuration = 60;

const RESUME_JSON_INSTRUCTIONS = `Return a JSON object with this exact structure:
{
  "personalInfo": {
    "name": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedin": "",
    "portfolio": ""
  },
  "summary": "",
  "experience": [
    {
      "id": "exp1",
      "company": "",
      "role": "",
      "startDate": "YYYY-MM",
      "endDate": "YYYY-MM",
      "current": false,
      "bullets": [""]
    }
  ],
  "education": [
    {
      "id": "edu1",
      "institution": "",
      "degree": "",
      "field": "",
      "startYear": "",
      "endYear": "",
      "gpa": ""
    }
  ],
  "skills": [],
  "certifications": [],
  "projects": [
    {
      "id": "proj1",
      "name": "",
      "description": "",
      "technologies": [],
      "link": ""
    }
  ],
  "achievements": [],
  "languages": [],
  "tools": [],
  "references": ""
}

Rules:
- dates must be in YYYY-MM format or empty string
- skills must be an array of strings (technical and soft skills)
- tools must be an array of strings (software tools, platforms, IDEs — e.g. Figma, Docker, Jira)
- bullets must be an array of strings
- achievements must be an array of strings
- languages must be an array of strings
- technologies must be an array of strings
- references should be a plain string containing names and contacts, or "Available upon request" if found
- generate unique IDs (exp1, exp2, edu1, proj1, etc.)
- if a field is not found, use empty string or empty array
- extract ALL work experience entries
- extract ALL project entries
- extract ALL achievements and languages if found
- separate tools (software/platforms) from skills (abilities/competencies) when possible`;

function cleanJsonString(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("```")) {
    return trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  }
  return trimmed;
}

/**
 * Fallback multimodal parser for scanned/image-based PDFs and CV images.
 * Uses Gemini 2.5 Flash native document/image understanding when GEMINI_API_KEY
 * is set, or OpenAI vision/file input when OPENAI_API_KEY is set.
 */
async function parseBinaryWithAI(
  buffer: Buffer,
  mimeType: string,
  fileName: string
): Promise<string> {
  const base64Data = buffer.toString("base64");
  const prompt = `You are a professional ATS resume parser and OCR specialist. Carefully read EVERY page and section of this attached CV/resume (even if it is a scanned document, Canva design, or image), extract all resume information, and return ONLY valid JSON.\n\n${RESUME_JSON_INSTRUCTIONS}`;

  if (process.env.GEMINI_API_KEY) {
    const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
      process.env.GEMINI_API_KEY
    )}`;

    const res = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                inline_data: {
                  mime_type: mimeType,
                  data: base64Data,
                },
              },
              { text: prompt },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("Gemini multimodal CV parse failed:", res.status, errText);
      throw new Error("AI document reader failed to process this file");
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      throw new Error("Empty response from Gemini document parser");
    }
    return text;
  }

  // OpenAI fallback (supports images via image_url and PDFs via file block)
  const contentPart: any = mimeType.startsWith("image/")
    ? {
        type: "image_url",
        image_url: { url: `data:${mimeType};base64,${base64Data}` },
      }
    : {
        type: "file",
        file: {
          filename: fileName,
          file_data: `data:${mimeType};base64,${base64Data}`,
        },
      };

  const response = await openai.chat.completions.create({
    model: aiModel,
    messages: [
      {
        role: "system",
        content:
          "You are a professional ATS resume parser. Extract information from the provided CV document/image and return valid JSON matching the exact requested structure.",
      },
      {
        role: "user",
        content: [contentPart, { type: "text", text: prompt }],
      },
    ],
    temperature: 0.2,
    response_format: { type: "json_object" },
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Empty response from AI document parser");
  }
  return content;
}

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuth(req);
    if (auth.error) return auth.error;

    const rate = checkRateLimit(`ai:parse-cv:${auth.user.id}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait before parsing another CV." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    if (!process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "AI service API key not configured" }, { status: 503 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      return NextResponse.json({ error: "File too large (max 5MB)" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const lowerName = (file.name || "").toLowerCase();
    const mimeType = (file.type || "").toLowerCase();

    const isPdf = lowerName.endsWith(".pdf") || mimeType === "application/pdf";
    const isDocx =
      lowerName.endsWith(".docx") ||
      mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    const isLegacyDoc = lowerName.endsWith(".doc") && !isDocx;
    const isImage =
      mimeType.startsWith("image/") ||
      /\.(png|jpe?g|webp)$/i.test(lowerName);
    const isTxt = lowerName.endsWith(".txt") || mimeType === "text/plain";

    if (isLegacyDoc) {
      return NextResponse.json(
        { error: "Legacy .doc format is not supported. Please save your resume as .docx or .pdf and upload again." },
        { status: 400 }
      );
    }

    if (!isPdf && !isDocx && !isImage && !isTxt) {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload a PDF, Word (.docx), or image (PNG/JPG) resume." },
        { status: 400 }
      );
    }

    let extractedText = "";
    let rawAiContent = "";

    if (isPdf) {
      try {
        // Use standard require instead of dynamic import to bypass ESM/CJS interop quirks in Webpack/Next.js
        const pdfParse = require("pdf-parse");
        const pdfData = await pdfParse(buffer);
        extractedText = (pdfData?.text || "").trim();
      } catch (pdfErr) {
        console.warn("pdf-parse failed, falling back to multimodal AI OCR:", pdfErr);
        extractedText = "";
      }

      // If PDF is scanned, image-based (e.g., Canva/Photoshop export), or pdf-parse returned too little text,
      // send the PDF directly to multimodal AI OCR instead of failing!
      if (extractedText.length < 30) {
        rawAiContent = await parseBinaryWithAI(buffer, "application/pdf", file.name || "resume.pdf");
      }
    } else if (isDocx) {
      const mammoth = await import("mammoth");
      try {
        const result = await mammoth.extractRawText({ buffer });
        extractedText = (result?.value || "").trim();
      } catch (docxErr) {
        console.warn("mammoth.extractRawText failed, trying HTML fallback:", docxErr);
      }

      if (!extractedText) {
        try {
          const htmlResult = await mammoth.convertToHtml({ buffer });
          extractedText = (htmlResult?.value || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        } catch (htmlErr) {
          console.warn("mammoth.convertToHtml failed:", htmlErr);
        }
      }

      if (!extractedText) {
        return NextResponse.json(
          { error: "Could not extract text from this Word document. Try saving it as a PDF and uploading again." },
          { status: 400 }
        );
      }
    } else if (isImage) {
      const resolvedMime =
        mimeType && mimeType.startsWith("image/")
          ? mimeType
          : lowerName.endsWith(".png")
          ? "image/png"
          : lowerName.endsWith(".webp")
          ? "image/webp"
          : "image/jpeg";
      rawAiContent = await parseBinaryWithAI(buffer, resolvedMime, file.name || "resume.png");
    } else if (isTxt) {
      extractedText = buffer.toString("utf-8").trim();
      if (!extractedText) {
        return NextResponse.json({ error: "The uploaded text file is empty." }, { status: 400 });
      }
    }

    // Standard text-based AI parsing when text was successfully extracted
    if (!rawAiContent) {
      const prompt = `Extract all resume information from the following CV text and return it as structured JSON.

CV Text:
${extractedText.substring(0, 12000)}

${RESUME_JSON_INSTRUCTIONS}`;

      const response = await openai.chat.completions.create({
        model: aiModel,
        messages: [
          {
            role: "system",
            content:
              "You are a professional ATS resume parser. Extract information from the provided CV text and return it as valid JSON matching the exact requested structure.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.2,
        response_format: { type: "json_object" },
      });

      const content = response.choices[0]?.message?.content;
      if (!content) {
        throw new Error("Empty response from AI");
      }
      rawAiContent = content;
    }

    const parsed = JSON.parse(cleanJsonString(rawAiContent));
    // The AI might return the data nested under a key — handle both cases
    const resumeData = parsed.resumeData || parsed;

    // Ensure proper structure and generate IDs if missing
    if (!resumeData.personalInfo) {
      resumeData.personalInfo = {
        name: "",
        email: "",
        phone: "",
        location: "",
        linkedin: "",
        portfolio: "",
      };
    }
    if (!resumeData.summary) {
      resumeData.summary = "";
    }
    if (!Array.isArray(resumeData.experience)) {
      resumeData.experience = [];
    } else {
      resumeData.experience = resumeData.experience.map((exp: any, index: number) => ({
        id: exp.id || `exp${index + 1}`,
        company: exp.company || "",
        role: exp.role || "",
        startDate: exp.startDate || "",
        endDate: exp.endDate || "",
        current: !!exp.current,
        bullets: Array.isArray(exp.bullets) ? exp.bullets : [],
      }));
    }
    if (!Array.isArray(resumeData.education)) {
      resumeData.education = [];
    } else {
      resumeData.education = resumeData.education.map((edu: any, index: number) => ({
        id: edu.id || `edu${index + 1}`,
        institution: edu.institution || "",
        degree: edu.degree || "",
        field: edu.field || "",
        startYear: edu.startYear || "",
        endYear: edu.endYear || "",
        gpa: edu.gpa || "",
      }));
    }
    if (!Array.isArray(resumeData.skills)) {
      resumeData.skills = [];
    }
    if (!Array.isArray(resumeData.certifications)) {
      resumeData.certifications = [];
    }
    if (!Array.isArray(resumeData.projects)) {
      resumeData.projects = [];
    } else {
      resumeData.projects = resumeData.projects.map((proj: any, index: number) => ({
        id: proj.id || `proj${index + 1}`,
        name: proj.name || "",
        description: proj.description || "",
        technologies: Array.isArray(proj.technologies) ? proj.technologies : [],
        link: proj.link || "",
      }));
    }
    if (!Array.isArray(resumeData.achievements)) {
      resumeData.achievements = [];
    }
    if (!Array.isArray(resumeData.languages)) {
      resumeData.languages = [];
    }
    if (!Array.isArray(resumeData.tools)) {
      resumeData.tools = [];
    }
    if (typeof resumeData.references !== "string") {
      resumeData.references = "";
    }

    return NextResponse.json({ resumeData });
  } catch (err) {
    console.error("Parse CV error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to parse CV" },
      { status: 500 }
    );
  }
}
