import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import english from "../../messages/en.json";
import { routing } from "./routing";

// Picks the messages for the current request. The locale comes from the [locale] URL segment.
// A group that a language does not have yet is shown in English; messages.test.ts lists which
// groups may be missing.
export default getRequestConfig(async ({ locale: explicitLocale }) => {
  const locale = explicitLocale ?? (await rootParams.locale());
  if (!hasLocale(routing.locales, locale)) notFound();

  return {
    locale,
    messages: { ...english, ...(await import(`../../messages/${locale}.json`)).default },
  };
});
