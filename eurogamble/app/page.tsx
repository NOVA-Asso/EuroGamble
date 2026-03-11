import NextLink from "next/link";

import {
  BonusSparkIcon,
  LiveChartIcon,
  ShieldLockIcon,
} from "@/components/icons";

const featuredOdds = [
  {
    country: "Autriche",
    song: "Tanzschein",
    link: "https://youtu.be/IPvJbGy5_o0",
    code: "AT",
    accent: "from-[#ff6f91] to-[#ff2d74]",
  },
  {
    country: "France",
    link: "https://youtu.be/f1RDzzLzFBs",
    song: "Regarde",
    code: "FR",
    accent: "from-[#68d6ff] to-[#3264ff]",
  },
  {
    country: "Italie",
    song: "Per sempre sì",
    link: "https://youtu.be/IJ6punBGiUA",
    code: "IT",
    accent: "from-[#31cf9a] to-[#128a62]",
  },
];

const highlights = [
  {
    title: "Classement collectif",
    description:
      "Comparez vos pronostics avec vos amis et grimpez dans le classement pour prouver que vous etes le meilleur fan de l'Eurovision.",
    icon: LiveChartIcon,
    tone: "text-[#18d5ff]",
  },
  {
    title: "Compte individuel",
    description:
      "Votre compte personnel vous permet de suivre vos pronostics et de créer des parties privees avec vos amis pour parier ensemble sur cette edition historique de l'Eurovision.",
    icon: ShieldLockIcon,
    tone: "text-[#ff0a9a]",
  },
  {
    title: "70 Ans",
    description:
      "Celebrez le 70eme anniversaire de l'Eurovision avec une experience de paris en ligne inedite, inspiree de l'emotion et de la passion qui font le succes de ce concours legendaire.",
    icon: BonusSparkIcon,
    tone: "text-[#ff355d]",
  },
];

const community = ["EL", "MA", "NO"];

export default function Home() {
  return (
    <section className="relative mx-auto flex w-full max-w-7xl flex-col gap-12 pb-10 pt-4 sm:gap-16 sm:pt-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] overflow-hidden rounded-[40px]">
        <div className="absolute left-[-8%] top-16 h-64 w-64 rounded-full bg-cyan-400/16 blur-3xl" />
        <div className="absolute right-[-6%] top-0 h-72 w-72 rounded-full bg-fuchsia-500/16 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(24,213,255,0.18),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(255,10,154,0.16),transparent_22%),linear-gradient(180deg,rgba(6,12,36,0.95),rgba(2,6,24,0.98))]" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(340px,0.9fr)] lg:items-center">
        <div className="max-w-2xl py-6 sm:py-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/55 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(24,213,255,0.8)]" />
            70eme anniversaire - Vienna 2026
          </div>

          <h1 className="mt-8 text-5xl font-bold leading-none tracking-[-0.06em] text-white sm:text-6xl lg:text-[5.5rem]">
            <span className="bg-[linear-gradient(180deg,#65dcff_0%,#1ebfff_100%)] bg-clip-text text-transparent">
              Euro
            </span>
            <span className="bg-[linear-gradient(180deg,#ff4db4_0%,#ff0a9a_100%)] bg-clip-text text-transparent">
              Gamble
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-white/62 sm:text-xl">
            {
              "Vivez l'emotion de l'Eurovision comme jamais auparavant. Pariez sur le classement de vos artistes préférés, défiez vos amis et célébrez le 70eme anniversaire de ce concours légendaire avec une experience de paris en ligne inédite, inspirée de l'emotion et de la passion qui font le succès de l'Eurovision."
            }
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <NextLink
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#17d8ff_0%,#ff0a9a_100%)] px-7 text-base font-semibold text-[#060a1d] shadow-[0_18px_40px_rgba(255,10,154,0.28)] transition hover:translate-y-[-1px]"
              href="/signup"
            >
              Creer un compte
            </NextLink>
            <NextLink
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/16 bg-white/[0.02] px-7 text-base font-semibold text-white/84 shadow-[inset_0_0_30px_rgba(255,255,255,0.03)] transition hover:border-white/26 hover:bg-white/[0.04]"
              href="/login"
            >
              Se connecter
            </NextLink>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-white/55">
            <div className="flex -space-x-2">
              {community.map((member, index) => (
                <div
                  key={member}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#03102b] bg-[linear-gradient(135deg,#ffe2be_0%,#b58a72_100%)] text-xs font-bold text-[#081020]"
                  style={{ zIndex: community.length - index }}
                >
                  {member}
                </div>
              ))}
            </div>
            <p className="max-w-sm leading-6">
              <span className="font-semibold text-cyan-300">
                {"Vos amis sont peut-être déjà là"}
              </span>{" "}
              {"rejoignez-les et comparez vos pronostics dès aujourd'hui."}
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-x-8 top-10 -z-10 h-52 rounded-full bg-cyan-400/18 blur-3xl" />
          <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(18,35,67,0.78),rgba(11,20,45,0.88))] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-xl font-semibold text-white">
                  Favoris de cette édition
                </p>
              </div>
              <div className="text-cyan-300">
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M6 15L10.5 10.5L13.5 13.5L18 9"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M14 9H18V13"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              {featuredOdds.map((entry) => (
                <div
                  key={entry.country}
                  className="flex items-center justify-between gap-4 rounded-[22px] border border-white/8 bg-white/[0.045] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${entry.accent} text-sm font-bold text-white shadow-lg`}
                    >
                      {entry.code}
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        {entry.country}
                      </p>
                      <a
                        className="mt-1 inline-flex text-sm text-white/35 transition hover:text-cyan-300"
                        href={entry.link}
                        rel="noreferrer"
                        target="_blank"
                      >
                        {entry.song}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {highlights.map((item) => {
          const Icon = item.icon;

          return (
            <article
              key={item.title}
              className="rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(7,11,33,0.92),rgba(4,8,27,0.94))] px-6 py-7 shadow-[0_20px_50px_rgba(0,0,0,0.24)]"
            >
              <div
                className={`mb-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.03] ${item.tone}`}
              >
                <Icon size={22} />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-white">
                {item.title}
              </h2>
              <p className="mt-3 max-w-sm text-base leading-7 text-white/46">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
