"use client";

import { useState, useEffect } from "react";
import { Spinner } from "@/components/ui/Spinner";
import type { GenerateRequest, ImageSize, ImageQuality, ImageStyle } from "@/lib/types";

interface GenerateFormProps {
  onSubmit: (req: GenerateRequest) => void;
  loading: boolean;
  error: string | null;
  initialPrompt?: string;
  initialSize?: ImageSize;
  initialQuality?: ImageQuality;
  initialStyle?: ImageStyle;
}

const SIZE_OPTIONS: { value: ImageSize; label: string }[] = [
  { value: "1024x1024", label: "Square (1:1)" },
  { value: "1792x1024", label: "Landscape (16:9)" },
  { value: "1024x1792", label: "Portrait (9:16)" },
];

export function GenerateForm({ onSubmit, loading, error, initialPrompt = "", initialSize = "1024x1024", initialQuality = "standard", initialStyle = "vivid" }: GenerateFormProps) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [size, setSize] = useState<ImageSize>(initialSize);
  const [quality, setQuality] = useState<ImageQuality>(initialQuality);
  const [style, setStyle] = useState<ImageStyle>(initialStyle);

  useEffect(() => {
    setPrompt(initialPrompt);
    setSize(initialSize);
    setQuality(initialQuality);
    setStyle(initialStyle);
  }, [initialPrompt, initialSize, initialQuality, initialStyle]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!prompt.trim() || loading) return;
    onSubmit({ prompt, size, quality, style });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Prompt */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
          Prompt
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the image you want to create…"
          rows={5}
          className="w-full bg-zinc-900 border border-zinc-700 focus:border-indigo-500 rounded-lg px-3 py-2.5 text-zinc-100 placeholder-zinc-600 text-sm resize-none outline-none transition-colors"
          disabled={loading}
        />
        <p className="text-xs text-zinc-600 mt-1 text-right">{prompt.length} chars</p>
      </div>

      {/* Size */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
          Size
        </label>
        <div className="flex flex-col gap-2">
          {SIZE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setSize(opt.value)}
              className={`px-3 py-2 rounded-lg text-sm text-left transition-all border ${
                size === opt.value
                  ? "bg-indigo-600/20 border-indigo-500 text-indigo-300"
                  : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quality */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
          Quality
        </label>
        <div className="flex gap-2">
          {(["standard", "hd"] as ImageQuality[]).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuality(q)}
              className={`flex-1 py-2 rounded-lg text-sm capitalize transition-all border ${
                quality === q
                  ? "bg-indigo-600/20 border-indigo-500 text-indigo-300"
                  : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500"
              }`}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Style */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">
          Style
        </label>
        <div className="flex gap-2">
          {(["vivid", "natural"] as ImageStyle[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStyle(s)}
              className={`flex-1 py-2 rounded-lg text-sm capitalize transition-all border ${
                style === s
                  ? "bg-violet-600/20 border-violet-500 text-violet-300"
                  : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:border-zinc-500"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm text-red-400 bg-red-950/30 border border-red-800/50 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading || !prompt.trim()}
        className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
      >
        {loading ? (
          <>
            <Spinner size={18} />
            Generating…
          </>
        ) : (
          <>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            Generate
          </>
        )}
      </button>
    </form>
  );
}
