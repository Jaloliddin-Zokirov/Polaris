// The public address of the site, without a slash at the end. SITE_URL wins when it is set.
// Without it the host's own answer is used, and on a computer the links in the metadata point to
// the local machine.

// Netlify gives the main address in URL, during the build and when a page is rendered on a visit.
// SITE_ID is checked too, because a variable called URL may mean something else on another host.
const netlifyAddress = process.env.SITE_ID ? process.env.URL : undefined;

// Vercel gives the production domain without "https://".
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const vercelAddress = vercelDomain ? `https://${vercelDomain}` : undefined;

const address = process.env.SITE_URL || netlifyAddress || vercelAddress || "http://localhost:3000";

export const SITE_URL = address.replace(/\/+$/, "");
