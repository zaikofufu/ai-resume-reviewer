import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ResumeOrbit — AI Resume Reviewer",
  description:
    "Get a brutally honest, ATS-aware AI review of your resume in seconds. Multi-provider (Xiaomi MiMo, OpenAI, OpenRouter, DeepSeek, Groq). BYOK, privacy-first.",
  metadataBase: new URL("https://resume-orbit.vercel.app"),
  openGraph: {
    title: "ResumeOrbit — AI Resume Reviewer",
    description:
      "Brutally honest, ATS-aware AI resume review. Multi-provider, BYOK, privacy-first.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
