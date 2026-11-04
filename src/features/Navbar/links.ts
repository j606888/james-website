export const NAV_LINKS = [
  { href: "/projects", label: "作品" },
  { href: "/#services", label: "服務" },
  { href: "/about", label: "關於我" },
] as const;

export const CONTACT = {
  email: "j606888@gmail.com",
  instagram: { label: "damn.dingding", url: "https://www.instagram.com/damn.dingding/" },
  line: { label: "加 LINE 好友", url: "https://line.me/ti/p/jlUfHWWDkF" },
} as const;

export const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;
