import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Scale, ShoppingBag, Trash2, X } from 'lucide-react';
import { CatalogProduct } from '../data/catalog';
import { EASE_LUXURY, formatUAH, ProductImage } from './MotionPrimitives';

interface CompareDrawerProps {
  items: CatalogProduct[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onAddToCart: (product: CatalogProduct) => void;
}

const SEASON_UA = {
  summer: 'Літні',
  winter: 'Зимові',
  'all-season': 'Всесезонні',
};

export function CompareDrawer({
  items,
  isOpen,
  onOpen,
  onClose,
  onRemove,
  onClear,
  onAddToCart,
}: CompareDrawerProps) {
  return (
    <>
      {/* Compact Floating Trigger Bar when >= 1 item selected */}
      <AnimatePresence>
        {items.length > 0 && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30"
          >
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-2.5 h-11 px-4 rounded-xl bg-[#1A1A1D]/95 backdrop-blur-xl border border-[#F5A524]/50 text-sm font-medium text-[#F5F5F4] shadow-[0_12px_36px_rgba(0,0,0,0.65)] hover:border-[#F5A524] transition-colors cursor-pointer"
            >
              <Scale className="w-4 h-4 text-[#F5A524]" />
              <span>Порівняння</span>
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F5A524] text-[#0A0A0B] text-xs font-bold tabular-nums">
                {items.length}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side-by-Side Comparison Drawer / Sheet */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Порівняння характеристик"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE_LUXURY }}
              className="relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-[#121214] border border-white/[0.1] p-5 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2.5">
                  <Scale className="w-5 h-5 text-[#F5A524]" />
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-[#F5F5F4]">
                    Порівняння моделей ({items.length}/3)
                  </h2>
                </div>
                <div className="flex items-center gap-3">
                  {items.length > 0 && (
                    <button
                      type="button"
                      onClick={onClear}
                      className="text-xs text-[#A1A1AA] hover:text-rose-400 cursor-pointer"
                    >
                      Очистити все
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Закрити порівняння"
                    className="w-9 h-9 rounded-xl bg-[#1A1A1D] border border-white/[0.08] flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F4] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {items.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#A1A1AA]">
                  Додайте до 3 моделей із каталогу, щоб порівняти їхні параметри.
                </div>
              ) : (
                <div className="mt-6 overflow-x-auto">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 min-w-[540px]">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl bg-[#0A0A0B] border border-white/[0.08] p-4 flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                              {item.brand}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemove(item.id)}
                              aria-label={`Видалити ${item.model} з порівняння`}
                              className="text-[#A1A1AA] hover:text-rose-400 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#121214]">
                            <ProductImage
                              src={item.image}
                              alt={item.model}
                              title={item.model}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          <h3 className="font-display text-base font-semibold text-[#F5F5F4]">
                            {item.model}
                          </h3>

                          <dl className="space-y-2 pt-2 border-t border-white/[0.08] text-xs">
                            <div className="flex justify-between gap-2">
                              <dt className="text-[#A1A1AA]">Розмір</dt>
                              <dd className="font-mono text-[#F5A524] text-right">
                                {item.sizeLabel}
                              </dd>
                            </div>
                            <div className="flex justify-between gap-2">
                              <dt className="text-[#A1A1AA]">Рейтинг</dt>
                              <dd className="font-mono text-[#F5F5F4]">
                                ★ {item.rating.toFixed(1)}
                              </dd>
                            </div>
                            {item.type === 'tire' ? (
                              <>
                                <div className="flex justify-between gap-2">
                                  <dt className="text-[#A1A1AA]">Сезон</dt>
                                  <dd className="text-[#F5F5F4]">
                                    {SEASON_UA[item.season]}
                                  </dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                  <dt className="text-[#A1A1AA]">Паливо / Мокре</dt>
                                  <dd className="font-mono text-[#F5F5F4]">
                                    {item.euLabel.fuel} / {item.euLabel.wet}
                                  </dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                  <dt className="text-[#A1A1AA]">Шум</dt>
                                  <dd className="font-mono text-[#F5F5F4]">
                                    {item.euLabel.noiseDb} дБ
                                  </dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                  <dt className="text-[#A1A1AA]">Виробник</dt>
                                  <dd className="text-[#F5F5F4]">{item.country}</dd>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="flex justify-between gap-2">
                                  <dt className="text-[#A1A1AA]">Технологія</dt>
                                  <dd className="text-[#F5F5F4]">
                                    {item.forged ? 'Кований' : 'FlowForm'}
                                  </dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                  <dt className="text-[#A1A1AA]">Покриття</dt>
                                  <dd className="text-[#F5F5F4]">{item.finishName}</dd>
                                </div>
                                <div className="flex justify-between gap-2">
                                  <dt className="text-[#A1A1AA]">Вага</dt>
                                  <dd className="font-mono text-[#F5F5F4]">
                                    {item.weightKg} кг
                                  </dd>
                                </div>
                              </>
                            )}
                          </dl>
                        </div>

                        <div className="pt-3 border-t border-white/[0.08] space-y-2.5">
                          <p className="font-display text-lg font-semibold tabular-nums text-[#F5F5F4]">
                            {formatUAH(item.price)}
                            <span className="text-xs font-sans font-normal text-[#A1A1AA] ml-1">
                              / шт
                            </span>
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              onAddToCart(item);
                              onClose();
                            }}
                            className="w-full h-10 rounded-xl bg-[#F5A524] text-[#0A0A0B] text-xs font-semibold hover:bg-[#f7b13d] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>У кошик (4 шт)</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
