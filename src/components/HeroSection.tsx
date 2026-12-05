import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Crown, Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  CASH_BARBER_URL,
  GOOGLE_RATING,
  HERO_MEDIA,
} from "../data/barbershopData";

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.45,
            delay,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  return (
    <section
      id="topo"
      className="relative -mt-[83px] min-h-[100dvh] flex flex-col justify-end md:justify-center pb-8 md:pb-12 pt-28 md:pt-32 overflow-hidden bg-[#090B09]"
    >
      {/* Background Photo Frame: Starts cleanly below sticky header so wall signage isn't clipped; feathered on left edge */}
      <div className="absolute top-[83px] inset-x-0 bottom-0 md:left-auto md:right-0 md:w-[68%] lg:w-[64%] overflow-hidden md:[mask-image:linear-gradient(to_right,transparent_0%,black_32%)]">
        {!imgError ? (
          <>
            <img
              src={HERO_MEDIA.imageSrc}
              alt={HERO_MEDIA.alt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-[68%_top] md:object-right brightness-[0.80] md:[mask-image:linear-gradient(to_right,transparent_0%,black_30%)] select-none"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[#090B09]/20"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#090B09]/90 to-transparent"
              aria-hidden="true"
            />
          </>
        ) : (
          <div
            className="w-full h-full bg-gradient-to-b from-[#090B09] via-[#064726] to-[#090B09]"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Mobile Gradient Overlay (balanced emerald brand tone + bottom matte black legibility scrim) */}
      <div
        className="pointer-events-none absolute inset-0 md:hidden bg-[linear-gradient(0deg,#090B09_0%,rgba(9,11,9,0.72)_20%,rgba(6,71,38,0.62)_42%,rgba(6,71,38,0.34)_64%,rgba(9,11,9,0.26)_100%)]"
        aria-hidden="true"
      />

      {/* Desktop Directional Gradient Overlay (left-to-right matte black + subtle emerald tint so left copy has 100% contrast and right photo stays bright) */}
      <div
        className="pointer-events-none hidden md:block absolute inset-0 bg-gradient-to-r from-[#090B09] via-[#090B09]/85 via-45% to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden md:block absolute inset-0 bg-[radial-gradient(ellipse_at_25%_65%,rgba(6,71,38,0.40),transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090B09] to-transparent"
        aria-hidden="true"
      />

      {/* Foreground Copy & Primary Conversion */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="max-w-2xl flex flex-col items-start">
          {/* Strictly 2-Line Two-Tone Condensed Headline */}
          <motion.h1
            {...fadeUp(0)}
            className="font-display text-[clamp(1.38rem,3.35vw,2.75rem)] leading-[1.15] font-bold uppercase tracking-[0.015em] text-[#F5F7F5]"
          >
            AQUI SEU VISUAL É COISA SÉRIA.
            <br />
            <span className="text-[#C59B6D]">SUA BARBEARIA POR ASSINATURA.</span>
          </motion.h1>

          {/* Concise Subtitle */}
          <motion.p
            {...fadeUp(0.08)}
            className="mt-3.5 sm:mt-4 text-[18px] text-[#F5F7F5]/85 leading-relaxed max-w-md"
          >
            Corte preciso, barba na navalha e hora marcada nos Bancários
          </motion.p>

          {/* Primary, Secondary & Google Reviews Cluster (aligned to identical outer edges, enlarged on desktop) */}
          <div className="mt-5 sm:mt-7 md:mt-8 w-full sm:w-fit md:w-[540px] lg:w-[580px] flex flex-col gap-3 md:gap-3.5">
            <motion.div
              {...fadeUp(0.16)}
              className="w-full flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:gap-4"
            >
              <a
                id="hero-primary-cta"
                href={CASH_BARBER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full sm:w-auto md:flex-1 min-h-[48px] md:min-h-[58px] px-7 md:px-8 py-3 md:py-4 rounded-xl bg-[#65D01E] text-[#090B09] font-bold text-sm sm:text-base md:text-[17px] inline-flex items-center justify-center gap-2.5 whitespace-nowrap hover:brightness-105 active:scale-[0.97] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F7F5]"
              >
                <span>Agende agora</span>
                <ArrowRight
                  className="w-5 h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#clube"
                className="w-full sm:w-auto md:flex-1 min-h-[48px] md:min-h-[58px] px-6 md:px-8 py-3 md:py-4 rounded-xl border border-[#C59B6D] bg-[#090B09]/70 text-[#F5F7F5] font-semibold text-sm sm:text-base md:text-[17px] inline-flex items-center justify-center gap-2.5 whitespace-nowrap hover:bg-[#C59B6D]/15 active:scale-[0.97] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65D01E]"
              >
                <Crown className="w-4 h-4 md:w-5 md:h-5 text-[#C59B6D] shrink-0" aria-hidden="true" />
                <span>Ver Planos do Clube</span>
              </a>
            </motion.div>

            {/* Clickable Google Reviews Bar (flush width matching CTA buttons) */}
            <motion.a
              {...fadeUp(0.24)}
              href={GOOGLE_RATING.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver avaliações da Barbearia Mr. Navalha no Google Reviews"
              className="group w-full min-h-[48px] md:min-h-[56px] px-5 md:px-7 py-3 md:py-3.5 rounded-xl bg-[#064726]/85 border border-[#C59B6D]/50 text-xs sm:text-sm md:text-base font-medium text-[#F5F7F5] inline-flex items-center justify-between gap-3 hover:border-[#C59B6D] hover:bg-[#064726] active:scale-[0.97] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65D01E]"
            >
              <span className="inline-flex items-center gap-2 md:gap-2.5 whitespace-nowrap">
                <Star
                  className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#C59B6D] fill-[#C59B6D] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  <strong className="font-bold tabular-nums">{GOOGLE_RATING.score}</strong>{" "}
                  no Google ({GOOGLE_RATING.reviewCount}) • Bancários
                </span>
              </span>
              <ArrowUpRight
                className="w-4 h-4 md:w-5 md:h-5 text-[#C59B6D] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
