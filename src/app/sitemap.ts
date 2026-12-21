import type { MetadataRoute } from "next";

// troque pela URL real depois do deploy
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://exemplo.vercel.app" }];
}