export type ProviderPreset = {
  id: string;
  label: string;
  baseUrl: string;
  defaultModel: string;
  models: string[];
  signupUrl: string;
  description: string;
  badge?: string;
};

export const PROVIDER_PRESETS: ProviderPreset[] = [
  {
    id: "mimo",
    label: "Xiaomi MiMo",
    baseUrl: "https://api.xiaomimimo.com/v1",
    defaultModel: "mimo-v2.5",
    models: ["mimo-v2.5", "mimo-v2.5-vl", "mimo-v2.5-reasoner"],
    signupUrl: "https://platform.xiaomimimo.com/",
    description: "Xiaomi's flagship reasoning, multimodal & TTS series.",
    badge: "Recommended",
  },
  {
    id: "openai",
    label: "OpenAI",
    baseUrl: "https://api.openai.com/v1",
    defaultModel: "gpt-4o-mini",
    models: ["gpt-4o-mini", "gpt-4o", "gpt-4.1-mini", "gpt-4.1"],
    signupUrl: "https://platform.openai.com/api-keys",
    description: "GPT-4o and GPT-4.1 family.",
  },
  {
    id: "openrouter",
    label: "OpenRouter",
    baseUrl: "https://openrouter.ai/api/v1",
    defaultModel: "anthropic/claude-3.5-sonnet",
    models: [
      "anthropic/claude-3.5-sonnet",
      "anthropic/claude-3.7-sonnet",
      "openai/gpt-4o-mini",
      "google/gemini-2.0-flash-exp:free",
      "meta-llama/llama-3.3-70b-instruct:free",
    ],
    signupUrl: "https://openrouter.ai/keys",
    description: "Unified gateway to 100+ LLMs (incl. free tiers).",
  },
  {
    id: "deepseek",
    label: "DeepSeek",
    baseUrl: "https://api.deepseek.com/v1",
    defaultModel: "deepseek-chat",
    models: ["deepseek-chat", "deepseek-reasoner"],
    signupUrl: "https://platform.deepseek.com/api_keys",
    description: "Cost-efficient DeepSeek V3 & R1 reasoning.",
  },
  {
    id: "groq",
    label: "Groq",
    baseUrl: "https://api.groq.com/openai/v1",
    defaultModel: "llama-3.3-70b-versatile",
    models: [
      "llama-3.3-70b-versatile",
      "llama-3.1-8b-instant",
      "deepseek-r1-distill-llama-70b",
    ],
    signupUrl: "https://console.groq.com/keys",
    description: "Ultra-low-latency inference on Llama, DeepSeek-R1 distills.",
  },
  {
    id: "custom",
    label: "Custom (OpenAI-compatible)",
    baseUrl: "",
    defaultModel: "",
    models: [],
    signupUrl: "",
    description: "Any OpenAI-compatible endpoint. Bring your own base URL.",
  },
];

export function getPreset(id: string): ProviderPreset | undefined {
  return PROVIDER_PRESETS.find((p) => p.id === id);
}
