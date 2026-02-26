"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import type { ImageRecord } from "@/lib/types";

interface LightboxProps {
  images: ImageRecord[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
  onIterate: (record: ImageRecord) => void;
}

export function Lightbox({ images, index, onClose, onNavigate, onIterate }: LightboxProps) {
  const record = images[index];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && index > 0) onNavigate(index - 1);
      if (e.key === "ArrowRight" && index < images.length - 1) onNavigate(index + 1);
    },
    [index, images.length, onClose, onNavigate]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  if (!record) return null;

  const isPortrait = record.size === "1024x1792";
  const isLandscape = record.size === "1792x1024";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/95 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Close */}
      <button
        className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-100 transition-colors z-10 bg-zinc-800/80 rounded-full p-2"
        onClick={onClose}
        aria-label="Close"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>

      {/* Prev */}
      {index > 0 && (
        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-100 transition-colors z-10 bg-zinc-800/80 rounded-full p-3"
          onClick={(e) => { e.stopPropagation(); onNavigate(index - 1); }}
          aria-label="Previous"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      )}

      {/* Next */}
      {index < images.length - 1 && (
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-100 transition-colors z-10 bg-zinc-800/80 rounded-full p-3"
          onClick={(e) => { e.stopPropagation(); onNavigate(index + 1); }}
          aria-label="Next"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      )}

      {/* Main content */}
      <div
        className="flex flex-col lg:flex-row gap-6 items-center max-w-6xl w-full mx-4 max-h-[95vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div
          className={`relative flex-shrink-0 ${
            isPortrait
              ? "h-[75vh] w-auto aspect-[9/16]"
              : isLandscape
              ? "w-full max-w-3xl aspect-[16/9]"
              : "h-[70vh] w-auto aspect-square"
          }`}
        >
          <Image
            src={record.url}
            alt={record.prompt}
            fill
            className="object-contain rounded-xl"
            sizes="(max-width: 1024px) 100vw, 70vw"
            priority
          />
        </div>

        {/* Info panel */}
        <div className="flex-1 min-w-0 lg:max-w-xs space-y-4 text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-1">Prompt</p>
            <p className="text-zinc-100 text-sm leading-relaxed">{record.prompt}</p>
          </div>

          {record.revisedPrompt && record.revisedPrompt !== record.prompt && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-400 mb-1">Revised</p>
              <p className="text-zinc-400 text-sm leading-relaxed">{record.revisedPrompt}</p>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            {[record.size, record.quality, record.style].map((tag) => (
              <span key={tag} className="text-xs text-zinc-300 bg-zinc-800 border border-zinc-700 px-2.5 py-1 rounded-full capitalize">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-xs text-zinc-500">
            {new Date(record.createdAt).toLocaleString()}
          </p>

          <div className="flex flex-col gap-2">
            {/* Iterate */}
            <button
              onClick={(e) => { e.stopPropagation(); onIterate(record); }}
              className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors border border-violet-500/30 hover:border-violet-400/50 px-3 py-2 rounded-lg"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              Iterate on this
            </button>

            {/* Download */}
            <a
              href={record.url}
              download={record.filename}
              className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors border border-indigo-500/30 hover:border-indigo-400/50 px-3 py-2 rounded-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Download PNG
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
