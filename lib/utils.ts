export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function isPlaceholder(value: string) {
  return !value.trim() || value.startsWith("YOUR ");
}
