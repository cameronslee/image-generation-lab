"use client";

import { useState } from "react";
import type { GenerateRequest, GenerateResponse, ImageRecord } from "@/lib/types";

interface UseGenerateResult {
  generate: (req: GenerateRequest) => Promise<ImageRecord | null>;
  loading: boolean;
  error: string | null;
}

export function useGenerate(): UseGenerateResult {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate(req: GenerateRequest): Promise<ImageRecord | null> {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Generation failed");
        return null;
      }
      return (data as GenerateResponse).record;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { generate, loading, error };
}
