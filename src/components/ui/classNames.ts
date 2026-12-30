// Joins class names and skips the empty ones: joinClasses("a", isActive && "b", className).
export function joinClasses(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}
