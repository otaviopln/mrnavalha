import React, { useState } from "react";
import { Instagram, Scissors, Star } from "lucide-react";
import {
  CLIENT_REVIEWS,
  GALLERY_ITEMS,
  GOOGLE_RATING,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
} from "../data/barbershopData";

export function GalleryAndReviewsSection() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="galeria"
      className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#090B09] border-t border-[#C59B6D]/15"
    >
      <div className="max-w-[1380px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#C59B6D] mb-2">
              Galeria & Padrão Mr. Navalha
            </p>
            <h2 className="font-display text-[1.7rem] sm:text-4xl lg:text-[2.35rem] leading-[1.1] font-bold uppercase text-[#F5F7F5] [text-wrap:balance]">
              Precisão na lâmina e ambiente feito para você.
            </h2>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-5 rounded-xl border border-[#C59B6D]/35 bg-[#111411] text-[#F5F7F5] text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap self-start sm:self-auto hover:border-[#C59B6D] active:scale-[0.97] transition-transform"
          >
            <Instagram className="w-4 h-4 text-[#C59B6D]" aria-hidden="true" />
            <span>Seguir {INSTAGRAM_HANDLE}</span>
          </a>
        </div>

        {/* Asymmetric Editorial Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-14">
          {GALLERY_ITEMS.map((item) => {
            const isLandscape = item.aspect === "landscape";
            const colSpan = isLandscape ? "md:col-span-12 lg:col-span-12" : "md:col-span-6";
            const aspectClass = isLandscape
              ? "aspect-[4/3] sm:aspect-[16/10]"
              : "aspect-[10/11]";

            return (
              <figure
                key={item.id}
                className={`${colSpan} relative rounded-2xl overflow-hidden border border-[#C59B6D]/25 bg-[#111411] ${aspectClass} group`}
              >
                {!failedImages[item.id] ? (
                  <img
                    src={item.imageSrc}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(item.id)}
                    className={`w-full h-full object-cover ${item.objectPositionClass ?? "object-center"} transition-transform duration-500 group-hover:scale-[1.02]`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#064726]/70 via-[#090B09] to-[#111411] p-6 text-center">
                    <Scissors className="w-8 h-8 text-[#C59B6D] mb-2" aria-hidden="true" />
                    <span className="font-display text-lg uppercase text-[#F5F7F5]">
                      {item.title}
                    </span>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B09]/85 via-[#090B09]/20 to-transparent"
                  aria-hidden="true"
                />

                <figcaption className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                  <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#F5F7F5]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F7F5]/80 mt-0.5">
                    {item.subtitle}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Social Proof Adjacent to Gallery */}
        <div className="rounded-2xl bg-[#111411] border border-[#C59B6D]/25 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-[#C59B6D]/15">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-[#C59B6D]" aria-hidden="true">
                <Star className="w-4 h-4 fill-[#C59B6D]" />
                <Star className="w-4 h-4 fill-[#C59B6D]" />
                <Star className="w-4 h-4 fill-[#C59B6D]" />
                <Star className="w-4 h-4 fill-[#C59B6D]" />
                <Star className="w-4 h-4 fill-[#C59B6D]" />
              </div>
              <p className="text-sm sm:text-base font-semibold text-[#F5F7F5] tabular-nums">
                {GOOGLE_RATING.score} estrelas no Google · {GOOGLE_RATING.reviewCount}
              </p>
            </div>
            <span className="text-xs text-[#C59B6D] font-medium">
              Avaliações verificadas nos Bancários
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CLIENT_REVIEWS.map((review) => (
              <blockquote key={review.id} className="flex flex-col justify-between gap-4">
                <p className="text-sm text-[#F5F7F5]/85 leading-relaxed">
                  “{review.quote}”
                </p>
                <footer className="text-xs">
                  <p className="font-semibold text-[#F5F7F5]">{review.author}</p>
                  <p className="text-[#C59B6D] mt-0.5">{review.context}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
