import type { NextConfig } from "next";

/**
 * Old-site URL shapes → current routes, so legacy inbound links and any
 * future 301 of the old domain land on real pages. Aliases cover both the
 * old `/fleet/category/{slug}` category level and the old `/fleet/{slug}`
 * vehicle-detail level, which the current site flattens into one page.
 * `charter-buses` is this site's own retired category (owner folded it into
 * Motor Coaches / Coach Buses), so it redirects too.
 */
const fleetAliases: Record<string, string[]> = {
  "motor-coaches": [
    "motor-coach",
    "charter-bus-56",
    "charter-bus",
    "charter-buses",
  ],
  "coach-buses": ["coach-bus"],
  "mini-buses": ["mini-bus", "mini-bus-35"],
  "sprinter-vans": ["sprinter-van", "sprinter-van-14"],
  "school-buses": ["school-bus"],
  "party-buses": ["party-bus"],
  limousines: ["limousine", "stretch-limousine"],
  suvs: ["suv"],
  sedans: ["sedan"],
};

const stateSlugsByAbbr: Record<string, string> = {
  al: "alabama",
  ak: "alaska",
  az: "arizona",
  ar: "arkansas",
  ca: "california",
  co: "colorado",
  ct: "connecticut",
  de: "delaware",
  dc: "district-of-columbia",
  fl: "florida",
  ga: "georgia",
  hi: "hawaii",
  id: "idaho",
  il: "illinois",
  in: "indiana",
  ia: "iowa",
  ks: "kansas",
  ky: "kentucky",
  la: "louisiana",
  me: "maine",
  md: "maryland",
  ma: "massachusetts",
  mi: "michigan",
  mn: "minnesota",
  ms: "mississippi",
  mo: "missouri",
  mt: "montana",
  ne: "nebraska",
  nv: "nevada",
  nh: "new-hampshire",
  nj: "new-jersey",
  nm: "new-mexico",
  ny: "new-york",
  nc: "north-carolina",
  nd: "north-dakota",
  oh: "ohio",
  ok: "oklahoma",
  or: "oregon",
  pa: "pennsylvania",
  ri: "rhode-island",
  sc: "south-carolina",
  sd: "south-dakota",
  tn: "tennessee",
  tx: "texas",
  ut: "utah",
  vt: "vermont",
  va: "virginia",
  wa: "washington",
  wv: "west-virginia",
  wi: "wisconsin",
  wy: "wyoming",
};

/**
 * `connect-src` and `form-action` are what keep customer requests on this site:
 * the browser refuses to send them to any other address. Scripts stay inline
 * because a nonce would force every page to render per request.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      {
        // Safe for a year: a changed photo always gets a new file name.
        source: "/sized/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/brand/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
  images: {
    // Next rejects any quality not listed here, so add a new value here first.
    qualities: [75],
    formats: ["image/avif", "image/webp"],
    // 1280 and 1440 fit phones, which otherwise get the 1920px hero photo.
    deviceSizes: [640, 750, 828, 1080, 1280, 1440, 1920, 2560],
    // Safe for a year: a changed photo always gets a new file name.
    minimumCacheTTL: 31536000,
  },
  async redirects() {
    return [
      ...Object.entries(fleetAliases).flatMap(([slug, aliases]) =>
        aliases.flatMap((alias) => [
          {
            source: `/fleet/category/${alias}`,
            destination: `/fleet/${slug}`,
            permanent: true,
          },
          {
            source: `/fleet/${alias}`,
            destination: `/fleet/${slug}`,
            permanent: true,
          },
        ])
      ),
      {
        source: "/services/wedding-party",
        destination: "/services/wedding-transportation",
        permanent: true,
      },
      ...Object.entries(stateSlugsByAbbr).flatMap(([abbr, slug]) => [
        {
          source: `/locations/state/${abbr}`,
          destination: `/locations/${slug}`,
          permanent: true,
        },
        {
          source: `/locations/state/${abbr}/:city`,
          destination: `/locations/${slug}/:city`,
          permanent: true,
        },
      ]),
      { source: "/driver", destination: "/drivers", permanent: true },
      { source: "/about/driver", destination: "/drivers", permanent: true },
      {
        source: "/about/affiliate",
        destination: "/affiliates",
        permanent: true,
      },
      {
        source: "/about/tutorial",
        destination: "/how-to-book",
        permanent: true,
      },
      { source: "/about/booking", destination: "/quote", permanent: true },
      { source: "/tour-booking", destination: "/quote", permanent: true },
    ];
  },
};

export default nextConfig;
