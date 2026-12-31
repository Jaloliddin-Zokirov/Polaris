import { defineRouting } from "next-intl/routing";

const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365;

export const routing = defineRouting({
  locales: ["en", "uz", "ru"],
  // Used when the browser asks for none of the languages above.
  defaultLocale: "en",
  // next-intl keeps the choice only until the browser closes unless maxAge is set.
  localeCookie: { maxAge: ONE_YEAR_IN_SECONDS },
  // hreflang links are written into the pages' metadata (src/seo/pageMetadata.ts), from the
  // configured site address rather than from the host of the request.
  alternateLinks: false,
});
