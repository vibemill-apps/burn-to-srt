"use client";

import { useState, useCallback } from "react";
import DropZone from "@/lib/components/DropZone";
import OutputPanel from "@/lib/components/OutputPanel";
import { mockExtractSubtitles } from "@/lib/utils";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [extracting, setExtracting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [srtContent, setSrtContent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileDrop = useCallback((droppedFile: File) => {
    setFile(droppedFile);
    setSrtContent(null);
    setError(null);
    setProgress(0);
    setExtracting(true);

    // Simulate extraction with progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Mock extraction after a delay
    setTimeout(() => {
      clearInterval(interval);
      try {
        const result = mockExtractSubtitles(droppedFile.name);
        setSrtContent(result);
        setProgress(100);
      } catch (e) {
        setError("Extraction failed. Please try again.");
      } finally {
        setExtracting(false);
      }
    }, 2000);
  }, []);

  const handleReset = useCallback(() => {
    setFile(null);
    setSrtContent(null);
    setError(null);
    setProgress(0);
    setExtracting(false);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900">
      <div className="mx-auto max-w-3xl px-5 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="flex items-center justify-center gap-2">
            <svg
              className="h-8 w-8 text-blue-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 8h10M7 12h10M7 16h10M3 4h18v16H3z"
              />
            </svg>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Subtitle Extractor
            </h1>
          </div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Extract burned-in subtitles from video files and export as SRT/VTT.
          </p>
        </header>

        {/* Drop Zone */}
        <DropZone
          onFileDrop={handleFileDrop}
          file={file}
          extracting={extracting}
          progress={progress}
        />

        {/* Error */}
        {error && (
          <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-800 dark:bg-red-900/30 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Output */}
        {srtContent && (
          <OutputPanel srtContent={srtContent} onReset={handleReset} />
        )}
      </div>
    </main>
  );
}
// works
