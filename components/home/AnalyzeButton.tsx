"use client";

import { Loader2 } from "lucide-react";

import { toast } from "sonner";

import { useResumeStore } from "@/store/useResumeStore";

export default function AnalyzeButton() {
  const {
    extractedResumeText,
    jobDescription,
    setAnalysisResult,
    loading,
    setLoading,
  } = useResumeStore();

  const handleAnalyzeResume = async () => {
    // VALIDATION
    if (
      !extractedResumeText ||
      !jobDescription
    ) {
      toast.error(
        "Please upload resume and add job description"
      );

      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "/api/analyze-resume",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            resumeText:
              extractedResumeText,

            jobDescription,
          }),
        }
      );

      const data = await response.json();

      // HANDLE API ERROR
      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Failed to analyze resume"
        );
      }

      // SAVE RESULT
      setAnalysisResult(data);

      toast.success(
        "Resume analyzed successfully"
      );
    } catch (error) {
      console.error(
        "Analysis Error:",
        error
      );

      toast.error(
        "Failed to analyze resume"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleAnalyzeResume}
      disabled={loading}
      className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 text-sm font-semibold text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />

          Analyzing Resume...
        </>
      ) : (
        "Analyze Resume"
      )}
    </button>
  );
}