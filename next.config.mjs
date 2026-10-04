/** @type {import('next').NextConfig} */
// Set NEXT_PUBLIC_BASE_PATH="/your-repo-name" when hosting on GitHub Pages
// as a project site. Leave it empty for Vercel or a Tridip2000.github.io repo.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
