import {
  BadgeCheck,
  CircleAlert,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import SectionCard from "@/components/shared/SectionCard";

import {
  strengths,
  weaknesses,
  keywords,
} from "@/constants";

export default function ResultsSection() {
  return (
    <section className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-white">
          AI Analysis Results
        </h2>

        <p className="mt-2 text-zinc-400">
          Detailed ATS analysis and AI-powered resume feedback.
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

            <h3 className="text-5xl font-bold text-white">82%</h3>

            <p className="mt-3 max-w-xl text-zinc-400">
              Your resume matches most requirements for this role. A few
              improvements can significantly increase interview chances.
            </p>
          </div>

          <div className="flex h-32 w-32 items-center justify-center rounded-full border-8 border-green-500/20 bg-green-500/10 text-3xl font-bold text-green-400">
            82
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
            {strengths.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/5 bg-white/5 p-4 text-sm text-zinc-300"
              >
                {item}
              </div>
            ))}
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
            {weaknesses.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-white/5 bg-white/5 p-4 text-sm text-zinc-300"
              >
                {item}
              </div>
            ))}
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
          {keywords.map((keyword, index) => (
            <div
              key={index}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300"
            >
              {keyword}
            </div>
          ))}
        </div>
      </SectionCard>
    </section>
  );
}