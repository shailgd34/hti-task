/**
 * Lightweight class name merger for predictable Tailwind + design-token composition.
 */
export function cn(...inputs: Array<string | undefined | null | false>): string {
  return inputs.filter(Boolean).join(" ");
}
