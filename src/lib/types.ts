export interface ImageRecord {
  id: string;
  prompt: string;
  revisedPrompt?: string;
  filename: string;
  url: string; // public path: /generated/<filename>
  size: ImageSize;
  quality: ImageQuality;
  style: ImageStyle;
  createdAt: string; // ISO timestamp
  parentId?: string; // id of the image this was iterated from
}

export type ImageSize = "1024x1024" | "1792x1024" | "1024x1792";
export type ImageQuality = "standard" | "hd";
export type ImageStyle = "vivid" | "natural";

export interface GenerateRequest {
  prompt: string;
  size: ImageSize;
  quality: ImageQuality;
  style: ImageStyle;
  parentId?: string;
}

export interface GenerateResponse {
  record: ImageRecord;
}
