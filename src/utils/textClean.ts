export function cleanModelText(input: string): string {
  return input
    .replace(/^\s*[-*•]\s*/g, "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/^\s*\[\s*/g, "")
    .replace(/\s*\]\s*$/g, "")
    .trim();
}
