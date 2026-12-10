import { SHOP_ASSET_DIR, SHOP_ASSET_SOURCE_DIR } from "./shops";

const DEMO_DIR = "media/demos";
export const DEMO_SOURCE_DIR = "assets/demos";

export const STATIC_ASSET_DIRS = [
  { from: DEMO_SOURCE_DIR, to: DEMO_DIR, extensions: [".mp4", ".webp"] },
  { from: SHOP_ASSET_SOURCE_DIR, to: SHOP_ASSET_DIR, extensions: [".jpg", ".webp", ".mp4", ".png"] },
] as const;

export function demoSrc(fileName: string): string {
  return `/${DEMO_DIR}/${fileName}`;
}
