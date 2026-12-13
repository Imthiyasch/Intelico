import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { openai, aiModel } from "@/lib/ai";
import { requireAuth } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const analyzeSchema = z.object({
  resumeData: z.record(z.string(), z.unknown()),
  jobDescription: z.string().trim().min(10).max(15_000),
});

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuth(req);
    if (auth.error) return auth.error;

    const rate = checkRateLimit(`ai:analyze:${auth.user.id}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait before analyzing again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
      );
    }

    if (!process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "AI service API key not configured" }, { status: 503 });
    }

    const parsedBody = analyzeSchema.safeParse(await req.json().catch(() => null));
    if (!parsedBody.success) {
      return NextResponse.json({ error: "Invalid resumeData or jobDescription" }, { status: 400 });
    }

    const { resumeData, jobDescription } = parsedBody.data;
    if (JSON.stringify(resumeData).length > 50_000) {
      return NextResponse.json({ error: "Resume payload too large" }, { status: 413 });
    }

    const prompt = `You are an expert ATS (Applicant Tracking System) recruiter and resume scanner.

Analyze the following resume against the job description below.

Resume JSON:
${JSON.stringify(resumeData, null, 2)}

Job Description:
${jobDescription}

Generate an audit report and return it as a JSON object with this exact structure:
{
  "score": 85,
  "matchedKeywords": ["React", "TypeScript"],
  "missingKeywords": ["Docker", "CI/CD"],
  "suggestions": [
    "Add more detail about your experience with Docker in your Projects section.",
    "Mention automated CI/CD pipelines under your Senior Engineer experience."
  ]
}

Rules:
- score must be a number between 0 and 100
- matchedKeywords must be an array of strings
- missingKeywords must be an array of strings
- suggestions must be an array of strings`;

    const response = await openai.chat.completions.create({
      model: aiModel,
      messages: [
        { role: "system", content: "You are an expert ATS resume scanner. Always return valid JSON." },
        { role: "user", content: prompt },
      ],
      temperature: 0.2,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("Empty response from AI");
    }

    const parsed = JSON.parse(content);

    // Sanitize output structure
    const score = typeof parsed.score === "number" ? parsed.score : 50;
    const matchedKeywords = Array.isArray(parsed.matchedKeywords) ? parsed.matchedKeywords : [];
    const missingKeywords = Array.isArray(parsed.missingKeywords) ? parsed.missingKeywords : [];
    const suggestions = Array.isArray(parsed.suggestions) ? parsed.suggestions : [];

    return NextResponse.json({
      score,
      matchedKeywords,
      missingKeywords,
      suggestions,
    });
  } catch (err) {
    console.error("ATS analyze error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to analyze ATS score" },
      { status: 500 }
    );
  }
}
