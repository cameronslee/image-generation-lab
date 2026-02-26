import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import openai from "@/lib/openai";
import { downloadPNG, readImages, saveImage } from "@/lib/storage";
import type { GenerateRequest, ImageRecord } from "@/lib/types";

export async function POST(req: NextRequest) {
  let body: GenerateRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { prompt, size = "1024x1024", quality = "standard", style = "vivid", parentId } = body;

  if (!prompt?.trim()) {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  }

  try {
    // When iterating, inject the parent's revised prompt as visual context so
    // DALL-E 3 has continuity to build from (it has no image-to-image capability).
    let dallePrompt = prompt.trim();
    if (parentId) {
      const all = await readImages();
      const parent = all.find((img) => img.id === parentId);
      if (parent) {
        const parentContext = parent.revisedPrompt ?? parent.prompt;
        dallePrompt = `Starting from this scene: "${parentContext}" — now apply this change: ${prompt.trim()}`;
      }
    }

    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: dallePrompt,
      n: 1,
      size,
      quality,
      style,
      response_format: "url",
    });

    const imageData = response.data?.[0];
    if (!imageData?.url) throw new Error("No image URL returned from DALL-E");
    const imageUrl = imageData.url;
    const revisedPrompt = imageData.revised_prompt;

    const id = randomUUID();
    const filename = `${id}.png`;

    await downloadPNG(imageUrl, filename);

    const record: ImageRecord = {
      id,
      prompt: prompt.trim(),
      revisedPrompt,
      filename,
      url: `/generated/${filename}`,
      size,
      quality,
      style,
      createdAt: new Date().toISOString(),
      ...(parentId ? { parentId } : {}),
    };

    await saveImage(record);

    return NextResponse.json({ record });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
