import type messages from "../../messages/en.json";
import type { routing } from "./routing";

// Makes a misspelled or unknown message key a type error, so the build fails.
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
