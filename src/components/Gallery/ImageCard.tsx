"use client";

import Image from "next/image";
import type { ImageRecord } from "@/lib/types";

interface ImageCardProps {
  record: ImageRecord;
  onClick: () => void;
}

export function ImageCard({ record, onClick }: ImageCardProps) {
  const isPortrait = record.size === "1024x1792";
  const isLandscape = record.size === "1792x1024";

  return (
    <div
      className={`group relative cursor-pointer overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/10 ${
        isPortrait ? "row-span-2" : isLandscape ? "col-span-2" : ""
      }`}
      onClick={onClick}
    >
      <div className={`relative w-full ${isPortrait ? "aspect-[9/16]" : isLandscape ? "aspect-[16/9]" : "aspect-square"}`}>
        <Image
          src={record.url}
          alt={record.prompt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <p className="text-zinc-100 text-sm font-medium line-clamp-3 leading-snug">
          {record.prompt}
        </p>
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="text-xs text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded-full">
            {record.size}
          </span>
          <span className="text-xs text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded-full capitalize">
            {record.quality}
          </span>
          <span className="text-xs text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded-full capitalize">
            {record.style}
          </span>
        </div>
      </div>
    </div>
  );
}
