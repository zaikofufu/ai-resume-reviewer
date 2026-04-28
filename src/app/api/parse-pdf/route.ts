import { NextRequest, NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";

export const runtime = "nodejs";
export const maxDuration = 30;

const MAX_BYTES = 8 * 1024 * 1024; // 8 MB

export async function POST(req: NextRequest) {
  const contentType = req.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json(
      { error: "Expected multipart/form-data" },
      { status: 400 },
    );
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json(
      { error: "Could not parse form data" },
      { status: 400 },
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Missing 'file' field" },
      { status: 400 },
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: `File too large (max ${MAX_BYTES / 1024 / 1024} MB)` },
      { status: 413 },
    );
  }

  const ext = file.name.toLowerCase().split(".").pop();
  if (!ext || !["pdf", "txt", "md"].includes(ext)) {
    return NextResponse.json(
      { error: "Unsupported file type. Use PDF, TXT, or MD." },
      { status: 415 },
    );
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  try {
    if (ext === "pdf") {
      const parser = new PDFParse({ data: new Uint8Array(buffer) });
      try {
        const result = await parser.getText();
        const text = (result.text || "").trim();
        if (!text) {
          return NextResponse.json(
            {
              error:
                "Could not extract text from PDF. It may be image-based; try pasting text directly.",
            },
            { status: 422 },
          );
        }
        return NextResponse.json({
          text,
          pages: result.pages?.length,
        });
      } finally {
        await parser.destroy().catch(() => {});
      }
    } else {
      const text = buffer.toString("utf-8").trim();
      return NextResponse.json({ text });
    }
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to parse file";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
