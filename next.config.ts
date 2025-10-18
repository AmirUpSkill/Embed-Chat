import type { NextConfig } from "next";

type NextConfigWithTurbopack = NextConfig & { turbopack?: { root?: string } };

const nextConfig: NextConfigWithTurbopack = {
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
