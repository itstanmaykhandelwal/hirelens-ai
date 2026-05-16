"use client";

import { useResumeStore } from "@/store/useResumeStore";

export default function JobDescription() {
  const { jobDescription, setJobDescription } = useResumeStore();

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Job Description
        </h2>

        <p className="mt-2 text-sm text-zinc-400">
          Paste the job description to compare your resume against the role.
        </p>
      </div>

      <div className="flex flex-col">
        <textarea
          rows={12}
          value={jobDescription}
          onChange={(e) =>
            setJobDescription(e.target.value)
          }
          placeholder={`Paste the job description here...

Example:
We are looking for a Frontend Developer skilled in React.js, Next.js, TypeScript, API integrations, and performance optimization...`}
          className="min-h-[280px] resize-none rounded-2xl border border-white/10 bg-zinc-900/40 px-4 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-zinc-500 focus:border-white/20 focus:ring-2 focus:ring-white/10"
        />

        <div className="mt-4 flex items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            Add the complete job description for better ATS analysis.
          </p>

          <span>Recommended: 100+ words</span>
        </div>
      </div>
    </div>
  );
}