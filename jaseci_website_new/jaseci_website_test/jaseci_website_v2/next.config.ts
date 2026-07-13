import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/install",
        destination:
          "https://raw.githubusercontent.com/jaseci-labs/jaseci/main/scripts/install.sh",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
