"use client";

import {
  BadgeCheck,
  Sparkles,
} from "lucide-react";

export default function HeroSection() {
  const scrollToUpload = () => {
    const section =
      document.getElementById(
        "upload-section"
      );

    section?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const scrollToResults = () => {
    const section =
      document.getElementById(
        "results-section"
      );

    section?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl sm:p-12">
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="mb-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
          <Sparkles className="h-4 w-4" />

          AI-Powered Resume
          Optimization
        </div>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Optimize Your Resume With
          Intelligent AI Analysis
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
          Analyze your resume against
          job descriptions, improve ATS
          compatibility, discover
          missing keywords, and prepare
          for interviews with
          AI-driven insights.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={scrollToUpload}
            className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
          >
            Analyze Resume
          </button>

          <button
            onClick={scrollToResults}
            className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            View Demo
          </button>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-400">
          <div className="flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-green-400" />

            ATS Score Analysis
          </div>

          <div className="flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-green-400" />

            AI Resume Suggestions
          </div>

          <div className="flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-green-400" />

            Interview Preparation
          </div>
        </div>
      </div>
    </section>
  );
}