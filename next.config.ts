import type { NextConfig } from 'next';

// DEPLOY_TARGET: 'github-pages' (static export under /tayoki-userside) or 'vercel' (normal build).
const target = process.env.DEPLOY_TARGET ?? 'github-pages';
const basePath = target === 'github-pages' ? '/tayoki-userside' : '';

const config: NextConfig = {
  ...(target === 'github-pages' ? { output: 'export' as const, trailingSlash: true } : {}),
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SITE_URL: 'https://muhammedmidlajkp.github.io' + basePath },
  reactStrictMode: true,
  experimental: { inlineCss: true },
  poweredByHeader: false,
};

export default config;
