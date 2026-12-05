import {
  AVULSO_SERVICES,
  CASH_BARBER_URL,
  WHATSAPP_NUMBER,
  type AvulsoService,
  type ServiceCategory,
  type SubscriptionPlan,
} from "../data/barbershopData";

export interface PlanSavingsSummary {
  planId: SubscriptionPlan["id"];
  visitsPerMonth: number;
  avulsoTotalCents: number;
  planPriceCents: number;
  savingsCents: number;
  savingsPercent: number;
  isWorthIt: boolean;
  formattedSavings: string;
  formattedAvulsoTotal: string;
}

export function formatBRLFromCents(cents: number): string {
  const absolute = Math.abs(Math.round(cents));
  const reais = Math.floor(absolute / 100);
  const centavos = String(absolute % 100).padStart(2, "0");
  const reaisWithThousands = reais
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${cents < 0 ? "-" : ""}R$ ${reaisWithThousands},${centavos}`;
}

export function calculatePlanSavings(
  plan: SubscriptionPlan,
  visitsPerMonth: number
): PlanSavingsSummary {
  const safeVisits = Math.max(1, Math.min(12, Math.round(visitsPerMonth)));
  const avulsoTotalCents = plan.equivalentAvulsoCents * safeVisits;
  const savingsCents = avulsoTotalCents - plan.priceCents;
  const isWorthIt = savingsCents > 0;
  const savingsPercent =
    avulsoTotalCents > 0 && isWorthIt
      ? Math.round((savingsCents / avulsoTotalCents) * 100)
      : 0;

  return {
    planId: plan.id,
    visitsPerMonth: safeVisits,
    avulsoTotalCents,
    planPriceCents: plan.priceCents,
    savingsCents,
    savingsPercent,
    isWorthIt,
    formattedSavings: formatBRLFromCents(Math.max(0, savingsCents)),
    formattedAvulsoTotal: formatBRLFromCents(avulsoTotalCents),
  };
}

export function filterServicesByCategory(
  services: AvulsoService[] = AVULSO_SERVICES,
  category: ServiceCategory = "todos"
): AvulsoService[] {
  if (category === "todos") {
    return services;
  }
  return services.filter((service) => service.category === category);
}

export function clampCarouselIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, Math.round(index)));
}

export function buildCashBarberBookingUrl(): string {
  return CASH_BARBER_URL;
}

export function buildWhatsAppInquiryUrl(subject?: string): string {
  const baseMessage = subject
    ? `Olá! Vim pelo site da Barbearia Mr. Navalha e tenho interesse em: ${subject}.`
    : "Olá! Vim pelo site da Barbearia Mr. Navalha e gostaria de agendar um horário.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(baseMessage)}`;
}

export function isHeroCtaHidden(
  ctaBottomPx: number,
  headerHeightPx: number = 83
): boolean {
  return ctaBottomPx <= headerHeightPx;
}
