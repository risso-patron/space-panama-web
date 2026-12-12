import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";
import { legacyRedirects } from "./lib/seo/legacy-redirects";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    localPatterns: [
      { pathname: "/assets/space/logo.png", search: "" },
      { pathname: "/assets/space/casamiento-space-luces.webp", search: "" },
      { pathname: "/assets/space/casamiento-space-mesa.webp", search: "" },
      { pathname: "/assets/space/social-card.jpg", search: "" },
      { pathname: "/assets/selected/don-ceviche-alimentacion.webp", search: "" },
      { pathname: "/assets/selected/don-ceviche-guacho.webp", search: "" },
      { pathname: "/assets/selected/emc-redes.webp", search: "" },
      { pathname: "/assets/selected/prevengo-comunicacion-historica.webp", search: "" },
      { pathname: "/assets/selected/heroes-panama-convocatoria.webp", search: "" },
      { pathname: "/assets/services-refinement/identity/*", search: "" },
      { pathname: "/assets/digital/*", search: "" },
      { pathname: "/assets/spaceventos/social/*", search: "" },
      { pathname: "/assets/spaceventos/packaging/*", search: "" },
      { pathname: "/assets/casos/boda/*", search: "" },
      { pathname: "/assets/casos/xv/*", search: "" },
      { pathname: "/assets/casos/heroes/*", search: "" },
      { pathname: "/assets/seasonal/*", search: "" },
      { pathname: "/_next/static/media/**", search: "" },
    ],
    remotePatterns: [],
    qualities: [75],
    dangerouslyAllowSVG: false,
  },
  turbopack: {
    root: projectRoot,
  },
  async redirects() {
    return [...legacyRedirects];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
