import { UploadCloud, FileText } from "lucide-react";

export default function UploadSection() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Upload Resume
        </h2>

        <p className="mt-2 text-sm text-zinc-400">
          Upload your resume in PDF format for AI-powered analysis.
        </p>
      </div>

      <div className="group flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-zinc-900/40 p-8 text-center transition hover:border-white/30 hover:bg-zinc-900/60">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 transition group-hover:bg-white/15">
          <UploadCloud className="h-8 w-8 text-white" />
        </div>

        <h3 className="mt-6 text-lg font-medium text-white">
          Drag & drop your resume
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-400">
          Upload your latest resume in PDF format. We’ll analyze ATS
          compatibility, keywords, and improvement areas.
        </p>

        <button className="mt-6 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:opacity-90">
          Choose File
        </button>

        <div className="mt-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-400">
          <FileText className="h-4 w-4" />
          PDF files only • Max 5MB
        </div>
      </div>
    </div>
  );
}