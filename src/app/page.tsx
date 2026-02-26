import { readImages } from "@/lib/storage";
import { GalleryGrid } from "@/components/Gallery/GalleryGrid";

export default async function Home() {
  const images = await readImages();

  return <GalleryGrid initialImages={images} />;
}
