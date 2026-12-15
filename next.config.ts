import type { NextConfig } from "next";

const apkHeaders = [
  {
    key: "Content-Type",
    value: "application/vnd.android.package-archive",
  },
  {
    key: "Content-Disposition",
    value: 'attachment; filename="Artha.apk"',
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Cache-Control",
    value: "public, max-age=0, must-revalidate",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/downloads/artha.apk",
        headers: apkHeaders,
      },
      {
        source: "/downloads/app-release.apk",
        headers: apkHeaders,
      },
    ];
  },
};

export default nextConfig;
