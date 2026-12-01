import type { NextConfig } from "next";
// Fails `next build` / `next dev` when a required NEXT_PUBLIC_* origin is missing.
import "./lib/site";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
};

export default nextConfig;
