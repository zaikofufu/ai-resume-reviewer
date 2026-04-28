# ResumeOrbit — AI Resume Reviewer

> Get a brutally honest, ATS-aware AI review of your resume in seconds. Privacy-first, BYOK, multi-provider.

ResumeOrbit is an open-source web app that reviews your resume against modern ATS standards and (optionally) a target job description. It produces a section-by-section critique, ATS score, keyword coverage map, prioritized action items, and concrete bullet rewrites.

It works with **any OpenAI-compatible LLM endpoint** out of the box, including:

- 🟧 **Xiaomi MiMo** — first-class support, default provider
- OpenAI (GPT-4o, GPT-4.1)
- OpenRouter (Claude 3.5/3.7 Sonnet, Llama 3.3, Gemini 2.0, free tiers, etc.)
- DeepSeek (V3, R1)
- Groq (Llama 3.3 70B, DeepSeek-R1 distill)
- Any custom OpenAI-compatible base URL

## Why

Most resume reviewers either ship a hardcoded model with no flexibility, or are paywalled black boxes. ResumeOrbit is:

- **BYOK** — your API key is stored only in your browser's `localStorage` and forwarded directly to the provider when you run an analysis. It never persists on a server.
- **Provider-agnostic** — pick the best model for your budget. Native Xiaomi MiMo support makes this the recommended pairing for cost-conscious heavy users.
- **Structured output** — uses JSON mode + Zod validation so results are always clean.
- **Honest** — system prompt explicitly instructs the model to be specific, evidence-based, and brutally honest.

## Features

- 📄 Upload a PDF resume (parsed server-side, never stored) or paste plain text
- 🎯 Paste a job description for keyword-aware feedback
- 📊 Dual scoring: holistic Overall score + ATS-friendliness score
- 🔍 Matched / missing keyword visualization
- 🧩 Section-by-section verdict (Header, Summary, Experience, Education, Skills, Projects)
- ✅ Prioritized action items (high / medium / low)
- ✏️ Bullet rewrites with reasoning
- 🌑 Dark, focused UI

## Architecture

```
src/
├── app/
│   ├── page.tsx                 # Main UI (client component)
│   ├── layout.tsx               # Root layout + metadata
│   ├── globals.css              # Tailwind v4 + theme tokens
│   └── api/
│       ├── analyze/route.ts     # POST → calls LLM, returns validated JSON
│       └── parse-pdf/route.ts   # POST multipart → extracts PDF text
├── components/
│   ├── UploadZone.tsx           # Drag-drop file upload
│   ├── ProviderSettings.tsx     # Provider preset picker + BYOK key entry
│   ├── ScoreGauge.tsx           # Animated SVG ring for scores
│   └── AnalysisResult.tsx       # Renders the structured analysis
└── lib/
    ├── providers.ts             # Provider preset catalog (incl. MiMo)
    ├── prompts.ts               # System + user prompt templates
    ├── schema.ts                # Zod schema for analysis JSON
    └── utils.ts                 # cn() + score color helpers
```

The analyze API uses the `openai` SDK with a configurable `baseURL`, so any OpenAI-compatible endpoint works without provider-specific code.

## Getting started

### 1. Install

```bash
git clone https://github.com/zaikofufu/ai-resume-reviewer.git
cd ai-resume-reviewer
npm install
```

### 2. Run

```bash
npm run dev
```

Open <http://localhost:3000>.

The first time you load the app, the Provider Settings modal opens. Pick a provider preset (Xiaomi MiMo is recommended), paste your API key, and save. The key is stored only in your browser's `localStorage`.

### 3. Use

1. Drop your resume PDF (or paste text)
2. (Optional) paste the job description you're targeting
3. Click **Analyze resume**

Results appear in seconds.

## Get an API key

| Provider     | Sign up                                              |
| ------------ | ---------------------------------------------------- |
| Xiaomi MiMo  | <https://platform.xiaomimimo.com/>                   |
| OpenAI       | <https://platform.openai.com/api-keys>               |
| OpenRouter   | <https://openrouter.ai/keys>                         |
| DeepSeek     | <https://platform.deepseek.com/api_keys>             |
| Groq         | <https://console.groq.com/keys>                      |

> 💡 If you're a builder applying to the **[Xiaomi MiMo Orbit 100T Token Grant](https://100t.xiaomimimo.com/)**, ResumeOrbit is a great target project to use those tokens on — high-frequency JSON-mode calls with structured output is exactly what MiMo is optimized for.

## Tech stack

- **[Next.js 16](https://nextjs.org/)** (App Router, Route Handlers, Node runtime)
- **TypeScript** strict
- **[Tailwind CSS v4](https://tailwindcss.com/)**
- **[OpenAI SDK](https://github.com/openai/openai-node)** (used for any compatible endpoint)
- **[Zod](https://zod.dev/)** for runtime schema validation
- **[pdf-parse](https://www.npmjs.com/package/pdf-parse)** for server-side PDF text extraction
- **[lucide-react](https://lucide.dev/)** for icons

## Privacy

- Your API key never leaves your browser, except in the request body of `/api/analyze` calls (which are forwarded directly to the provider).
- Uploaded PDFs are parsed in-memory and discarded immediately. Nothing is logged or persisted.
- The server has zero state. Deploy it on Vercel free tier with confidence.

## Roadmap

- [ ] Streaming analysis (SSE)
- [ ] Cover-letter generator from resume + JD
- [ ] LinkedIn profile import
- [ ] Multi-language support (ID, ZH, ES)
- [ ] Side-by-side rewrite diff view
- [ ] PDF export of the review report

## Built with

This project was scaffolded and developed with **[Windsurf](https://windsurf.com/)** + Claude. Once your Xiaomi MiMo grant is approved, point Windsurf to MiMo by setting it as a custom OpenAI-compatible endpoint in its model settings.

## License

MIT
