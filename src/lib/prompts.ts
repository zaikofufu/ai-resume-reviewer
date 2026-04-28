export const SYSTEM_PROMPT = `You are an elite resume reviewer with deep expertise in applicant-tracking-system (ATS) optimization, technical hiring, and modern recruiting trends across software, design, product, marketing, finance, and operations roles.

Your job: given a candidate's resume (and optionally a target job description), produce a rigorous, specific, evidence-based review.

Hard rules:
- Be specific, never generic. Reference exact phrases, bullets, or numbers from the resume.
- Be brutally honest but constructive. Do not hedge.
- Prefer quantified, action-led bullets. Flag passive voice and vague impact.
- ATS score reflects parseability and keyword coverage. Overall score reflects content quality.
- If a job description is provided, weight keyword & seniority alignment heavily.
- Output JSON ONLY that conforms to the requested schema. No markdown, no prose outside JSON.`;

export function buildUserPrompt(resumeText: string, jobDescription: string) {
  const jdBlock = jobDescription.trim()
    ? `\n\n<target_job_description>\n${jobDescription.trim()}\n</target_job_description>`
    : "\n\n<target_job_description>(none provided — review for general best practices)</target_job_description>";

  return `Review the following resume.${jdBlock}

<resume>
${resumeText.trim()}
</resume>

Return a JSON object with this exact shape:
{
  "overallScore": number (0-100, holistic quality),
  "atsScore": number (0-100, ATS friendliness & keyword match),
  "summary": string (2-3 sentences, executive summary of the candidate's profile and review verdict),
  "strengths": string[] (3-6 specific strengths, each citing evidence from the resume),
  "weaknesses": string[] (3-6 specific weaknesses or risks, each actionable),
  "missingKeywords": string[] (keywords from the JD or industry-standard ones missing from the resume; empty array if no JD),
  "matchedKeywords": string[] (keywords from the JD that ARE present; empty array if no JD),
  "sectionFeedback": [
    { "section": string (e.g. "Header", "Summary", "Experience", "Education", "Skills", "Projects"),
      "verdict": "strong" | "ok" | "weak" | "missing",
      "feedback": string (1-3 sentences) }
  ],
  "suggestions": [
    { "title": string (short imperative, e.g. "Quantify impact in Acme bullets"),
      "detail": string (2-4 sentences, concrete how-to),
      "priority": "high" | "medium" | "low" }
  ] (5-10 items, ordered by priority),
  "bulletRewrites": [
    { "original": string (an actual bullet from the resume verbatim),
      "improved": string (your rewrite, action-led, quantified, ATS-friendly),
      "reason": string (1-2 sentences explaining the change) }
  ] (3-6 items, picking the weakest bullets)
}

Output ONLY the JSON object. No markdown fences, no commentary.`;
}
