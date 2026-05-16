"use client";

import {
  useEffect,
  useRef,
} from "react";

import {
  BadgeCheck,
  CircleAlert,
  Sparkles,
  TrendingUp,
  WandSparkles,
} from "lucide-react";

import SectionCard from "@/components/shared/SectionCard";

import { useResumeStore } from "@/store/useResumeStore";

export default function ResultsSection() {
  const { analysisResult } =
    useResumeStore();

  const resultsRef =
    useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (
      analysisResult &&
      resultsRef.current
    ) {
      resultsRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [analysisResult]);

  if (
    !analysisResult ||
    !analysisResult.strengths ||
    !analysisResult.weaknesses ||
    !analysisResult.keywords
    || !analysisResult.suggestions
  ) {
    return null;
  }

  return (
    <section
      ref={resultsRef}
      className="space-y-6"
      id="results-section"
    >
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">
          AI Analysis Results
        </h2>

        <p className="mt-2 text-zinc-400">
          Detailed ATS analysis and AI-powered
          resume feedback.
        </p>
      </div>

      {/* ATS Score Card */}
      <SectionCard className="p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-400">
              <TrendingUp className="h-4 w-4" />

              ATS Compatibility Score
            </div>

            <h3 className="text-5xl font-bold text-white">
              {analysisResult.atsScore}%
            </h3>

            <p className="mt-3 max-w-xl text-zinc-400">
              {analysisResult.summary}
            </p>
          </div>

          <div className="flex h-32 w-32 items-center justify-center rounded-full border-8 border-green-500/20 bg-green-500/10 text-3xl font-bold text-green-400">
            {analysisResult.atsScore}
          </div>
        </div>
      </SectionCard>

      {/* Grid Cards */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Strengths */}
        <SectionCard>
          <div className="mb-5 flex items-center gap-2">
            <BadgeCheck className="h-5 w-5 text-green-400" />

            <h3 className="text-xl font-semibold text-white">
              Strengths
            </h3>
          </div>

          <div className="space-y-4">
            {analysisResult.strengths.map(
              (item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/5 bg-white/5 p-4 text-sm leading-6 text-zinc-300"
                >
                  {item}
                </div>
              )
            )}
          </div>
        </SectionCard>

        {/* Weaknesses */}
        <SectionCard>
          <div className="mb-5 flex items-center gap-2">
            <CircleAlert className="h-5 w-5 text-yellow-400" />

            <h3 className="text-xl font-semibold text-white">
              Improvement Areas
            </h3>
          </div>

          <div className="space-y-4">
            {analysisResult.weaknesses.map(
              (item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-white/5 bg-white/5 p-4 text-sm leading-6 text-zinc-300"
                >
                  {item}
                </div>
              )
            )}
          </div>
        </SectionCard>
      </div>

      {/* Keywords */}
      <SectionCard>
        <div className="mb-5 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-400" />

          <h3 className="text-xl font-semibold text-white">
            Matched Keywords
          </h3>
        </div>

        <div className="flex flex-wrap gap-3">
          {analysisResult.keywords.map(
            (keyword, index) => (
              <div
                key={index}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300"
              >
                {keyword}
              </div>
            )
          )}
        </div>
      </SectionCard>

      {/* Suggestions */}
      <SectionCard>
        <div className="mb-5 flex items-center gap-2">
          <WandSparkles className="h-5 w-5 text-cyan-400" />

          <h3 className="text-xl font-semibold text-white">
            AI Suggestions
          </h3>
        </div>

        <div className="space-y-4">
          {analysisResult.suggestions.map(
            (item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-cyan-500/10 bg-cyan-500/5 p-4 text-sm leading-6 text-zinc-300"
              >
                {item}
              </div>
            )
          )}
        </div>
      </SectionCard>
    </section>
  );
}