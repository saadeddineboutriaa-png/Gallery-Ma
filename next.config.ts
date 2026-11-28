import type { NextConfig } from "next";

/**
 * - Default (sandbox / Vercel / Node host): standalone output.
 * - STATIC_EXPORT=true (GitHub Actions): pure static export to ./out for GitHub Pages.
 * - NEXT_PUBLIC_BASE_PATH: set it to "/<repo-name>" when deploying to a GitHub Pages
 *   project URL (https://<user>.github.io/<repo>/). Leave empty for a custom domain
 *   or a user site (https://<user>.github.io/).
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") ?? "";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : "standalone",
  basePath,
  images: {
    // required for `next export` and fine everywhere else — images ship as files
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
