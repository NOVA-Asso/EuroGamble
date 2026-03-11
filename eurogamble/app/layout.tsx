import "@/styles/globals.css";
import { Metadata, Viewport } from "next";
import clsx from "clsx";
import NextLink from "next/link";

import { Providers } from "./providers";

import { siteConfig } from "@/config/site";
import { fontSans } from "@/config/fonts";
import { EuroGambleMark } from "@/components/icons";
import { Navbar } from "@/components/navbar";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#05081f" },
    { media: "(prefers-color-scheme: dark)", color: "#05081f" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="fr">
      <head />
      <body
        className={clsx(
          "min-h-screen text-foreground bg-background font-sans antialiased",
          fontSans.variable,
        )}
      >
        <Providers themeProps={{ attribute: "class", defaultTheme: "dark" }}>
          <div className="relative flex min-h-screen flex-col overflow-hidden">
            <Navbar />
            <main className="flex-grow px-4 pb-8 pt-2 sm:px-6 lg:px-8">
              {children}
            </main>
            <footer className="px-4 pb-8 pt-4 sm:px-6 lg:px-8">
              <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 rounded-[32px] border border-white/10 bg-[#05081f]/70 px-6 py-8 shadow-[0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl lg:flex-row lg:items-end lg:justify-between lg:px-8">
                <div className="max-w-sm space-y-3">
                  <div className="flex items-center gap-3 text-white">
                    <EuroGambleMark size={24} />
                    <span className="font-semibold tracking-tight">
                      {siteConfig.name}
                    </span>
                  </div>
                  <p className="text-sm leading-6 text-white/45">
                    La plateforme n°1 pour les passionnes du concours Eurovision
                    de la chanson.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-white/55 lg:justify-end">
                  <NextLink
                    className="transition hover:text-white"
                    href="/docs"
                  >
                    Politique de Confidentialite
                  </NextLink>
                  <NextLink
                    className="transition hover:text-white"
                    href="/about"
                  >
                    {"Conditions d'Utilisation"}
                  </NextLink>
                  <NextLink
                    className="transition hover:text-white"
                    href="/pricing"
                  >
                    Jeu Responsable
                  </NextLink>
                  <NextLink
                    className="transition hover:text-white"
                    href="/blog"
                  >
                    Aide
                  </NextLink>
                </div>
              </div>

              <div className="mx-auto mt-4 flex w-full max-w-7xl justify-center border-t border-white/6 pt-4 text-center text-xs text-white/20">
                <p>
                  2026 EuroGamble. Tous droits reserves. Jouer comporte des
                  risques : endettement, isolement, dependance.
                </p>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
