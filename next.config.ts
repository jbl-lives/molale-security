// next.config.ts
import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  async redirects() {
    return [
      {
        source: "/services/cctv-alarms",
        destination: "/services/alarm-installation",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
