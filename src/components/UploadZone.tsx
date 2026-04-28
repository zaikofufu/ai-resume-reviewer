"use client";

import { FileText, Upload, X } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function UploadZone({
  onText,
  disabled,
}: {
  onText: (text: string, fileName?: string) => void;
  disabled?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [parsing, setParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handle = async (file: File) => {
    setError(null);
    setFileName(file.name);
    setParsing(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/parse-pdf", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to parse file");
        setFileName(null);
        return;
      }
      onText(data.text, file.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
      setFileName(null);
    } finally {
      setParsing(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (disabled) return;
    const file = e.dataTransfer.files?.[0];
    if (file) void handle(file);
  };

  return (
    <div className="space-y-2">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        className={cn(
          "group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-background/40 p-8 text-center transition-colors",
          dragOver && "border-accent bg-accent/5",
          disabled && "cursor-not-allowed opacity-60",
          fileName && "border-emerald-500/40 bg-emerald-500/5",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.txt,.md"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handle(f);
            e.target.value = "";
          }}
        />
        {parsing ? (
          <>
            <div className="mb-3 h-10 w-10 animate-pulse rounded-full bg-border" />
            <div className="text-sm text-muted">Extracting text from PDF…</div>
          </>
        ) : fileName ? (
          <>
            <FileText className="mb-3 h-8 w-8 text-emerald-400" />
            <div className="mb-1 text-sm font-medium text-emerald-300">
              {fileName}
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFileName(null);
                onText("", undefined);
              }}
              className="inline-flex items-center gap-1 text-xs text-muted hover:text-foreground"
            >
              <X className="h-3 w-3" />
              Remove
            </button>
          </>
        ) : (
          <>
            <Upload className="mb-3 h-8 w-8 text-muted group-hover:text-accent" />
            <div className="mb-1 text-sm font-medium">
              Drop a PDF resume here, or click to browse
            </div>
            <div className="text-xs text-muted">
              PDF, TXT, or MD · max 8 MB · parsed locally on the server, never
              stored
            </div>
          </>
        )}
      </div>
      {error && (
        <p className="text-xs text-rose-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
