"use client";

import { ExternalLink, KeyRound, Save, X } from "lucide-react";
import { useState } from "react";
import { PROVIDER_PRESETS, getPreset } from "@/lib/providers";
import { cn } from "@/lib/utils";

export type ProviderConfig = {
  id: string;
  baseUrl: string;
  model: string;
  apiKey: string;
};

const STORAGE_KEY = "resume-orbit:provider";

export function loadStoredConfig(): ProviderConfig | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed.id === "string" &&
      typeof parsed.baseUrl === "string" &&
      typeof parsed.model === "string" &&
      typeof parsed.apiKey === "string"
    ) {
      return parsed;
    }
  } catch {}
  return null;
}

export function ProviderSettings({
  open,
  onClose,
  onSaved,
  initial,
}: {
  open: boolean;
  onClose: () => void;
  onSaved: (config: ProviderConfig) => void;
  initial: ProviderConfig | null;
}) {
  if (!open) return null;
  return (
    <ProviderSettingsForm
      key={`${initial?.id ?? "new"}-${initial?.apiKey ?? ""}`}
      onClose={onClose}
      onSaved={onSaved}
      initial={initial}
    />
  );
}

function ProviderSettingsForm({
  onClose,
  onSaved,
  initial,
}: {
  onClose: () => void;
  onSaved: (config: ProviderConfig) => void;
  initial: ProviderConfig | null;
}) {
  const initialId = initial?.id ?? "mimo";
  const initialPreset = getPreset(initialId);
  const [providerId, setProviderId] = useState<string>(initialId);
  const [baseUrl, setBaseUrl] = useState<string>(
    initial?.baseUrl ?? initialPreset?.baseUrl ?? "",
  );
  const [model, setModel] = useState<string>(
    initial?.model ?? initialPreset?.defaultModel ?? "",
  );
  const [apiKey, setApiKey] = useState<string>(initial?.apiKey ?? "");
  const [showKey, setShowKey] = useState(false);

  const onChangeProvider = (nextId: string) => {
    setProviderId(nextId);
    const next = getPreset(nextId);
    if (next && next.id !== "custom") {
      setBaseUrl(next.baseUrl);
      if (!next.models.includes(model)) setModel(next.defaultModel);
    } else if (next && next.id === "custom") {
      setBaseUrl("");
      setModel("");
    }
  };

  const preset = getPreset(providerId);
  const isCustom = providerId === "custom";
  const valid = baseUrl.trim() && model.trim() && apiKey.trim();

  const save = () => {
    if (!valid) return;
    const config: ProviderConfig = {
      id: providerId,
      baseUrl: baseUrl.trim(),
      model: model.trim(),
      apiKey: apiKey.trim(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    onSaved(config);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <KeyRound className="h-5 w-5 text-accent" />
            Provider settings
          </h2>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-muted hover:bg-border hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-5 text-xs text-muted">
          Bring your own key — your API key is stored only in this browser&apos;s
          localStorage and is forwarded directly to the provider when you run an
          analysis. It is never persisted on our server.
        </p>

        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted">
          Provider
        </label>
        <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PROVIDER_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onChangeProvider(p.id)}
              className={cn(
                "relative rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                providerId === p.id
                  ? "border-accent bg-accent/10 text-foreground"
                  : "border-border bg-background/50 text-zinc-300 hover:border-zinc-500",
              )}
            >
              <div className="font-medium">{p.label}</div>
              {p.badge && (
                <span className="absolute -right-1 -top-1 rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-black">
                  {p.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {preset && preset.description && (
          <p className="mb-4 text-xs text-muted">{preset.description}</p>
        )}

        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted">
          Base URL
        </label>
        <input
          type="url"
          value={baseUrl}
          onChange={(e) => setBaseUrl(e.target.value)}
          placeholder="https://api.example.com/v1"
          readOnly={!isCustom}
          className={cn(
            "mb-4 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-accent",
            !isCustom && "opacity-70",
          )}
        />

        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted">
          Model
        </label>
        {preset && preset.models.length > 0 && !isCustom ? (
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="mb-4 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-accent"
          >
            {preset.models.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        ) : (
          <input
            type="text"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="model-name"
            className="mb-4 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
          />
        )}

        <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted">
          API key
        </label>
        <div className="mb-2 flex gap-2">
          <input
            type={showKey ? "text" : "password"}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-..."
            className="w-full rounded-lg border border-border bg-background px-3 py-2 font-mono text-sm outline-none focus:border-accent"
          />
          <button
            type="button"
            onClick={() => setShowKey((s) => !s)}
            className="shrink-0 rounded-lg border border-border bg-background px-3 text-xs text-muted hover:border-zinc-500 hover:text-foreground"
          >
            {showKey ? "Hide" : "Show"}
          </button>
        </div>
        {preset && preset.signupUrl && (
          <a
            href={preset.signupUrl}
            target="_blank"
            rel="noreferrer"
            className="mb-5 inline-flex items-center gap-1 text-xs text-accent hover:underline"
          >
            Get an API key from {preset.label}
            <ExternalLink className="h-3 w-3" />
          </a>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <button
            onClick={onClose}
            className="rounded-lg border border-border bg-background px-4 py-2 text-sm hover:border-zinc-500"
          >
            Cancel
          </button>
          <button
            onClick={save}
            disabled={!valid}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
