import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /** Menor tamaño de chunks en dev/prod; evita timeouts al cargar layout con muchos iconos. */
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
