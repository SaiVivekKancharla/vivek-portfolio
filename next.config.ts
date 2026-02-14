import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Use this project as the workspace root (avoids multiple-lockfile warning)
  turbopack: {
    root: process.cwd(),
  },
  // Allow dev access from other devices on your network (e.g. phone, tablet)
  allowedDevOrigins: ["http://192.168.1.107:3000"],
};

export default nextConfig;
