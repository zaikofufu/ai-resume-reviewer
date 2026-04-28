import { cn, scoreColor, scoreRing } from "@/lib/utils";

export function ScoreGauge({
  score,
  label,
  size = 120,
}: {
  score: number;
  label: string;
  size?: number;
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const radius = size / 2 - 10;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={8}
            className="stroke-border fill-none"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={8}
            strokeLinecap="round"
            className={cn("fill-none transition-all", scoreRing(clamped))}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn("text-3xl font-semibold", scoreColor(clamped))}>
            {clamped}
          </span>
        </div>
      </div>
      <span className="text-xs uppercase tracking-wider text-muted">
        {label}
      </span>
    </div>
  );
}
