export const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/companies", label: "Companies" },
  { href: "/thinking", label: "Thinking" },
  { href: "/connect", label: "Connect" },
] as const;

export type NavHref = (typeof NAV_ITEMS)[number]["href"];

export const LINKS = {
  substack: "https://substack.com/@rschulte1963",
  linkedin: "https://www.linkedin.com/in/robertschulte/",
  youtube: "https://www.youtube.com/@rschulte1963",
} as const;
