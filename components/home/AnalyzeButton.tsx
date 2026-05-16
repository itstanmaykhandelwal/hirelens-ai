import { Sparkles } from "lucide-react";

export default function AnalyzeButton() {
  return (
    <div className="flex justify-center">
      <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white px-8 py-4 text-sm font-semibold text-black transition-all duration-300 hover:scale-[1.02] hover:opacity-90">
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-black/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <span className="relative flex items-center gap-2">
          <Sparkles className="h-4 w-4" />
          Analyze Resume
        </span>
      </button>
    </div>
  );
}