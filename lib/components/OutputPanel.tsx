"use client";

import { useState, useCallback } from "react";
import { copyToClipboard } from "@/lib/utils";

interface OutputPanelProps {
  srtContent: string;
  onReset: () => void;
}

export default function OutputPanel({ srtContent, onReset }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    const success = await copyToClipboard(srtContent);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [srtContent]);

  const handleDownload = useCallback(() => {
    const blob = new Blob([srtContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "extracted_subtitles.srt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [srtContent]);

  return (
    <div className="mt-6 space-y-4">
      {/* Preview */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <h2 className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
          Extracted Subtitles Preview
        </h2>
        <div className="max-h-64 overflow-y-auto rounded-lg bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-800 dark:bg-slate-900 dark:text-slate-200">
          {srtContent.split("\n\n").map((block, idx) => {
            const lines = block.split("\n");
            if (lines.length < 3) return null;
            const [index, time, ...textLines] = lines;
            return (
              <div key={idx} className="mb-2 last:mb-0">
                <span className="text-blue-600 dark:text-blue-400">{index}</span>
                <br />
                <span className="text-slate-500 dark:text-slate-400">{time}</span>
                <br />
                <span>{textLines.join(" ")}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full SRT Output */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Full SRT Content
          </h2>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
            <button
              onClick={handleDownload}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Download .srt
            </button>
            <button
              onClick={onReset}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-500 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-400 dark:hover:bg-slate-700"
            >
              Reset
            </button>
          </div>
        </div>
        <textarea
          readOnly
          value={srtContent}
          className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-800 focus:outline-none dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
          rows={10}
        />
      </div>
    </div>
  );
}
