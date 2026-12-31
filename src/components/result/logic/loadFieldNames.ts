// The names shown for one field family, from content/fields/<locale>.json.
export type FieldTexts = {
  name: string;
  description: string;
  // O*NET-SOC code -> everyday job name.
  occupations: Record<string, string>;
};

// By family id.
export type FieldNames = Record<string, FieldTexts>;

// Reads the field names in one language. A language without a file is shown in English. These
// files are imported directly: their keys contain dots, which next-intl messages may not.
export async function loadFieldNames(locale: string): Promise<FieldNames> {
  try {
    return (await import(`../../../../content/fields/${locale}.json`)).default;
  } catch {
    return (await import("../../../../content/fields/en.json")).default;
  }
}
