export interface AnalysisResult {
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  keywords: string[];
  summary: string;
}

export interface ResumeStore {
  file: File | null;
  jobDescription: string;
  isAnalyzing: boolean;
  analysisResult: AnalysisResult | null;

  setFile: (file: File | null) => void;
  setJobDescription: (value: string) => void;
  setIsAnalyzing: (value: boolean) => void;
  setAnalysisResult: (result: AnalysisResult | null) => void;
}