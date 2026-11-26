// Базовый путь задаётся в CI для project-страниц GitHub Pages (/<repo>).
// Для user-сайта (<user>.github.io) или локальной разработки остаётся пустым.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'],
  output: 'export',
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
