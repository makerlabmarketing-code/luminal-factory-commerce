import type { NextConfig } from "next";

function getSupabaseHostname(): string | undefined {
  const configuredUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  if (!configuredUrl) return undefined;

  try {
    const url = new URL(configuredUrl);
    return url.protocol === "https:" ? url.hostname : undefined;
  } catch {
    return undefined;
  }
}

const supabaseHostname = getSupabaseHostname();

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  // Vercel injects a build adapter that is incompatible with standalone output
  // in Next 16.3. Keep standalone artifacts only for self-hosted builds.
  output: process.env.VERCEL ? undefined : "standalone",
  images: {
    localPatterns: [
      { pathname: "/brand/luminal-factory-logo-primary.png", search: "?v=gold-20261007" },
      { pathname: "/**", search: "" },
    ],
    remotePatterns: supabaseHostname
      ? [{ protocol: "https", hostname: supabaseHostname, pathname: "/storage/v1/object/public/**" }]
      : [],
  },
  async headers() {
    return [
      {
        source: "/:locale(en|vi)?/cart",
        headers: [
          { key: "Cache-Control", value: "private, no-store, max-age=0" },
          { key: "Pragma", value: "no-cache" },
          { key: "Vary", value: "Cookie" },
        ],
      },
    ];
  },
};

export default nextConfig;
