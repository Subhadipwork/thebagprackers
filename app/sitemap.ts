import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";
import { DESTINATION_DETAILS, destinationPath } from "@/constants/destinations";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...DESTINATION_DETAILS.map((d) => ({
      url: `${SITE_URL}${destinationPath(d.slug)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
