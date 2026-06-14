import { MOCK_SUBTITLES } from "./data";

/**
 * Formats seconds to SRT timestamp (HH:MM:SS,mmm)
 */
export function formatSrtTimestamp(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);
  return `${pad(h)}:${pad(m)}:${pad(s)},${padMs(ms)}`;
}

function pad(n: number): string {
  return n.toString().padStart(2, "0");
}

function padMs(n: number): string {
  return n.toString().padStart(3, "0");
}

/**
 * Generates a mock SRT content from file name
 * In a real app, this would call an OCR backend
 */
export function mockExtractSubtitles(fileName: string): string {
  // Simulate slight variation based on file name
  const seed = fileName.length;
  const lines = MOCK_SUBTITLES.map((sub, index) => {
    const offset = (seed * 0.01) % 0.5; // small time shift
    const start = sub.start + offset;
    const end = sub.end + offset;
    return `${index + 1}\n${formatSrtTimestamp(start)} --> ${formatSrtTimestamp(end)}\n${sub.text}\n`;
  });
  return lines.join("\n");
}

/**
 * Copies text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    return true;
  }
}
