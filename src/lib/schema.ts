import { z } from "zod";

export const AnalysisSchema = z.object({
  overallScore: z.number().min(0).max(100),
  atsScore: z.number().min(0).max(100),
  summary: z.string(),
  strengths: z.array(z.string()).min(1),
  weaknesses: z.array(z.string()).min(1),
  missingKeywords: z.array(z.string()),
  matchedKeywords: z.array(z.string()),
  sectionFeedback: z.array(
    z.object({
      section: z.string(),
      verdict: z.enum(["strong", "ok", "weak", "missing"]),
      feedback: z.string(),
    }),
  ),
  suggestions: z.array(
    z.object({
      title: z.string(),
      detail: z.string(),
      priority: z.enum(["high", "medium", "low"]),
    }),
  ),
  bulletRewrites: z.array(
    z.object({
      original: z.string(),
      improved: z.string(),
      reason: z.string(),
    }),
  ),
});

export type Analysis = z.infer<typeof AnalysisSchema>;

export const AnalyzeRequestSchema = z.object({
  resumeText: z.string().min(50, "Resume text seems too short"),
  jobDescription: z.string().optional().default(""),
  provider: z.object({
    id: z.string(),
    baseUrl: z.string().url(),
    model: z.string(),
    apiKey: z.string().min(1),
  }),
});

export type AnalyzeRequest = z.infer<typeof AnalyzeRequestSchema>;
