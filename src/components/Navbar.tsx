import React, { useEffect, useState } from "react";
import { Menu, X, CalendarCheck, MessageCircle } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MrNavalhaLogo } from "./MrNavalhaLogo";
import { CASH_BARBER_URL, WHATSAPP_URL } from "../data/barbershopData";
import { isHeroCtaHidden } from "../utils/barbershopLogic";

const NAV_LINKS = [
  { label: "Clube do Mister", href: "#clube" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Localização", href: "#localizacao" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      const heroCtaEl = document.getElementById("hero-primary-cta");
      if (heroCtaEl) {
        const headerEl = document.querySelector("header");
        const headerBottom = headerEl ? headerEl.getBoundingClientRect().bottom : 83;
        setScrolledPastHero(
          isHeroCtaHidden(heroCtaEl.getBoundingClientRect().bottom, headerBottom)
        );
        return;
      }

      const heroEl = document.getElementById("topo");
      const threshold = heroEl ? Math.max(320, heroEl.offsetHeight - 100) : 520;
      setScrolledPastHero(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#090B09]/88 backdrop-blur-md border-b border-[#C59B6D]/20">
      {/* Subtle emerald top accent line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#064726] via-[#C59B6D]/60 to-[#064726]" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#topo"
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65D01E] rounded-md"
          aria-label="Barbearia Mr. Navalha - Início"
        >
          <MrNavalhaLogo variant="navbar" pinCutoutColor="#090B09" />
        </a>

        {/* Zone 2: Desktop Links */}
        <nav
          className="hidden md:flex items-center gap-7 lg:gap-9"
          aria-label="Navegação principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 text-[15px] font-medium text-[#F5F7F5]/85 hover:text-[#F5F7F5] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-1 after:h-[1.5px] after:w-0 after:bg-[#C59B6D] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65D01E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Desktop CTA always visible; Mobile CTA reveals only once Hero green CTA scrolls out of view */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CASH_BARBER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`min-h-[48px] px-3.5 sm:px-6 rounded-full text-[13px] sm:text-[15px] items-center justify-center gap-2 whitespace-nowrap shrink-0 active:scale-[0.97] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65D01E] ${
              scrolledPastHero
                ? "inline-flex bg-[#65D01E] text-[#090B09] font-bold border border-[#65D01E] hover:brightness-105"
                : "hidden md:inline-flex bg-[#090B09]/60 border border-[#C59B6D]/60 text-[#F5F7F5] font-semibold hover:border-[#65D01E]"
            }`}
          >
            <CalendarCheck
              className={`hidden sm:inline-block w-4 h-4 shrink-0 ${
                scrolledPastHero ? "text-[#090B09]" : "text-[#C59B6D]"
              }`}
              aria-hidden="true"
            />
            <span>Agende agora</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl border border-[#C59B6D]/25 bg-[#111411] text-[#F5F7F5] hover:border-[#C59B6D]/60 active:scale-[0.97] transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65D01E]"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Menu mobile"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#C59B6D]/20 bg-[#090B09]/98 px-4 py-4 space-y-1.5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="min-h-[48px] px-4 rounded-xl flex items-center justify-between text-base font-medium text-[#F5F7F5] hover:bg-[#064726]/40 active:scale-[0.98] transition-transform"
              >
                <span>{link.label}</span>
                <span className="text-[#C59B6D] text-xs uppercase tracking-wider">
                  Ir
                </span>
              </a>
            ))}
            <div className="pt-2 border-t border-[#C59B6D]/15">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="min-h-[48px] px-4 rounded-xl border border-[#C59B6D]/35 bg-[#111411] text-[#F5F7F5] font-medium text-sm flex items-center justify-center gap-2 active:scale-[0.97] transition-transform"
              >
                <MessageCircle className="w-4 h-4 text-[#C59B6D]" aria-hidden="true" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
