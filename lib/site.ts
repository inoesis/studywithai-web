// Every origin comes from env (see .env.example). Each `process.env.NEXT_PUBLIC_*` is
// written out in full so Next inlines it into client code; next.config.ts imports this
// file, so a missing value fails the build instead of falling back to a hard-coded domain.
function required(name: string, value: string | undefined): string {
  if (!value) throw new Error(`${name} is not set (see .env.example)`);
  return value.replace(/\/+$/, "");
}

/** This site's origin: canonical URLs, robots.txt, sitemap.xml. */
export const SITE_URL = required(
  "NEXT_PUBLIC_SITE_URL",
  process.env.NEXT_PUBLIC_SITE_URL,
);
/** The app: Log in, Sign up, Marketplace. */
export const APP_URL = required(
  "NEXT_PUBLIC_APP_URL",
  process.env.NEXT_PUBLIC_APP_URL,
);
/** The backend GraphQL endpoint (Pricing, Contact). */
export const GRAPHQL_URL = `${required("NEXT_PUBLIC_API_URL", process.env.NEXT_PUBLIC_API_URL)}/graphql`;
