import React, { useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  AVULSO_SERVICES,
  CASH_BARBER_URL,
  type ServiceCategory,
} from "../data/barbershopData";
import { filterServicesByCategory } from "../utils/barbershopLogic";

const CATEGORY_TABS: Array<{ id: ServiceCategory; label: string }> = [
  { id: "todos", label: "Todos" },
  { id: "cabelo", label: "Cabelo" },
  { id: "barba", label: "Barba" },
  { id: "especiais", label: "Kids & Pai & Filho" },
];

export function AvulsoServicesSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("todos");

  const visibleServices = filterServicesByCategory(
    AVULSO_SERVICES,
    selectedCategory
  );

  return (
    <section
      id="servicos"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#090B09]"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#C59B6D] mb-2">
              Atendimento Avulso · Hora Marcada
            </p>
            <h2 className="font-display text-[1.7rem] sm:text-4xl lg:text-[2.35rem] leading-[1.1] font-bold uppercase text-[#F5F7F5] [text-wrap:balance]">
              Prefere pagar por visita? Agende seu serviço avulso.
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar p-1 rounded-xl bg-[#111411] border border-[#C59B6D]/20 self-start md:self-auto md:shrink-0 max-w-full"
            role="tablist"
            aria-label="Filtrar serviços avulsos"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`min-h-[48px] px-4 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65D01E] ${
                    isActive
                      ? "bg-[#064726] text-[#F5F7F5] border border-[#C59B6D]/45"
                      : "text-[#F5F7F5]/70 hover:text-[#F5F7F5]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Interactive Service Strip */}
        <div
          className="rounded-2xl bg-[#111411] border border-[#C59B6D]/25 divide-y divide-[#C59B6D]/15 overflow-hidden"
          data-testid="avulso-services-list"
        >
          {visibleServices.map((service) => (
            <div
              key={service.id}
              className="p-5 sm:px-7 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#161A16] transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wide text-[#F5F7F5]">
                    {service.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F7F5]/60 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#C59B6D]" aria-hidden="true" />
                    {service.duration}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#F5F7F5]/75 max-w-2xl">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#C59B6D]/10 shrink-0">
                <span className="font-display text-xl sm:text-2xl font-bold text-[#C59B6D] tabular-nums whitespace-nowrap">
                  {service.priceFormatted}
                </span>

                <a
                  href={CASH_BARBER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Agendar ${service.name} online`}
                  className="min-h-[48px] px-5 rounded-xl border border-[#C59B6D]/50 bg-[#090B09] text-[#F5F7F5] font-semibold text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap hover:bg-[#65D01E] hover:border-[#65D01E] hover:text-[#090B09] active:scale-[0.97] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65D01E]"
                >
                  <span>Agendar</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
