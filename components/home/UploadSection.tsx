"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { FileText, UploadCloud } from "lucide-react";

import { useResumeStore } from "@/store/useResumeStore";

export default function UploadSection() {
    const {
        file,
        setFile,
        setExtractedResumeText,
    } = useResumeStore();

    const [error, setError] = useState<string | null>(null);
    const [parsing, setParsing] = useState(false);

    const onDrop = useCallback(
        async (acceptedFiles: File[]) => {
            const uploadedFile = acceptedFiles[0];

            if (!uploadedFile) return;

            try {
                setError(null);
                setParsing(true);
                setFile(uploadedFile);
                setExtractedResumeText("");

                const formData = new FormData();

                formData.append("file", uploadedFile);

                const response = await fetch(
                    "/api/parse-resume",
                    {
                        method: "POST",
                        body: formData,
                    }
                );

                const data = await response.json().catch(() => null);

                if (!response.ok || !data?.text) {
                    throw new Error(
                        data?.error || "Failed to parse resume"
                    );
                }

                setExtractedResumeText(data.text);

            } catch (error) {
                console.error(
                    "Error extracting PDF text:",
                    error
                );
                setFile(null);
                setError(
                    error instanceof Error
                        ? error.message
                        : "Failed to parse resume"
                );
            } finally {
                setParsing(false);
            }
        },
        [setFile, setExtractedResumeText]
    );

    const {
        getRootProps,
        getInputProps,
        isDragActive,
    } = useDropzone({
        onDrop,
        accept: {
            "application/pdf": [".pdf"],
        },
        multiple: false,
        maxSize: 5 * 1024 * 1024,
        onDropRejected: () =>
            setError("Please upload a single PDF file up to 5MB."),
    });

    return (
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl" id="upload-section">
            <div className="mb-6">
                <h2 className="text-2xl font-semibold tracking-tight text-white">
                    Upload Resume
                </h2>

                <p className="mt-2 text-sm text-zinc-400">
                    Upload your resume in PDF format for AI-powered analysis.
                </p>
            </div>

            <div
                {...getRootProps()}
                className={`group flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center transition
        ${isDragActive
                        ? "border-white/40 bg-white/10"
                        : "border-white/15 bg-zinc-900/40 hover:border-white/30 hover:bg-zinc-900/60"
                    }`}
            >
                <input {...getInputProps()} />

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 transition group-hover:bg-white/15">
                    <UploadCloud className="h-8 w-8 text-white" />
                </div>

                {!file ? (
                    <>
                        <h3 className="mt-6 text-lg font-medium text-white">
                            Drag & drop your resume
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-zinc-400">
                            Upload your latest resume in PDF format.
                            We’ll analyze ATS compatibility,
                            keywords, and improvement areas.
                        </p>

                        <button
                            type="button"
                            className="mt-6 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:opacity-90"
                        >
                            Choose File
                        </button>
                    </>
                ) : (
                    <div className="mt-6 flex flex-col items-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-500/10">
                            <FileText className="h-8 w-8 text-green-400" />
                        </div>

                        <h3 className="mt-4 text-lg font-medium text-white">
                            {parsing ? "Reading resume..." : "Resume Uploaded"}
                        </h3>

                        <p className="mt-2 max-w-sm break-all text-sm text-zinc-400">
                            {file.name}
                        </p>
                    </div>
                )}

                <div className="mt-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-400">
                    <FileText className="h-4 w-4" />
                    PDF files only • Max 5MB
                </div>

                {error && (
                    <p className="mt-4 text-sm text-red-400">{error}</p>
                )}
            </div>
        </div>
    );
}