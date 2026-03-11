export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "EuroGamble",
  description:
    "Pariez sur l'edition 2026 de l'Eurovision avec une experience premium inspiree de Bale.",
  navItems: [],
  navMenuItems: [
    {
      label: "Accueil",
      href: "/",
    },
    {
      label: "S'informer",
      href: "/about",
    },
    {
      label: "Pronostics",
      href: "/pricing",
    },
    {
      label: "Actualites",
      href: "/blog",
    },
    {
      label: "Documentation",
      href: "/docs",
    },
  ],
  links: {
    github: "https://github.com",
    twitter: "https://twitter.com",
    docs: "/docs",
    discord: "https://discord.com",
    sponsor: "/pricing",
  },
};
