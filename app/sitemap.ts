import type { MetadataRoute } from "next";
import { STORM_TOWNS } from "@/lib/storm-towns";

const BASE_URL = "https://www.oceancountyjunkremoval.com";

// Public, indexable routes. Dashboard, login and API routes are intentionally
// excluded — they're behind auth and shouldn't be crawled.
const routes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/storm-debris-removal", changeFrequency: "weekly", priority: 0.9 },
  ...STORM_TOWNS.map((t) => ({
    path: `/storm-debris-removal/${t.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  })),
  { path: "/toms-river", changeFrequency: "monthly", priority: 0.8 },
  { path: "/barnegat", changeFrequency: "monthly", priority: 0.8 },
  { path: "/ocean-acres", changeFrequency: "monthly", priority: 0.8 },
  { path: "/little-egg-harbor", changeFrequency: "monthly", priority: 0.8 },
  { path: "/long-beach-island", changeFrequency: "monthly", priority: 0.8 },
  { path: "/manahawkin", changeFrequency: "monthly", priority: 0.8 },
  { path: "/waretown", changeFrequency: "monthly", priority: 0.8 },
  { path: "/stafford-township", changeFrequency: "monthly", priority: 0.8 },
  { path: "/west-creek", changeFrequency: "monthly", priority: 0.8 },
  { path: "/lacey-township", changeFrequency: "monthly", priority: 0.8 },
  { path: "/brick", changeFrequency: "monthly", priority: 0.8 },
  { path: "/jackson", changeFrequency: "monthly", priority: 0.8 },
  { path: "/lakewood", changeFrequency: "monthly", priority: 0.8 },
  { path: "/point-pleasant", changeFrequency: "monthly", priority: 0.8 },
  { path: "/seaside-heights", changeFrequency: "monthly", priority: 0.8 },
  { path: "/seaside-park", changeFrequency: "monthly", priority: 0.8 },
  { path: "/lavallette", changeFrequency: "monthly", priority: 0.8 },
  { path: "/beachwood", changeFrequency: "monthly", priority: 0.8 },
  { path: "/pine-beach", changeFrequency: "monthly", priority: 0.8 },
  { path: "/island-heights", changeFrequency: "monthly", priority: 0.8 },
  { path: "/ocean-gate", changeFrequency: "monthly", priority: 0.8 },
  { path: "/south-toms-river", changeFrequency: "monthly", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${BASE_URL}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
