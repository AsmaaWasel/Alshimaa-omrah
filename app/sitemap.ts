import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/vip", "/economic", "/buses", "/contact"].map((path) => ({
    url: SITE_URL + path,
    lastModified: new Date(),
  }));
}
