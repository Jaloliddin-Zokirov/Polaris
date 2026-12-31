import type { MetadataRoute } from "next";
import { SITE_URL } from "@/seo/site";

// Everything may be fetched. Result pages say `noindex` themselves, and a crawler has to be able
// to open them to read that (and to draw a link preview).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
