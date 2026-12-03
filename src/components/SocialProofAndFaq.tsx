import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { BRAND_MARQUEE, FAQ_ITEMS, REVIEWS } from '../data/catalog';
import { EASE_LUXURY, RevealBlock } from './MotionPrimitives';

export function SocialProofAndFaq() {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const prevReview = () =>
    setReviewIdx((curr) => (curr === 0 ? REVIEWS.length - 1 : curr - 1));
  const nextReview = () =>
    setReviewIdx((curr) => (curr === REVIEWS.length - 1 ? 0 : curr + 1));

  const currentReview = REVIEWS[reviewIdx];

  return (
    <>
      {/* Brands Infinite Marquee */}
      <section
        aria-label="Офіційні бренди"
        className="py-10 border-t border-white/[0.08] overflow-hidden bg-[#0E0E10]"
      >
        <div className="flex w-max animate-marquee items-center">
          {[...BRAND_MARQUEE, ...BRAND_MARQUEE].map((brand, idx) => (
            <div
              key={`${brand}-${idx}`}
              className="flex items-center px-8 sm:px-12 select-none"
            >
              <span className="font-display text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#A1A1AA]/65 hover:text-[#F5A524] transition-colors whitespace-nowrap">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Carousel */}
      <section className="relative py-16 lg:py-24 border-t border-white/[0.08]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#F5A524]">
                  Відгуки клієнтів
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F4]"
                >
                  Репутація на дорогах України
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevReview}
                  aria-label="Попередній відгук"
                  className="w-11 h-11 rounded-xl bg-[#121214] border border-white/[0.08] flex items-center justify-center text-[#F5F5F4] hover:border-[#F5A524]/50 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextReview}
                  aria-label="Наступний відгук"
                  className="w-11 h-11 rounded-xl bg-[#121214] border border-white/[0.08] flex items-center justify-center text-[#F5F5F4] hover:border-[#F5A524]/50 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.1}>
            <div className="rounded-2xl bg-[#121214] border border-white/[0.08] p-6 sm:p-10 min-h-[240px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentReview.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: EASE_LUXURY }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-1">
                    {Array.from({ length: currentReview.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#F5A524] text-[#F5A524]"
                      />
                    ))}
                    <span className="ml-3 text-xs font-mono text-[#A1A1AA]">
                      {currentReview.date}
                    </span>
                  </div>

                  <blockquote className="text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed text-[#F5F5F4] max-w-4xl">
                    «{currentReview.text}»
                  </blockquote>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                    <div>
                      <p className="font-display text-base font-semibold text-[#F5F5F4]">
                        {currentReview.author}
                      </p>
                      <p className="text-xs text-[#A1A1AA] mt-0.5">
                        {currentReview.car}
                        <span aria-hidden="true" className="mx-1.5 text-white/25">
                          ·
                        </span>
                        <span className="text-[#F5A524]">{currentReview.service}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {REVIEWS.map((rev, idx) => (
                        <button
                          key={rev.id}
                          type="button"
                          onClick={() => setReviewIdx(idx)}
                          aria-label={`Перейти до відгуку ${idx + 1}`}
                          className={`h-1.5 rounded-full transition-all cursor-pointer ${
                            idx === reviewIdx
                              ? 'w-8 bg-[#F5A524]'
                              : 'w-2 bg-white/20 hover:bg-white/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="relative py-16 lg:py-24 border-t border-white/[0.08]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4 space-y-3">
              <RevealBlock>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#F5A524]">
                  Часті запитання
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F4]"
                >
                  Усе, що важливо знати перед покупкою
                </h2>
                <p className="text-sm text-[#A1A1AA] pt-2">
                  Не знайшли відповідь? Напишіть нашому інженеру в Telegram або зателефонуйте
                  за номером +38 (044) 390-45-10.
                </p>
              </RevealBlock>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqId === item.id;
                return (
                  <RevealBlock key={item.id} delay={idx * 0.05}>
                    <div className="rounded-2xl bg-[#121214] border border-white/[0.08] overflow-hidden">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer hover:bg-white/[0.02] transition-colors"
                      >
                        <span className="font-display text-base sm:text-lg font-medium text-[#F5F5F4]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#F5A524] shrink-0 transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: EASE_LUXURY }}
                            className="overflow-hidden"
                          >
                            <div className="px-5 sm:px-6 pb-6 pt-1 text-sm leading-relaxed text-[#A1A1AA] border-t border-white/[0.06]">
                              {item.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </RevealBlock>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
