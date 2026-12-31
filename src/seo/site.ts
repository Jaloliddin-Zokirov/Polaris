// The public address of the site, without a slash at the end. Set SITE_URL where the site is
// built and run; without it, links in the metadata point to the local machine.
export const SITE_URL = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
