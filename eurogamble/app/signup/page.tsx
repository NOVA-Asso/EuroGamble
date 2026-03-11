"use client";

import { FormEvent, useState } from "react";
import NextLink from "next/link";

const securityRules = [
  "10 caracteres minimum",
  "1 lettre majuscule",
  "1 lettre minuscule",
  "1 chiffre",
];

export default function SignupPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative mx-auto flex w-full max-w-7xl flex-col gap-10 pb-10 pt-4 sm:gap-14 sm:pt-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] overflow-hidden rounded-[40px]">
        <div className="absolute left-[-8%] top-12 h-64 w-64 rounded-full bg-cyan-400/16 blur-3xl" />
        <div className="absolute right-[-6%] top-4 h-72 w-72 rounded-full bg-fuchsia-500/16 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(24,213,255,0.18),transparent_28%),radial-gradient(circle_at_82%_10%,rgba(255,10,154,0.16),transparent_22%),linear-gradient(180deg,rgba(6,12,36,0.95),rgba(2,6,24,0.98))]" />
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(380px,0.88fr)] lg:items-start">
        <div className="max-w-2xl py-6 sm:py-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/55 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(24,213,255,0.8)]" />
            Acces prive - Saison Eurovision 2026
          </div>

          <h1 className="mt-8 text-5xl font-bold leading-none tracking-[-0.06em] text-white sm:text-6xl lg:text-[5rem]">
            <span className="bg-[linear-gradient(180deg,#65dcff_0%,#1ebfff_100%)] bg-clip-text text-transparent">
              Creez
            </span>{" "}
            <span className="bg-[linear-gradient(180deg,#ff4db4_0%,#ff0a9a_100%)] bg-clip-text text-transparent">
              votre espace
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-white/62 sm:text-xl">
            {
              "Activez votre profil, enregistrez vos pronostics et retrouvez vos amis pour parier ensemble sur les performances, le televote et le classement final."
            }
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(7,11,33,0.92),rgba(4,8,27,0.94))] px-5 py-5 shadow-[0_20px_50px_rgba(0,0,0,0.24)]">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300/80">
                Acces rapide
              </p>
              <p className="mt-3 text-2xl font-semibold text-white">
                3 champs seulement
              </p>
              <p className="mt-3 text-sm leading-6 text-white/45">
                {
                  "Un email, un pseudo, un mot de passe robuste et vous etes pret a rejoindre la competition."
                }
              </p>
            </div>

            <div className="rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,rgba(7,11,33,0.92),rgba(4,8,27,0.94))] px-5 py-5 shadow-[0_20px_50px_rgba(0,0,0,0.24)]">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-fuchsia-300/80">
                Securite simple
              </p>
              <ul className="mt-4 space-y-3 text-sm text-white/50">
                {securityRules.map((rule) => (
                  <li key={rule} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-cyan-300" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-white/55">
            <p className="max-w-md leading-6">
              <span className="font-semibold text-cyan-300">
                {"Deja membre ?"}
              </span>{" "}
              {
                "Connectez-vous pour retrouver vos parties privees et vos favoris de la semaine."
              }
            </p>
            <NextLink
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/14 bg-white/[0.03] px-5 text-sm font-semibold text-white/80 transition hover:border-white/24 hover:text-white"
              href="/login"
            >
              Se connecter
            </NextLink>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-x-10 top-12 -z-10 h-56 rounded-full bg-cyan-400/16 blur-3xl" />
          <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(18,35,67,0.78),rgba(11,20,45,0.88))] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-7">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xl font-semibold text-white">
                  Creer un compte
                </p>
                <p className="mt-1 text-sm text-white/40">
                  {
                    "Saisissez vos informations pour reserver votre profil joueur."
                  }
                </p>
              </div>
              <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">
                Etape 1
              </div>
            </div>

            <form noValidate className="space-y-4" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/72">
                  Email
                </span>
                <input
                  required
                  autoComplete="email"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/25 focus:border-cyan-300/70 focus:bg-white/[0.06]"
                  name="email"
                  placeholder="vous@exemple.com"
                  type="email"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/72">
                  Pseudo
                </span>
                <input
                  required
                  autoComplete="username"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/25 focus:border-cyan-300/70 focus:bg-white/[0.06]"
                  maxLength={18}
                  minLength={3}
                  name="username"
                  pattern="[A-Za-z0-9_-]{3,18}"
                  placeholder="VotrePseudo"
                  type="text"
                />
                <p className="mt-2 text-xs leading-5 text-white/35">
                  {
                    "3 a 18 caracteres, lettres, chiffres, tirets et underscores uniquement."
                  }
                </p>
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/72">
                  Mot de passe
                </span>
                <input
                  required
                  autoComplete="new-password"
                  className="h-14 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 text-white outline-none transition placeholder:text-white/25 focus:border-cyan-300/70 focus:bg-white/[0.06]"
                  minLength={10}
                  name="password"
                  pattern="(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{10,}"
                  placeholder="Au moins 10 caracteres"
                  type="password"
                />
                <p className="mt-2 text-xs leading-5 text-white/35">
                  {
                    "Doit contenir au minimum une majuscule, une minuscule et un chiffre."
                  }
                </p>
              </label>

              <button
                className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,#17d8ff_0%,#ff0a9a_100%)] px-7 text-base font-semibold text-[#060a1d] shadow-[0_18px_40px_rgba(255,10,154,0.28)] transition hover:translate-y-[-1px]"
                type="submit"
              >
                Continuer
              </button>
            </form>

            {submitted ? (
              <div className="mt-5 rounded-[22px] border border-cyan-400/20 bg-cyan-400/8 px-4 py-4 text-sm leading-6 text-cyan-100">
                {
                  "Votre profil est pret a etre active. La prochaine etape consistera a confirmer votre email avant de rejoindre vos amis."
                }
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
