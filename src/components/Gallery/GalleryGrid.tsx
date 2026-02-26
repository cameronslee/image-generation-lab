"use client";

import { useState } from "react";
import { ImageCard } from "./ImageCard";
import { GenerateButton } from "@/components/GeneratePanel/GenerateButton";
import { GeneratePanel } from "@/components/GeneratePanel/GeneratePanel";
import { Lightbox } from "@/components/Lightbox/Lightbox";
import { Skeleton } from "@/components/ui/Skeleton";
import { useGenerate } from "@/hooks/useGenerate";
import type { ImageRecord } from "@/lib/types";

interface GalleryGridProps {
  initialImages: ImageRecord[];
}

export function GalleryGrid({ initialImages }: GalleryGridProps) {
  const [images, setImages] = useState<ImageRecord[]>(initialImages);
  const [panelOpen, setPanelOpen] = useState(false);
  const [sourceImage, setSourceImage] = useState<ImageRecord | undefined>();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { generate, loading, error } = useGenerate();

  async function handleGenerate(req: Parameters<typeof generate>[0]) {
    const record = await generate(req);
    if (record) {
      setImages((prev) => [record, ...prev]);
      setPanelOpen(false);
      setSourceImage(undefined);
    }
    return record;
  }

  function handleIterate(record: ImageRecord) {
    setSourceImage(record);
    setLightboxIndex(null);
    setPanelOpen(true);
  }

  function handlePanelClose() {
    setPanelOpen(false);
    setSourceImage(undefined);
  }

  const isEmpty = images.length === 0 && !loading;

  return (
    <>
      {/* Gallery */}
      <main className="min-h-screen bg-zinc-950 px-4 sm:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-zinc-100 tracking-tight">
            Image Lab
          </h1>
          <p className="text-zinc-500 text-sm mt-1">
            {images.length} {images.length === 1 ? "image" : "images"} generated with DALL-E 3
          </p>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-4">
            <Skeleton className="aspect-square w-full" />
          </div>
        )}

        {/* Empty state */}
        {isEmpty && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-4">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-zinc-600">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
            </div>
            <p className="text-zinc-400 font-medium">No images yet</p>
            <p className="text-zinc-600 text-sm mt-1">Click Generate to create your first image</p>
          </div>
        )}

        {/* Grid */}
        {images.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-auto">
            {images.map((record, i) => (
              <ImageCard
                key={record.id}
                record={record}
                onClick={() => setLightboxIndex(i)}
              />
            ))}
          </div>
        )}
      </main>

      {/* FAB */}
      <GenerateButton onClick={() => { setSourceImage(undefined); setPanelOpen(true); }} />

      {/* Panel */}
      <GeneratePanel
        open={panelOpen}
        onClose={handlePanelClose}
        onGenerate={handleGenerate}
        loading={loading}
        error={error}
        sourceImage={sourceImage}
      />

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
          onIterate={handleIterate}
        />
      )}
    </>
  );
}
