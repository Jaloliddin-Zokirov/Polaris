// Puts values into a text of a world: fillText("Lever {number}", { number: 2 }) -> "Lever 2".
export function fillText(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (placeholder, name) => String(values[name] ?? placeholder));
}
