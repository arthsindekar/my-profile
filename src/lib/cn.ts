/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** True for absolute http(s) links, which open in a new tab. */
export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}
