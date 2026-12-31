// The public address of the site, without a slash at the end. Set SITE_URL where the site is
// built and run. Without it Vercel's production domain is used, and off Vercel the links in the
// metadata point to the local machine.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const address =
  process.env.SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000");

export const SITE_URL = address.replace(/\/+$/, "");
