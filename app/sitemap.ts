import type { MetadataRoute } from "next";
import { NAV } from "@/lib/content";

const BASE = "https://www.savabali.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return NAV.map((item) => ({
    url: `${BASE}${item.href === "/" ? "" : item.href}`,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
