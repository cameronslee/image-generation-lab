import fs from "fs/promises";
import path from "path";
import type { ImageRecord } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "images.json");
const GENERATED_DIR = path.join(process.cwd(), "public", "generated");

export async function readImages(): Promise<ImageRecord[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as ImageRecord[];
  } catch {
    return [];
  }
}

export async function saveImage(record: ImageRecord): Promise<void> {
  const existing = await readImages();
  const updated = [record, ...existing];
  await fs.writeFile(DATA_FILE, JSON.stringify(updated, null, 2));
}

export async function downloadPNG(url: string, filename: string): Promise<void> {
  await fs.mkdir(GENERATED_DIR, { recursive: true });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch image: ${res.statusText}`);
  const buffer = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(path.join(GENERATED_DIR, filename), buffer);
}
