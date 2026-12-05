export const CASH_BARBER_URL = "https://cashbarber.com.br/mrnavalha/login";
export const WHATSAPP_NUMBER = "5583987729971";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Vim pelo site da Barbearia Mr. Navalha e gostaria de mais informações."
)}`;
export const INSTAGRAM_HANDLE = "@mr.navalhajp";
export const INSTAGRAM_URL = "https://www.instagram.com/mr.navalhajp/";
export const GOOGLE_RATING = {
  score: "4.9",
  reviewCount: "+150 avaliações",
  neighborhood: "Bancários, João Pessoa",
  reviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Barbearia+Mr.+Navalha,+Rua+Rosa+Lima+dos+Santos,+125,+Banc%C3%A1rios,+Jo%C3%A3o+Pessoa+-+PB",
};

export const BARBERSHOP_ADDRESS = {
  full: "Rua Rosa Lima dos Santos, 125, Sala 1 - Bancários, João Pessoa - PB",
  street: "Rua Rosa Lima dos Santos, 125, Sala 1",
  district: "Bancários, João Pessoa - PB",
  hours: [
    { days: "Segunda a Sexta", time: "09h00 às 20h00" },
    { days: "Sábado", time: "08h30 às 18h00" },
    { days: "Domingo", time: "Fechado" },
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Rosa+Lima+dos+Santos,+125,+Bancários,+João+Pessoa+-+PB",
};

export interface SubscriptionPlan {
  id: "corte" | "combo" | "barba";
  name: string;
  badge?: string;
  priceCents: number;
  priceFormatted: string;
  period: string;
  description: string;
  highlights: string[];
  featured: boolean;
  equivalentAvulsoCents: number;
  ctaLabel: string;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "corte",
    name: "Plano Corte",
    priceCents: 7290,
    priceFormatted: "R$ 72,90",
    period: "/mês",
    description: "Cortes ilimitados durante o mês com agendamento prioritário.",
    highlights: [
      "Cortes ilimitados de segunda a sábado",
      "Agendamento online em segundos",
      "Lavagem e finalização inclusas",
    ],
    featured: false,
    equivalentAvulsoCents: 4500,
    ctaLabel: "Assinar Plano Corte",
  },
  {
    id: "combo",
    name: "Plano Combo",
    badge: "MAIS ESCOLHIDO",
    priceCents: 12490,
    priceFormatted: "R$ 124,90",
    period: "/mês",
    description: "Corte + Barba completos o mês inteiro com economia máxima.",
    highlights: [
      "Corte e barba ilimitados no mês",
      "Toalha quente e acabamento na navalha",
      "Prioridade máxima nos horários nobres",
    ],
    featured: true,
    equivalentAvulsoCents: 8500,
    ctaLabel: "Assinar Plano Combo",
  },
  {
    id: "barba",
    name: "Plano Barba",
    priceCents: 7290,
    priceFormatted: "R$ 72,90",
    period: "/mês",
    description: "Barba sempre alinhada com toalha quente e acabamento na navalha.",
    highlights: [
      "Barba completa ilimitada no mês",
      "Ritual de toalha quente e óleo hidratante",
      "Zero fila com horário marcado",
    ],
    featured: false,
    equivalentAvulsoCents: 4000,
    ctaLabel: "Assinar Plano Barba",
  },
];

export type ServiceCategory = "todos" | "cabelo" | "barba" | "especiais";

export interface AvulsoService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, "todos">;
  priceCents: number;
  priceFormatted: string;
  duration: string;
  description: string;
}

export const AVULSO_SERVICES: AvulsoService[] = [
  {
    id: "corte-masculino",
    name: "Corte Masculino",
    category: "cabelo",
    priceCents: 4500,
    priceFormatted: "R$ 45,00",
    duration: "40 min",
    description: "Degradê, social ou tesoura com visagismo, lavagem e finalização.",
  },
  {
    id: "barba-navalhada",
    name: "Barba Navalhada",
    category: "barba",
    priceCents: 4000,
    priceFormatted: "R$ 40,00",
    duration: "30 min",
    description: "Modelagem precisa, ritual de toalha quente e alinhamento na navalha.",
  },
  {
    id: "corte-kids",
    name: "Corte Kids",
    category: "especiais",
    priceCents: 4000,
    priceFormatted: "R$ 40,00",
    duration: "40 min",
    description: "Atendimento paciente, ambiente acolhedor e corte estiloso para crianças.",
  },
  {
    id: "pai-e-filho",
    name: "Pai & Filho",
    category: "especiais",
    priceCents: 8000,
    priceFormatted: "R$ 80,00",
    duration: "75 min",
    description: "Dois cortes alinhados no mesmo horário para curtir esse momento juntos.",
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  alt: string;
  aspect: "landscape" | "standard";
  objectPositionClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "precision-fade",
    title: "Degradê & Alinhamento",
    subtitle: "Acabamento milimétrico na máquina e navalha",
    imageSrc: "/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.14.14_619809ac.jpeg",
    alt: "Barbeiro realizando alinhamento e acabamento de corte degradê na Barbearia Mr. Navalha",
    aspect: "standard",
    objectPositionClass: "object-[center_38%]",
  },
  {
    id: "razor-ritual",
    title: "Ritual da Navalha",
    subtitle: "Toalha quente, espuma densa e lâmina precisa",
    imageSrc: "/assets/aistudio/WhatsApp_Image_2026-12-05_at_09.47.39_ea5bbc26.jpeg",
    alt: "Barbeiro realizando o ritual tradicional de barba com toalha quente, vapor e navalha na Barbearia Mr. Navalha",
    aspect: "standard",
    objectPositionClass: "object-[center_48%]",
  },
  {
    id: "lounge-interior",
    title: "Estrutura nos Bancários",
    subtitle: "Conforto, climatização e hora marcada sem espera",
    imageSrc: "/assets/aistudio/WhatsApp_Image_2026-12-05_at_11.20.36_d28ec971.jpeg",
    alt: "Estrutura interna da Barbearia Mr. Navalha nos Bancários com equipe atendendo clientes simultaneamente",
    aspect: "landscape",
    objectPositionClass: "object-[center_22%]",
  },
];

export const HERO_MEDIA = {
  imageSrc: "/assets/aistudio/Gemini_Generated_Image_qxmk3iqxmk3iqxmk__1__598aeb96.jpg",
  alt: "Equipe da Barbearia Mr. Navalha em atendimento com o letreiro oficial iluminado ao fundo",
  floatingBadge: "Atendimento com Hora Marcada • Kids & Adulto",
};

export interface TestimonialItem {
  id: string;
  author: string;
  context: string;
  quote: string;
}

export const CLIENT_REVIEWS: TestimonialItem[] = [
  {
    id: "rev-1",
    author: "Rafael Medeiros",
    context: "Assinante Plano Combo · Bancários",
    quote:
      "Antes eu perdia sábado inteiro esperando em fila. Hoje marco em 10 segundos pelo celular e chego com minha cadeira pronta.",
  },
  {
    id: "rev-2",
    author: "Lucas Andrade",
    context: "Assinante Plano Corte · UFPB",
    quote:
      "Vou a cada duas semanas manter o degradê em dia. O Plano Corte se paga já na segunda ida e o padrão é sempre impecável.",
  },
  {
    id: "rev-3",
    author: "Thiago Nóbrega",
    context: "Cliente Pai & Filho · João Pessoa",
    quote:
      "Ambiente limpo, atendimento pontual e muita paciência com meu filho no Corte Kids. Melhor barbearia da zona sul.",
  },
];
