import {
  AlertTriangle,
  CheckCircle2,
  ListChecks,
  Sparkles,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Analysis } from "@/lib/schema";
import { ScoreGauge } from "./ScoreGauge";

const verdictStyles: Record<string, string> = {
  strong: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  ok: "bg-sky-500/10 text-sky-400 border-sky-500/30",
  weak: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  missing: "bg-rose-500/10 text-rose-400 border-rose-500/30",
};

const priorityStyles: Record<string, string> = {
  high: "bg-rose-500/10 text-rose-400 border-rose-500/30",
  medium: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  low: "bg-sky-500/10 text-sky-400 border-sky-500/30",
};

export function AnalysisResult({ data }: { data: Analysis }) {
  return (
    <div className="space-y-6 fade-up">
      <Card>
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <div className="flex gap-4">
            <ScoreGauge score={data.overallScore} label="Overall" />
            <ScoreGauge score={data.atsScore} label="ATS" />
          </div>
          <div className="flex-1">
            <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold">
              <Sparkles className="h-5 w-5 text-accent" />
              Executive summary
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300">
              {data.summary}
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            Strengths
          </h3>
          <ul className="space-y-2 text-sm">
            {data.strengths.map((s, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
            <XCircle className="h-4 w-4 text-rose-400" />
            Weaknesses
          </h3>
          <ul className="space-y-2 text-sm">
            {data.weaknesses.map((w, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {(data.matchedKeywords.length > 0 ||
        data.missingKeywords.length > 0) && (
        <Card>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
            Keyword coverage
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <div className="mb-2 text-xs text-emerald-400">
                Matched ({data.matchedKeywords.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {data.matchedKeywords.length === 0 && (
                  <span className="text-xs text-muted">—</span>
                )}
                {data.matchedKeywords.map((k, i) => (
                  <Tag key={i} variant="success">
                    {k}
                  </Tag>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-xs text-rose-400">
                Missing ({data.missingKeywords.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {data.missingKeywords.length === 0 && (
                  <span className="text-xs text-muted">—</span>
                )}
                {data.missingKeywords.map((k, i) => (
                  <Tag key={i} variant="danger">
                    {k}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}

      <Card>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
          <ListChecks className="h-4 w-4" />
          Section-by-section
        </h3>
        <div className="grid gap-3 md:grid-cols-2">
          {data.sectionFeedback.map((s, i) => (
            <div
              key={i}
              className="rounded-lg border border-border bg-background/50 p-3"
            >
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-sm font-medium">{s.section}</span>
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider",
                    verdictStyles[s.verdict] ?? verdictStyles.ok,
                  )}
                >
                  {s.verdict}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-400">
                {s.feedback}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted">
          <AlertTriangle className="h-4 w-4 text-accent" />
          Action items
        </h3>
        <ol className="space-y-3">
          {data.suggestions.map((s, i) => (
            <li
              key={i}
              className="rounded-lg border border-border bg-background/50 p-3"
            >
              <div className="mb-1 flex items-center gap-2">
                <span className="text-xs text-muted">#{i + 1}</span>
                <span className="text-sm font-medium">{s.title}</span>
                <span
                  className={cn(
                    "ml-auto rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-wider",
                    priorityStyles[s.priority] ?? priorityStyles.medium,
                  )}
                >
                  {s.priority}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-400">
                {s.detail}
              </p>
            </li>
          ))}
        </ol>
      </Card>

      {data.bulletRewrites.length > 0 && (
        <Card>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted">
            Bullet rewrites
          </h3>
          <div className="space-y-3">
            {data.bulletRewrites.map((b, i) => (
              <div
                key={i}
                className="rounded-lg border border-border bg-background/50 p-3"
              >
                <div className="mb-2 text-xs text-rose-400/80 line-through">
                  {b.original}
                </div>
                <div className="mb-2 text-sm text-emerald-300">
                  {b.improved}
                </div>
                <div className="text-xs text-muted">{b.reason}</div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card/60 p-5 shadow-sm backdrop-blur">
      {children}
    </div>
  );
}

function Tag({
  children,
  variant,
}: {
  children: React.ReactNode;
  variant: "success" | "danger";
}) {
  return (
    <span
      className={cn(
        "rounded-md border px-2 py-0.5 text-xs",
        variant === "success"
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
          : "border-rose-500/30 bg-rose-500/10 text-rose-300",
      )}
    >
      {children}
    </span>
  );
}
