import type { MetadataRoute } from "next";

const BASE = "https://hamayounbhatti.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/about",
    "/resume",
    "/projects",
    "/skills",
    "/contact",
    "/laravel-developer-lahore",
    "/nextjs-developer-pakistan",
    "/fbr-e-invoicing-developer",
    "/projects/jobskills",
    "/projects/my-portfolio",
    "/projects/urbansole-claim-utility",
    "/projects/asaan-fbr",
  ];
  return pages.map((p) => ({
    url: `${BASE}${p}`,
    changeFrequency: p === "" ? "weekly" : "monthly",
    priority: p === "" ? 1 : 0.8,
  }));
}
