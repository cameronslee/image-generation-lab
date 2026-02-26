"use client";

import { useEffect } from "react";
import Image from "next/image";
import { GenerateForm } from "./GenerateForm";
import type { GenerateRequest, ImageRecord } from "@/lib/types";

interface GeneratePanelProps {
  open: boolean;
  onClose: () => void;
  onGenerate: (req: GenerateRequest) => Promise<ImageRecord | null>;
  loading: boolean;
  error: string | null;
  sourceImage?: ImageRecord; // when set, panel is in "iterate" mode
}

export function GeneratePanel({ open, onClose, onGenerate, loading, error, sourceImage }: GeneratePanelProps) {
  const isIterating = !!sourceImage;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-zinc-950/60 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md z-40 bg-zinc-950 border-l border-zinc-800 shadow-2xl transition-transform duration-300 flex flex-col ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
          <div>
            <h2 className="text-zinc-100 font-semibold text-base">
              {isIterating ? "Iterate" : "New Image"}
            </h2>
            <p className="text-zinc-500 text-xs">DALL-E 3</p>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-zinc-300 transition-colors rounded-lg p-1.5 hover:bg-zinc-800"
            aria-label="Close panel"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Source image preview (iterate mode) */}
        {isIterating && sourceImage && (
          <div className="px-6 pt-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-2">
              Iterating from
            </p>
            <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl p-3">
              <div className="relative w-14 h-14 flex-shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={sourceImage.url}
                  alt={sourceImage.prompt}
                  fill
                  className="object-cover"
                  sizes="56px"
                />
              </div>
              <p className="text-zinc-400 text-xs leading-snug line-clamp-3">
                {sourceImage.prompt}
              </p>
            </div>
          </div>
        )}

        {/* Form */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <GenerateForm
            onSubmit={(req) => onGenerate({ ...req, parentId: sourceImage?.id })}
            loading={loading}
            error={error}
            initialPrompt={sourceImage?.prompt}
            initialSize={sourceImage?.size}
            initialQuality={sourceImage?.quality}
            initialStyle={sourceImage?.style}
          />
        </div>
      </div>
    </>
  );
}
