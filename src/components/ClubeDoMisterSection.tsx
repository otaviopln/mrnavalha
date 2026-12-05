import React, { useRef, useState } from "react";
import { ArrowRight, Check, Crown, Sparkles } from "lucide-react";
import {
  CASH_BARBER_URL,
  SUBSCRIPTION_PLANS,
  type SubscriptionPlan,
} from "../data/barbershopData";
import {
  calculatePlanSavings,
  clampCarouselIndex,
} from "../utils/barbershopLogic";

const VISIT_FREQUENCIES = [
  { value: 2, label: "2x ao mês" },
  { value: 3, label: "3x ao mês" },
  { value: 4, label: "4x ao mês" },
];

export function ClubeDoMisterSection() {
  const [visitsPerMonth, setVisitsPerMonth] = useState<number>(3);
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  const handleCarouselScroll = () => {
    const container = carouselRef.current;
    if (!container) return;

    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let smallestDistance = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(containerCenter - cardCenter);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closestIndex = idx;
      }
    });

    const clamped = clampCarouselIndex(closestIndex, SUBSCRIPTION_PLANS.length);
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  const scrollToPlan = (index: number) => {
    const clamped = clampCarouselIndex(index, SUBSCRIPTION_PLANS.length);
    setActiveIndex(clamped);
    const targetCard = cardRefs.current[clamped];
    if (targetCard) {
      targetCard.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  return (
    <section
      id="clube"
      className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#090B09]"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Featured Emerald-to-Black Gradient Container with Lime Dashed Accent */}
        <div className="relative rounded-3xl overflow-hidden border border-dashed border-[#65D01E]/35 bg-gradient-to-b from-[#064726]/85 via-[#072315] to-[#090B09] p-5 sm:p-9 lg:p-11">
          {/* Halftone dot pattern inspired by editorial barbershop posters */}
          <div
            className="pointer-events-none absolute inset-0 bg-halftone-emerald opacity-45"
            aria-hidden="true"
          />

          <div className="relative z-10">
            {/* Section Header */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8 sm:mb-10">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#C59B6D] mb-2">
                  Clube do Mister · Assinatura Mensal
                </p>
                <h2 className="font-display text-[1.7rem] sm:text-4xl lg:text-[2.45rem] leading-[1.1] font-bold uppercase text-[#F5F7F5] [text-wrap:balance]">
                  Cabelo e barba sempre alinhados o mês inteiro.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#F5F7F5]/80 leading-relaxed max-w-xl">
                  Escolha seu plano, pague um valor fixo mensal e agende quantas vezes
                  quiser sem taxa extra.
                </p>
              </div>

              {/* Savings Simulator Frequency Control */}
              <div className="shrink-0">
                <p className="text-xs font-medium text-[#F5F7F5]/75 mb-2">
                  Simule sua economia indo à barbearia:
                </p>
                <div
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#090B09]/85 border border-[#C59B6D]/30"
                  role="group"
                  aria-label="Frequência mensal de visitas"
                >
                  {VISIT_FREQUENCIES.map((freq) => {
                    const isSelected = visitsPerMonth === freq.value;
                    return (
                      <button
                        key={freq.value}
                        type="button"
                        onClick={() => setVisitsPerMonth(freq.value)}
                        aria-pressed={isSelected}
                        className={`min-h-[48px] px-3.5 sm:px-4 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65D01E] ${
                          isSelected
                            ? "bg-[#65D01E] text-[#090B09]"
                            : "text-[#F5F7F5]/80 hover:text-[#F5F7F5]"
                        }`}
                      >
                        {freq.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile Horizontal Snap Carousel / Desktop 3-Column Grid */}
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              data-testid="clube-plans-container"
              className="-mx-5 px-5 sm:-mx-10 sm:px-10 md:mx-0 md:px-0 flex md:grid md:grid-cols-3 gap-3.5 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-5 no-scrollbar pb-2 md:pb-0 items-stretch"
            >
              {SUBSCRIPTION_PLANS.map((plan: SubscriptionPlan, index: number) => {
                const savings = calculatePlanSavings(plan, visitsPerMonth);
                const isCombo = plan.featured;

                return (
                  <article
                    key={plan.id}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    className={`w-[78vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-center rounded-2xl p-5 sm:p-7 flex flex-col justify-between transition-transform ${
                      isCombo
                        ? "relative bg-gradient-to-b from-[#064726]/95 via-[#0E1E14] to-[#111411] border border-[#C59B6D] shadow-[0_0_32px_rgba(197,155,109,0.16)] md:-translate-y-2"
                        : "bg-[#111411]/95 border border-[#C59B6D]/25"
                    }`}
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#F5F7F5]">
                          {plan.name}
                        </h3>
                        {plan.badge && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#65D01E] text-[#090B09] text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0">
                            <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                            {plan.badge}
                          </span>
                        )}
                      </div>

                      {/* Price */}
                      <div className="flex items-baseline gap-1.5 mb-2">
                        <span className="font-display text-3xl sm:text-[2.35rem] font-bold text-[#F5F7F5] tabular-nums leading-none">
                          {plan.priceFormatted}
                        </span>
                        <span className="text-sm font-medium text-[#C59B6D]">
                          {plan.period}
                        </span>
                      </div>

                      {/* Dynamic Savings Readout */}
                      <p
                        data-testid={`plan-savings-${plan.id}`}
                        className="text-xs font-medium text-[#C59B6D] tabular-nums mb-4 min-h-[1.25rem]"
                      >
                        {savings.isWorthIt ? (
                          <span className="inline-flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            Economia de {savings.formattedSavings}/mês ({savings.savingsPercent}% off)
                          </span>
                        ) : (
                          <span>Equivale a menos de 2 avulsos ({savings.formattedAvulsoTotal})</span>
                        )}
                      </p>

                      <p className="text-sm text-[#F5F7F5]/80 leading-relaxed mb-6">
                        {plan.description}
                      </p>

                      {/* Highlights */}
                      <ul className="space-y-3 mb-8 border-t border-[#C59B6D]/15 pt-5">
                        {plan.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#F5F7F5]/90"
                          >
                            <Check
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                isCombo ? "text-[#65D01E]" : "text-[#C59B6D]"
                              }`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Direct Subscription CTA */}
                    <a
                      href={CASH_BARBER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group w-full min-h-[50px] px-5 py-3 rounded-xl font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 whitespace-nowrap active:scale-[0.97] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65D01E] ${
                        isCombo
                          ? "bg-[#65D01E] text-[#090B09] hover:brightness-105"
                          : "bg-[#171C17] border border-[#C59B6D]/45 text-[#F5F7F5] hover:bg-[#65D01E] hover:border-[#65D01E] hover:text-[#090B09]"
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </article>
                );
              })}
            </div>

            {/* Mobile Carousel Pagination Dots */}
            <div
              className="flex md:hidden items-center justify-center gap-1 mt-4"
              aria-label="Navegação dos planos"
            >
              {SUBSCRIPTION_PLANS.map((plan, index) => {
                const isActive = activeIndex === index;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => scrollToPlan(index)}
                    aria-label={`Ver ${plan.name}`}
                    aria-current={isActive ? "true" : undefined}
                    className="min-h-[48px] min-w-[44px] inline-flex items-center justify-center active:scale-[0.95] transition-transform"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-200 ${
                        isActive
                          ? "w-7 bg-[#65D01E]"
                          : "w-2 bg-[#C59B6D]/40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
