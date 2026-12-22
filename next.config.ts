import type { NextConfig } from "next"
import path from "node:path"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/anime", destination: "/catalog", permanent: true },
      {
        source: "/anime/filter",
        destination: "/catalog/filter",
        permanent: true,
      },
    ]
  },
  sassOptions: {
    additionalData: `@use "${path.join(import.meta.dirname, "src/shared/styles/helpers")}" as *;`,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 82, 90],
  },
  reactCompiler: true,
  agentRules: false,
}

export default nextConfig
