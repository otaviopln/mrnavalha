import React from "react";
import {
  CalendarCheck,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import {
  BARBERSHOP_ADDRESS,
  CASH_BARBER_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_URL,
} from "../data/barbershopData";
import { MrNavalhaLogo } from "./MrNavalhaLogo";

export function LocationAndFooter() {
  return (
    <>
      <section
        id="localizacao"
        className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#090B09] border-t border-[#C59B6D]/15"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="rounded-3xl bg-gradient-to-br from-[#111411] via-[#0E1510] to-[#064726]/45 border border-[#C59B6D]/30 p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Address & Hours */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#C59B6D] mb-2">
                    Localização & Atendimento
                  </p>
                  <h2 className="font-display text-[1.7rem] sm:text-4xl lg:text-[2.35rem] leading-[1.1] font-bold uppercase text-[#F5F7F5] [text-wrap:balance]">
                    No coração dos Bancários, João Pessoa.
                  </h2>
                </div>

                <div className="flex items-start gap-3.5 text-[#F5F7F5]/90">
                  <MapPin
                    className="w-5 h-5 text-[#C59B6D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-base text-[#F5F7F5]">
                      {BARBERSHOP_ADDRESS.street}
                    </p>
                    <p className="text-sm text-[#F5F7F5]/75">
                      {BARBERSHOP_ADDRESS.district}
                    </p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="rounded-2xl bg-[#090B09]/70 border border-[#C59B6D]/20 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C59B6D] mb-3.5">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    <span>Horário de Funcionamento</span>
                  </div>
                  <dl className="space-y-2.5 text-sm">
                    {BARBERSHOP_ADDRESS.hours.map((row) => (
                      <div
                        key={row.days}
                        className="flex items-center justify-between gap-4 border-b border-[#C59B6D]/10 last:border-b-0 pb-2 last:pb-0"
                      >
                        <dt className="text-[#F5F7F5]/80">{row.days}</dt>
                        <dd className="font-semibold text-[#F5F7F5] tabular-nums">
                          {row.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Action Buttons Column */}
              <div className="lg:col-span-5 flex flex-col gap-3.5 lg:pt-4">
                <a
                  href={CASH_BARBER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-[#65D01E] text-[#090B09] font-bold text-base inline-flex items-center justify-center gap-2.5 hover:brightness-105 active:scale-[0.97] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F7F5]"
                >
                  <CalendarCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Agendar Horário Online</span>
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] px-6 py-3.5 rounded-xl border border-[#C59B6D] bg-[#090B09]/85 text-[#F5F7F5] font-semibold text-base inline-flex items-center justify-center gap-2.5 hover:bg-[#C59B6D]/15 active:scale-[0.97] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65D01E]"
                >
                  <MessageCircle
                    className="w-5 h-5 text-[#65D01E] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Falar no WhatsApp</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <a
                    href={BARBERSHOP_ADDRESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-4 rounded-xl border border-[#C59B6D]/25 bg-[#111411] text-[#F5F7F5]/90 text-sm font-medium inline-flex items-center justify-center gap-2 hover:border-[#C59B6D] active:scale-[0.97] transition-transform"
                  >
                    <Navigation className="w-4 h-4 text-[#C59B6D]" aria-hidden="true" />
                    <span>Como Chegar</span>
                  </a>

                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-4 rounded-xl border border-[#C59B6D]/25 bg-[#111411] text-[#F5F7F5]/90 text-sm font-medium inline-flex items-center justify-center gap-2 hover:border-[#C59B6D] active:scale-[0.97] transition-transform"
                  >
                    <Instagram className="w-4 h-4 text-[#C59B6D]" aria-hidden="true" />
                    <span>{INSTAGRAM_HANDLE}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer with Full Crossed-Razors Emblem */}
      <footer className="bg-[#064726]/30 border-t border-[#C59B6D]/20 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-6">
          <a
            href="#topo"
            aria-label="Voltar ao topo - Barbearia Mr. Navalha"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65D01E] rounded-xl"
          >
            <MrNavalhaLogo variant="emblem" pinCutoutColor="#091B11" />
          </a>

          <nav
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#F5F7F5]/80"
            aria-label="Links do rodapé"
          >
            <a href="#clube" className="hover:text-[#C59B6D] transition-colors py-1">
              Clube do Mister
            </a>
            <a href="#servicos" className="hover:text-[#C59B6D] transition-colors py-1">
              Serviços
            </a>
            <a href="#galeria" className="hover:text-[#C59B6D] transition-colors py-1">
              Galeria
            </a>
            <a href="#localizacao" className="hover:text-[#C59B6D] transition-colors py-1">
              Localização
            </a>
          </nav>

          <div className="space-y-1 text-xs text-[#F5F7F5]/60">
            <p>{BARBERSHOP_ADDRESS.full}</p>
            <p>© {new Date().getFullYear()} Barbearia Mr. Navalha · {INSTAGRAM_HANDLE}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
