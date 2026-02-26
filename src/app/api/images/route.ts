import { NextResponse } from "next/server";
import { readImages } from "@/lib/storage";

export async function GET() {
  const images = await readImages();
  return NextResponse.json(images);
}
