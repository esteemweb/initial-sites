/** @type {import('next').NextConfig} */
const nextConfig = {
  /* Security headers (SECURITY-AUDIT.md item 9). The site serves only its
     own assets, so these four are the whole set that applies: no CSP is
     needed and its inline-style allowances would make it near-empty. */
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  images: {
    /* Never re-encode at request time. next/image's default optimiser turns
       everything into q75 WebP, a second lossy pass that visibly flattened
       the hazy gradients these plates are mostly made of.

       Instead scripts/size-images.mjs writes smaller copies once, at q90 with
       full-resolution colour, and this loader points each srcset width at the
       nearest one. The originals stay the largest candidate, untouched. */
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
};
export default nextConfig;
