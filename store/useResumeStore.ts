import { create } from "zustand";

interface AnalysisResult {
    atsScore: number;
    summary: string;
    strengths: string[];
    weaknesses: string[];
    keywords: string[];
    suggestions: string[];
}

interface ResumeStore {
    file: File | null;
    jobDescription: string;

    extractedResumeText: string;

    analysisResult: AnalysisResult | null;

    loading: boolean;

    setFile: (file: File | null) => void;

    setJobDescription: (
        jobDescription: string
    ) => void;

    setExtractedResumeText: (
        text: string
    ) => void;

    setAnalysisResult: (
        result: AnalysisResult | null
    ) => void;

    setLoading: (loading: boolean) => void;
}

export const useResumeStore =
    create<ResumeStore>((set) => ({
        file: null,

        jobDescription: "",

        extractedResumeText: "",

        analysisResult: null,

        loading: false,

        setFile: (file) =>
            set({
                file,
            }),

        setJobDescription: (
            jobDescription
        ) =>
            set({
                jobDescription,
            }),

        setExtractedResumeText: (
            text
        ) =>
            set({
                extractedResumeText: text,
            }),

        setAnalysisResult: (
            result
        ) =>
            set({
                analysisResult: result,
            }),

        setLoading: (loading) =>
            set({
                loading,
            }),
    }));