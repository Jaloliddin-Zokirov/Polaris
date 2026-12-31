import { useFormatter, useLocale } from "next-intl";

// Writes a list in the player's language: "a, b and c", or "a, b, c" with type "unit".
// Two cases are joined by hand. A "unit" list always takes commas, because the Russian browser
// format separates it with spaces only. Uzbek has no list data in Chrome, which would write the
// English "and" while the server writes Uzbek.
export function useListFormat() {
  const locale = useLocale();
  const format = useFormatter();

  return (items: string[], type: "conjunction" | "unit" = "conjunction"): string => {
    if (type === "unit" || items.length < 2) return items.join(", ");
    if (locale !== "uz") return format.list(items, { type });
    return `${items.slice(0, -1).join(", ")} va ${items[items.length - 1]}`;
  };
}
