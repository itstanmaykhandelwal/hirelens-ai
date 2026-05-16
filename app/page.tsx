"use client";

import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/home/HeroSection";
import UploadSection from "@/components/home/UploadSection";
import JobDescription from "@/components/home/JobDescription";
import AnalyzeButton from "@/components/home/AnalyzeButton";
import ResultsSection from "@/components/home/ResultsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-4 py-10 sm:px-6 lg:px-8">
        <HeroSection />

        <section className="grid gap-6 lg:grid-cols-2">
          <UploadSection />

          <JobDescription />
        </section>

        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <AnalyzeButton />
          </div>
        </div>

        <ResultsSection />
      </div>
    </main>
  );
}