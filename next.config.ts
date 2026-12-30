import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const isStaticExport = process.env.STATIC_EXPORT === "true" || isGitHubPages;
const pagesBasePath =
  process.env.NEXT_PUBLIC_BASE_PATH ?? (isGitHubPages ? "/site-cgr" : "");

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export",
        ...(pagesBasePath ? { basePath: pagesBasePath } : {}),
        images: { unoptimized: true },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
