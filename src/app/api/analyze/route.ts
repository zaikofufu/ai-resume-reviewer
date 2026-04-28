import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { AnalysisSchema, AnalyzeRequestSchema } from "@/lib/schema";
import { SYSTEM_PROMPT, buildUserPrompt } from "@/lib/prompts";

export const runtime = "nodejs";
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = AnalyzeRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  const { resumeText, jobDescription, provider } = parsed.data;

  const client = new OpenAI({
    apiKey: provider.apiKey,
    baseURL: provider.baseUrl,
  });

  try {
    const completion = await client.chat.completions.create({
      model: provider.model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(resumeText, jobDescription) },
      ],
      response_format: { type: "json_object" },
      temperature: 0.4,
    });

    const raw = completion.choices[0]?.message?.content ?? "";
    if (!raw) {
      return NextResponse.json(
        { error: "Empty response from model" },
        { status: 502 },
      );
    }

    let json: unknown;
    try {
      json = JSON.parse(raw);
    } catch {
      const match = raw.match(/\{[\s\S]*\}/);
      if (!match) {
        return NextResponse.json(
          { error: "Model did not return valid JSON", raw },
          { status: 502 },
        );
      }
      json = JSON.parse(match[0]);
    }

    const result = AnalysisSchema.safeParse(json);
    if (!result.success) {
      return NextResponse.json(
        {
          error: "Model output did not match schema",
          issues: result.error.issues,
          raw: json,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ analysis: result.data });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unknown error calling model";
    const status =
      err instanceof OpenAI.APIError && err.status ? err.status : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
