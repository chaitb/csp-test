import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors https://*.notion.so https://notion.so notion://notion.so notion://www.notion.so https://*.notion.site https://*.notion.com https://notion.com notion://notion.com notion://www.notion.com;",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
