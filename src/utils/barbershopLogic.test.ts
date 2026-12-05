import test from "node:test";
import assert from "node:assert/strict";
import { AVULSO_SERVICES, SUBSCRIPTION_PLANS } from "../data/barbershopData";
import {
  buildCashBarberBookingUrl,
  buildWhatsAppInquiryUrl,
  calculatePlanSavings,
  clampCarouselIndex,
  filterServicesByCategory,
  formatBRLFromCents,
  isHeroCtaHidden,
} from "./barbershopLogic";

test("formatBRLFromCents formats standard Brazilian currency values", () => {
  assert.equal(formatBRLFromCents(7290), "R$ 72,90");
  assert.equal(formatBRLFromCents(12490), "R$ 124,90");
  assert.equal(formatBRLFromCents(4500), "R$ 45,00");
  assert.equal(formatBRLFromCents(0), "R$ 0,00");
});

test("calculatePlanSavings computes accurate savings for Plano Combo across visit frequencies", () => {
  const combo = SUBSCRIPTION_PLANS.find((p) => p.id === "combo")!;
  // 2x per month: 2 * R$ 85,00 = R$ 170,00 vs R$ 124,90 => R$ 45,10 saved
  const twoVisits = calculatePlanSavings(combo, 2);
  assert.equal(twoVisits.avulsoTotalCents, 17000);
  assert.equal(twoVisits.savingsCents, 4510);
  assert.equal(twoVisits.isWorthIt, true);
  assert.equal(twoVisits.formattedSavings, "R$ 45,10");
  assert.equal(twoVisits.savingsPercent, 27);

  // 4x per month: 4 * R$ 85,00 = R$ 340,00 vs R$ 124,90 => R$ 215,10 saved
  const fourVisits = calculatePlanSavings(combo, 4);
  assert.equal(fourVisits.avulsoTotalCents, 34000);
  assert.equal(fourVisits.savingsCents, 21510);
  assert.equal(fourVisits.formattedSavings, "R$ 215,10");
});

test("calculatePlanSavings handles 1 visit safely without negative formatted savings", () => {
  const corte = SUBSCRIPTION_PLANS.find((p) => p.id === "corte")!;
  const oneVisit = calculatePlanSavings(corte, 1);
  assert.equal(oneVisit.isWorthIt, false);
  assert.equal(oneVisit.formattedSavings, "R$ 0,00");
  assert.equal(oneVisit.savingsPercent, 0);
});

test("filterServicesByCategory returns accurate service subsets", () => {
  assert.equal(filterServicesByCategory(AVULSO_SERVICES, "todos").length, 4);
  assert.equal(filterServicesByCategory(AVULSO_SERVICES, "cabelo").length, 1);
  assert.equal(filterServicesByCategory(AVULSO_SERVICES, "barba").length, 1);
  assert.equal(filterServicesByCategory(AVULSO_SERVICES, "especiais").length, 2);
});

test("clampCarouselIndex keeps index within bounds", () => {
  assert.equal(clampCarouselIndex(-1, 3), 0);
  assert.equal(clampCarouselIndex(1, 3), 1);
  assert.equal(clampCarouselIndex(5, 3), 2);
  assert.equal(clampCarouselIndex(2, 0), 0);
});

test("booking URL helpers generate valid Cash Barber and WhatsApp links", () => {
  assert.equal(
    buildCashBarberBookingUrl(),
    "https://cashbarber.com.br/mrnavalha/login"
  );
  const waUrl = buildWhatsAppInquiryUrl("Plano Combo");
  assert.match(waUrl, /^https:\/\/wa\.me\/5583987729971\?text=/);
  assert.match(waUrl, /Plano%20Combo/);
});

test("isHeroCtaHidden returns true only once Hero CTA scrolls past sticky header", () => {
  assert.equal(isHeroCtaHidden(680, 83), false);
  assert.equal(isHeroCtaHidden(84, 83), false);
  assert.equal(isHeroCtaHidden(83, 83), true);
  assert.equal(isHeroCtaHidden(-120, 83), true);
});
