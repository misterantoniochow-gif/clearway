/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(process.env.NEXT_PUBLIC_CLEARWAY_DEMO === "1"
    ? { output: "export", basePath: process.env.CLEARWAY_BASE_PATH || "", trailingSlash: true }
    : {}),
};

export default nextConfig;
