import NextLink from "next/link";

import { siteConfig } from "@/config/site";
import { EuroGambleMark } from "@/components/icons";

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#05081f]/80 px-4 py-3 shadow-[0_18px_60px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:px-6">
        <NextLink className="flex items-center gap-3" href="/">
          <EuroGambleMark size={28} />
          <span className="text-sm font-semibold tracking-tight text-white sm:text-base">
            {siteConfig.name}
          </span>
        </NextLink>

        <div className="flex items-center gap-2 sm:gap-3">
          <NextLink
            className="hidden rounded-full px-4 py-2 text-sm font-medium text-white/80 transition hover:text-white sm:inline-flex"
            href="/about"
          >
            S&apos;informer
          </NextLink>
          <NextLink
            className="inline-flex rounded-full border border-cyan-400/60 px-4 py-2 text-sm font-semibold text-cyan-200 shadow-[inset_0_0_20px_rgba(24,213,255,0.08)] transition hover:border-cyan-300 hover:text-white"
            href="/login"
          >
            Se connecter
          </NextLink>
          <NextLink
            className="inline-flex rounded-full bg-[linear-gradient(135deg,#16d7ff_0%,#ff0a9a_100%)] px-4 py-2 text-sm font-semibold text-[#080b20] shadow-[0_10px_30px_rgba(255,10,154,0.35)] transition hover:scale-[1.01]"
            href="/signup"
          >
            Creer un compte
          </NextLink>
        </div>
      </div>
    </header>
  );
};
