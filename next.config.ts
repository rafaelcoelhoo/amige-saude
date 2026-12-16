import path from "node:path";
import type { NextConfig } from "next";

/** Vazio em local; no GitHub Actions é definido como /<nome-do-repositório> (ver .github/workflows/deploy.yml). */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: path.join(__dirname) },
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
};

export default nextConfig;
