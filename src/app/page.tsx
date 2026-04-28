"use client";

import {
  ArrowRight,
  Loader2,
  Orbit,
  Settings2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { AnalysisResult } from "@/components/AnalysisResult";
import {
  ProviderSettings,
  loadStoredConfig,
  type ProviderConfig,
} from "@/components/ProviderSettings";
import { UploadZone } from "@/components/UploadZone";
import { getPreset } from "@/lib/providers";
import type { Analysis } from "@/lib/schema";

export default function Home() {
  const [provider, setProvider] = useState<ProviderConfig | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [fileName, setFileName] = useState<string | undefined>();
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);

  useEffect(() => {
    const stored = loadStoredConfig();
    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProvider(stored);
    } else {
      setSettingsOpen(true);
    }
  }, []);

  const canSubmit =
    !!provider && resumeText.trim().length >= 50 && !loading;

  const submit = async () => {
    if (!provider) {
      setSettingsOpen(true);
      return;
    }
    setError(null);
    setLoading(true);
    setAnalysis(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, jobDescription, provider }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? `Request failed (${res.status})`);
        return;
      }
      setAnalysis(data.analysis);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  };

  const presetLabel = provider
    ? (getPreset(provider.id)?.label ?? "Custom")
    : "Not configured";

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 sm:px-6 sm:py-12">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-accent/15 p-2 ring-1 ring-accent/30">
            <Orbit className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">
              ResumeOrbit
            </h1>
            <p className="text-xs text-muted">AI Resume Reviewer · BYOK</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/zaikofufu/ai-resume-reviewer"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-xs text-zinc-300 hover:border-zinc-500"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12.06c0 5.1 3.29 9.42 7.86 10.95.57.1.78-.25.78-.55 0-.28-.01-1.18-.02-2.14-3.2.7-3.87-1.36-3.87-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.39.97.1-.75.4-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18.92-.26 1.91-.39 2.89-.39.98 0 1.97.13 2.89.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.14 0 .3.21.66.79.55 4.57-1.53 7.85-5.85 7.85-10.95C23.5 5.65 18.35.5 12 .5z" />
            </svg>
            GitHub
          </a>
          <button
            onClick={() => setSettingsOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-xs text-zinc-300 hover:border-zinc-500"
          >
            <Settings2 className="h-3.5 w-3.5" />
            {provider ? presetLabel : "Configure provider"}
          </button>
        </div>
      </header>

      <section className="mb-10">
        <h2 className="mb-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Get a brutally honest{" "}
          <span className="bg-gradient-to-r from-accent to-rose-400 bg-clip-text text-transparent">
            AI review
          </span>{" "}
          of your resume.
        </h2>
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          Upload your resume, paste a target job description, and get a
          section-by-section critique with ATS scoring, keyword coverage, and
          rewritten bullets. Multi-provider — works with{" "}
          <span className="text-foreground">Xiaomi MiMo</span>, OpenAI,
          OpenRouter, DeepSeek, Groq, or any OpenAI-compatible endpoint.
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
          <Pill icon={<ShieldCheck className="h-3 w-3" />}>
            BYOK · key never leaves your browser
          </Pill>
          <Pill icon={<Sparkles className="h-3 w-3" />}>
            JSON-mode · structured output
          </Pill>
        </div>
      </section>

      <section className="mb-8 grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <label className="block text-xs font-medium uppercase tracking-wider text-muted">
            1. Your resume
          </label>
          <UploadZone
            onText={(t, name) => {
              setResumeText(t);
              setFileName(name);
            }}
            disabled={loading}
          />
          <textarea
            value={resumeText}
            onChange={(e) => {
              setResumeText(e.target.value);
              if (fileName && e.target.value === "") setFileName(undefined);
            }}
            placeholder="…or paste resume text directly here"
            rows={8}
            className="w-full rounded-xl border border-border bg-background/60 px-3 py-2 font-mono text-xs leading-relaxed outline-none transition-colors focus:border-accent"
          />
          <div className="text-[11px] text-muted">
            {resumeText.trim().length.toLocaleString()} characters
            {resumeText.trim().length < 50 && " · need at least 50"}
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-medium uppercase tracking-wider text-muted">
            2. Target job description{" "}
            <span className="text-zinc-600">(optional, but recommended)</span>
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job posting here for keyword-aware feedback…"
            rows={14}
            className="w-full rounded-xl border border-border bg-background/60 px-3 py-2 font-mono text-xs leading-relaxed outline-none transition-colors focus:border-accent"
          />
          <div className="text-[11px] text-muted">
            {jobDescription.trim().length.toLocaleString()} characters
          </div>
        </div>
      </section>

      <section className="mb-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-muted">
          Provider:{" "}
          <span className="text-foreground">{presetLabel}</span>
          {provider && (
            <>
              {" · "}
              <span className="font-mono">{provider.model}</span>
            </>
          )}
        </div>
        <button
          onClick={submit}
          disabled={!canSubmit}
          className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing…
            </>
          ) : (
            <>
              Analyze resume
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </section>

      {error && (
        <div className="mb-6 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
          <div className="font-medium">Something went wrong</div>
          <div className="mt-1 text-xs text-rose-300/80">{error}</div>
        </div>
      )}

      {loading && !analysis && <LoadingSkeleton />}
      {analysis && <AnalysisResult data={analysis} />}

      <footer className="mt-auto pt-12 text-center text-xs text-muted">
        Built with{" "}
        <a
          href="https://windsurf.com"
          className="text-foreground hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          Windsurf
        </a>{" "}
        + Claude · Powered by{" "}
        <a
          href="https://mimo.xiaomi.com"
          className="text-foreground hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          Xiaomi MiMo
        </a>{" "}
        and any OpenAI-compatible model. Open source, MIT.
      </footer>

      <ProviderSettings
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSaved={(c) => {
          setProvider(c);
          setSettingsOpen(false);
        }}
        initial={provider}
      />
    </div>
  );
}

function Pill({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-2.5 py-1">
      {icon}
      {children}
    </span>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-32 rounded-xl border border-border bg-card/40 shimmer" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-40 rounded-xl border border-border bg-card/40 shimmer" />
        <div className="h-40 rounded-xl border border-border bg-card/40 shimmer" />
      </div>
      <div className="h-48 rounded-xl border border-border bg-card/40 shimmer" />
    </div>
  );
}
