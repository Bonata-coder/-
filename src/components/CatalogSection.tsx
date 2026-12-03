import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  CloudRain,
  Filter,
  Fuel,
  RotateCcw,
  Scale,
  ShoppingBag,
  SlidersHorizontal,
  Volume2,
  X,
} from 'lucide-react';
import {
  CatalogProduct,
  SeasonType,
  TIRES,
  WHEELS,
  WheelFinish,
} from '../data/catalog';
import {
  EASE_LUXURY,
  formatUAH,
  ProductImage,
  RevealBlock,
} from './MotionPrimitives';

export interface CatalogFilterState {
  tab: 'tire' | 'wheel';
  brands: string[];
  season: SeasonType | 'all';
  finish: WheelFinish | 'all';
  diameter: number | 'all';
  maxPrice: number;
  studdedOnly: boolean;
  forgedOnly: boolean;
  newArrivalsOnly: boolean;
  exactWidth?: number;
  exactProfile?: number;
  selectorBanner?: string;
}

interface CatalogSectionProps {
  filters: CatalogFilterState;
  onChangeFilters: React.Dispatch<React.SetStateAction<CatalogFilterState>>;
  onResetFilters: () => void;
  onAddToCart: (product: CatalogProduct, quantity?: number) => void;
  compareIds: string[];
  onToggleCompare: (product: CatalogProduct) => void;
}

type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'rating';

const SEASON_LABELS: Record<SeasonType, string> = {
  summer: 'Літні',
  winter: 'Зимові',
  'all-season': 'Всесезонні',
};

const FINISH_LABELS: Record<WheelFinish, string> = {
  'satin-bronze': 'Satin Bronze',
  'matte-black': 'Matte Black / Gunmetal',
  'machined-black': 'Diamond Cut Black',
  platinum: 'Platinum',
};

export function CatalogSection({
  filters,
  onChangeFilters,
  onResetFilters,
  onAddToCart,
  compareIds,
  onToggleCompare,
}: CatalogSectionProps) {
  const prefersReduced = useReducedMotion();
  const [sortBy, setSortBy] = useState<SortKey>('popular');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const isTires = filters.tab === 'tire';
  const maxSliderCeiling = isTires ? 20000 : 65000;

  const availableBrands = useMemo(() => {
    const source = isTires ? TIRES : WHEELS;
    return Array.from(new Set(source.map((item) => item.brand)));
  }, [isTires]);

  const availableDiameters = useMemo(() => {
    const source = isTires ? TIRES : WHEELS;
    return Array.from(new Set(source.map((item) => item.diameter))).sort((a, b) => a - b);
  }, [isTires]);

  const filteredItems = useMemo(() => {
    const base: CatalogProduct[] = isTires ? [...TIRES] : [...WHEELS];

    const filtered = base.filter((item) => {
      if (filters.brands.length > 0 && !filters.brands.includes(item.brand)) {
        return false;
      }
      if (filters.diameter !== 'all' && item.diameter !== filters.diameter) {
        return false;
      }
      if (item.price > filters.maxPrice) {
        return false;
      }
      if (filters.newArrivalsOnly && !item.isNew) {
        return false;
      }
      if (item.type === 'tire') {
        if (filters.season !== 'all' && item.season !== filters.season) {
          return false;
        }
        if (filters.studdedOnly && !item.studded) {
          return false;
        }
        if (filters.exactWidth && item.width !== filters.exactWidth) {
          return false;
        }
        if (filters.exactProfile && item.profile !== filters.exactProfile) {
          return false;
        }
      } else {
        if (filters.finish !== 'all' && item.finishType !== filters.finish) {
          return false;
        }
        if (filters.forgedOnly && !item.forged) {
          return false;
        }
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.popularity - a.popularity;
    });

    return filtered;
  }, [filters, isTires, sortBy]);

  const toggleBrand = (brand: string) => {
    onChangeFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
  };

  const handleTabSwitch = (nextTab: 'tire' | 'wheel') => {
    onChangeFilters((prev) => ({
      ...prev,
      tab: nextTab,
      brands: [],
      diameter: 'all',
      maxPrice: nextTab === 'tire' ? 20000 : 65000,
      exactWidth: undefined,
      exactProfile: undefined,
      selectorBanner: undefined,
    }));
  };

  const handleQuickAdd = (product: CatalogProduct) => {
    onAddToCart(product, 4);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const filterSidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A1A1AA]">
          Фільтри
        </span>
        <button
          type="button"
          onClick={onResetFilters}
          className="inline-flex items-center gap-1.5 text-xs text-[#F5A524] hover:underline cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Скинути</span>
        </button>
      </div>

      {/* Season or Finish */}
      {isTires ? (
        <div className="space-y-2.5 pt-4 border-t border-white/[0.08]">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
            Сезонність
          </p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { value: 'all', label: 'Усі' },
                { value: 'summer', label: 'Літні' },
                { value: 'winter', label: 'Зимові' },
                { value: 'all-season', label: 'Всесезонні' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  onChangeFilters((prev) => ({ ...prev, season: opt.value }))
                }
                className={`py-2 px-3 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  filters.season === opt.value
                    ? 'bg-[#F5A524]/15 border-[#F5A524]/50 text-[#F5A524]'
                    : 'bg-[#0A0A0B] border-white/[0.08] text-[#A1A1AA] hover:text-[#F5F5F4]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 pt-4 border-t border-white/[0.08]">
          <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
            Покриття
          </p>
          <div className="flex flex-col gap-1.5">
            {(
              [
                { value: 'all', label: 'Усі варіанти' },
                { value: 'satin-bronze', label: 'Satin Bronze' },
                { value: 'matte-black', label: 'Matte Black / Gunmetal' },
                { value: 'machined-black', label: 'Diamond Cut Black' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() =>
                  onChangeFilters((prev) => ({ ...prev, finish: opt.value }))
                }
                className={`py-2 px-3 rounded-xl text-xs font-medium border text-left transition-colors cursor-pointer ${
                  filters.finish === opt.value
                    ? 'bg-[#F5A524]/15 border-[#F5A524]/50 text-[#F5A524]'
                    : 'bg-[#0A0A0B] border-white/[0.08] text-[#A1A1AA] hover:text-[#F5F5F4]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Diameter */}
      <div className="space-y-2.5 pt-4 border-t border-white/[0.08]">
        <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
          Діаметр
        </p>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onChangeFilters((prev) => ({ ...prev, diameter: 'all' }))}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
              filters.diameter === 'all'
                ? 'bg-[#F5A524] text-[#0A0A0B] font-semibold'
                : 'bg-[#0A0A0B] border border-white/[0.08] text-[#A1A1AA] hover:text-[#F5F5F4]'
            }`}
          >
            Всі
          </button>
          {availableDiameters.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => onChangeFilters((prev) => ({ ...prev, diameter: d }))}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                filters.diameter === d
                  ? 'bg-[#F5A524] text-[#0A0A0B] font-semibold'
                  : 'bg-[#0A0A0B] border border-white/[0.08] text-[#A1A1AA] hover:text-[#F5F5F4]'
              }`}
            >
              R{d}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Slider */}
      <div className="space-y-3 pt-4 border-t border-white/[0.08]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium uppercase tracking-wider text-[#A1A1AA]">
            Ціна до
          </span>
          <span className="font-mono font-semibold tabular-nums text-[#F5A524]">
            {formatUAH(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={isTires ? 5000 : 15000}
          max={maxSliderCeiling}
          step={isTires ? 500 : 1000}
          value={Math.min(filters.maxPrice, maxSliderCeiling)}
          onChange={(e) =>
            onChangeFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))
          }
          aria-label="Максимальна ціна за одиницю"
          className="torque-slider w-full"
        />
        <div className="flex justify-between text-[11px] font-mono tabular-nums text-[#A1A1AA]">
          <span>{formatUAH(isTires ? 5000 : 15000)}</span>
          <span>{formatUAH(maxSliderCeiling)}</span>
        </div>
      </div>

      {/* Brands */}
      <div className="space-y-2.5 pt-4 border-t border-white/[0.08]">
        <p className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
          Бренд
        </p>
        <div className="space-y-2">
          {availableBrands.map((brand) => {
            const checked = filters.brands.includes(brand);
            return (
              <label
                key={brand}
                className="flex items-center gap-2.5 text-sm text-[#F5F5F4] cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleBrand(brand)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                    checked
                      ? 'bg-[#F5A524] border-[#F5A524] text-[#0A0A0B]'
                      : 'bg-[#0A0A0B] border-white/20 group-hover:border-white/40'
                  }`}
                >
                  {checked && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span className="text-sm text-[#A1A1AA] group-hover:text-[#F5F5F4] transition-colors">
                  {brand}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* New Arrivals + Studded / Forged Toggles */}
      <div className="pt-4 border-t border-white/[0.08] space-y-3.5">
        <label className="flex items-center justify-between gap-3 cursor-pointer">
          <span className="text-sm text-[#F5F5F4]">Нові надходження</span>
          <button
            type="button"
            role="switch"
            aria-checked={filters.newArrivalsOnly}
            onClick={() =>
              onChangeFilters((prev) => ({
                ...prev,
                newArrivalsOnly: !prev.newArrivalsOnly,
              }))
            }
            className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
              filters.newArrivalsOnly ? 'bg-[#F5A524]' : 'bg-white/[0.12]'
            }`}
          >
            <span
              className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-[#0A0A0B] transition-transform ${
                filters.newArrivalsOnly ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </label>

        {isTires ? (
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-sm text-[#F5F5F4]">Тільки шиповані</span>
            <button
              type="button"
              role="switch"
              aria-checked={filters.studdedOnly}
              onClick={() =>
                onChangeFilters((prev) => ({
                  ...prev,
                  studdedOnly: !prev.studdedOnly,
                }))
              }
              className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
                filters.studdedOnly ? 'bg-[#F5A524]' : 'bg-white/[0.12]'
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-[#0A0A0B] transition-transform ${
                  filters.studdedOnly ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </label>
        ) : (
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <span className="text-sm text-[#F5F5F4]">Тільки ковані (Forged)</span>
            <button
              type="button"
              role="switch"
              aria-checked={filters.forgedOnly}
              onClick={() =>
                onChangeFilters((prev) => ({
                  ...prev,
                  forgedOnly: !prev.forgedOnly,
                }))
              }
              className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
                filters.forgedOnly ? 'bg-[#F5A524]' : 'bg-white/[0.12]'
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-[#0A0A0B] transition-transform ${
                  filters.forgedOnly ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </label>
        )}
      </div>
    </div>
  );

  return (
    <section id="catalog" className="relative py-16 lg:py-24 border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <RevealBlock>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#F5A524]">
                Каталог продукції
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F4]"
              >
                Шини та ковані диски
              </h2>
            </div>

            {/* Category Tabs + Sort */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Категорія каталогу"
                className="inline-flex p-1 rounded-xl bg-[#121214] border border-white/[0.08]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={isTires}
                  onClick={() => handleTabSwitch('tire')}
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    isTires
                      ? 'bg-[#F5A524] text-[#0A0A0B] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                  }`}
                >
                  Шини ({TIRES.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isTires}
                  onClick={() => handleTabSwitch('wheel')}
                  className={`px-5 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    !isTires
                      ? 'bg-[#F5A524] text-[#0A0A0B] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                  }`}
                >
                  Диски ({WHEELS.length})
                </button>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                aria-label="Сортування каталогу"
                className="h-11 rounded-xl bg-[#121214] border border-white/[0.08] px-3.5 text-sm text-[#F5F5F4] focus:border-[#F5A524] focus:outline-none cursor-pointer"
              >
                <option value="popular">За популярністю</option>
                <option value="price-asc">Спочатку дешевші</option>
                <option value="price-desc">Спочатку дорожчі</option>
                <option value="rating">За рейтингом</option>
              </select>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 h-11 px-4 rounded-xl bg-[#121214] border border-white/[0.08] text-sm font-medium text-[#F5F5F4] cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-[#F5A524]" />
                <span>Фільтри</span>
              </button>
            </div>
          </div>
        </RevealBlock>

        {/* Active Selector Filter Banner */}
        <AnimatePresence>
          {(filters.selectorBanner || filters.exactWidth) && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#1A1A1D] border border-[#F5A524]/30 px-4 py-3 text-sm"
            >
              <div className="flex items-center gap-2.5">
                <Filter className="w-4 h-4 text-[#F5A524]" />
                <span className="text-[#F5F5F4]">
                  Підібрано за запитом:{' '}
                  <strong className="text-[#F5A524]">
                    {filters.selectorBanner ??
                      `${filters.exactWidth}/${filters.exactProfile} R${filters.diameter}`}
                  </strong>
                </span>
              </div>
              <button
                type="button"
                onClick={onResetFilters}
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#F5F5F4] underline underline-offset-4 cursor-pointer"
              >
                Показати весь каталог
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Grid: Desktop Sidebar + Product Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 rounded-2xl bg-[#121214] border border-white/[0.08] p-6">
            {filterSidebarContent}
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-4 text-xs text-[#A1A1AA]">
              <span>
                Знайдено моделей:{' '}
                <strong className="text-[#F5F5F4] font-mono tabular-nums">
                  {filteredItems.length}
                </strong>
              </span>
              {filters.exactWidth && filteredItems.length === 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onChangeFilters((prev) => ({
                      ...prev,
                      exactWidth: undefined,
                      exactProfile: undefined,
                      selectorBanner: `Діаметр R${prev.diameter}`,
                    }))
                  }
                  className="text-[#F5A524] hover:underline cursor-pointer"
                >
                  Розширити пошук на весь діаметр R{filters.diameter}
                </button>
              )}
            </div>

            {filteredItems.length === 0 ? (
              <div className="rounded-2xl bg-[#121214] border border-white/[0.08] p-12 text-center space-y-4">
                <p className="font-display text-xl text-[#F5F5F4]">
                  За заданими параметрами нічого не знайдено
                </p>
                <p className="text-sm text-[#A1A1AA] max-w-md mx-auto">
                  Спробуйте розширити діапазон цін або скинути точні параметри ширини та
                  профілю, щоб переглянути сумісні моделі на складі.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F5A524] text-[#0A0A0B] text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Скинути всі фільтри</span>
                </button>
              </div>
            ) : (
              <motion.div
                layout={!prefersReduced}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item, idx) => {
                    const isComparing = compareIds.includes(item.id);
                    const isAdded = recentlyAddedId === item.id;
                    const fittingTotal =
                      item.type === 'tire'
                        ? item.season === 'winter'
                          ? item.price * 4 // Free fitting winter offer!
                          : item.price * 4 + item.fittingPerTire * 4
                        : item.price * 4 + item.fittingPerWheel * 4;

                    return (
                      <motion.article
                        key={item.id}
                        layout={!prefersReduced}
                        initial={
                          prefersReduced
                            ? false
                            : { opacity: 0, y: 24, filter: 'blur(6px)' }
                        }
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                        transition={{
                          duration: 0.45,
                          delay: Math.min(idx * 0.05, 0.35),
                          ease: EASE_LUXURY,
                        }}
                        className="group relative flex flex-col justify-between rounded-2xl bg-[#121214] border border-white/[0.08] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5A524]/40 hover:shadow-[0_18px_48px_rgba(245,165,36,0.08)]"
                      >
                        {/* Image Container */}
                        <div className="relative aspect-[4/3] bg-[#0E0E10] overflow-hidden">
                          <ProductImage
                            src={item.image}
                            alt={`${item.brand} ${item.model}`}
                            title={`${item.brand} ${item.model}`}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                          {item.isNew && (
                            <span className="absolute top-3 left-3 z-10 rounded-md bg-[#F5A524] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0A0A0B] shadow-sm">
                              Новинка
                            </span>
                          )}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121214] to-transparent"
                          />
                        </div>

                        {/* Content */}
                        <div className="flex flex-1 flex-col justify-between p-5 pt-3 space-y-4">
                          <div className="space-y-2.5">
                            {/* Unboxed metadata line */}
                            <div className="flex items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                              <span className="uppercase tracking-[0.08em] font-medium">
                                {item.brand}
                                <span aria-hidden="true" className="mx-1.5 text-white/25">
                                  ·
                                </span>
                                {item.type === 'tire'
                                  ? SEASON_LABELS[item.season]
                                  : item.forged
                                  ? 'Кований'
                                  : 'FlowForm'}
                              </span>
                              <span className="font-mono tabular-nums text-[#F5F5F4]/80">
                                ★ {item.rating.toFixed(1)}
                              </span>
                            </div>

                            <h3 className="font-display text-lg font-semibold leading-snug text-[#F5F5F4] tracking-tight">
                              {item.model}
                            </h3>

                            {/* Size & Technical Line */}
                            <p className="font-mono text-xs tabular-nums text-[#F5A524]">
                              {item.sizeLabel}
                              {item.type === 'tire' && ` · ${item.loadSpeedIndex}`}
                              {item.type === 'tire' && item.studded && ' · Шип'}
                            </p>

                            {/* EU Label or Wheel Finish Specs */}
                            {item.type === 'tire' ? (
                              <div className="flex items-center gap-3 pt-1 text-xs text-[#A1A1AA] font-mono tabular-nums">
                                <span
                                  className="inline-flex items-center gap-1"
                                  title="Економічність палива"
                                >
                                  <Fuel className="w-3.5 h-3.5 text-[#A1A1AA]" />
                                  {item.euLabel.fuel}
                                </span>
                                <span aria-hidden="true" className="text-white/20">
                                  ·
                                </span>
                                <span
                                  className="inline-flex items-center gap-1"
                                  title="Зчеплення на мокрій дорозі"
                                >
                                  <CloudRain className="w-3.5 h-3.5 text-[#38BDF8]" />
                                  {item.euLabel.wet}
                                </span>
                                <span aria-hidden="true" className="text-white/20">
                                  ·
                                </span>
                                <span
                                  className="inline-flex items-center gap-1"
                                  title="Зовнішній шум"
                                >
                                  <Volume2 className="w-3.5 h-3.5 text-[#A1A1AA]" />
                                  {item.euLabel.noiseDb} дБ
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 pt-1 text-xs text-[#A1A1AA]">
                                <span>{FINISH_LABELS[item.finishType]}</span>
                                <span aria-hidden="true" className="text-white/20">
                                  ·
                                </span>
                                <span className="font-mono tabular-nums">
                                  {item.weightKg} кг
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Stock + Pricing + Actions */}
                          <div className="pt-3 border-t border-white/[0.08] space-y-3">
                            <div className="flex items-baseline justify-between gap-2">
                              <div>
                                <div className="font-display text-xl font-semibold tabular-nums text-[#F5F5F4]">
                                  {formatUAH(item.price)}
                                  <span className="text-xs font-sans font-normal text-[#A1A1AA] ml-1">
                                    / шт
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#A1A1AA] mt-0.5 tabular-nums">
                                  {item.type === 'tire' && item.season === 'winter'
                                    ? `4 шт + безкоштовний монтаж: ${formatUAH(fittingTotal)}`
                                    : `Комплект 4 шт з монтажем: ${formatUAH(fittingTotal)}`}
                                </p>
                              </div>
                              <span className="text-[11px] text-emerald-400 font-medium whitespace-nowrap">
                                Є {item.stock} шт
                              </span>
                            </div>

                            <div className="grid grid-cols-5 gap-2">
                              <button
                                type="button"
                                onClick={() => handleQuickAdd(item)}
                                className={`col-span-3 inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                                  isAdded
                                    ? 'bg-emerald-500 text-[#0A0A0B]'
                                    : 'bg-[#F5A524] text-[#0A0A0B] hover:bg-[#f7b13d]'
                                }`}
                              >
                                {isAdded ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Додано (4 шт)</span>
                                  </>
                                ) : (
                                  <>
                                    <ShoppingBag className="w-3.5 h-3.5" />
                                    <span>До кошика</span>
                                  </>
                                )}
                              </button>

                              <button
                                type="button"
                                onClick={() => onToggleCompare(item)}
                                aria-pressed={isComparing}
                                className={`col-span-2 inline-flex items-center justify-center gap-1.5 h-10 px-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                                  isComparing
                                    ? 'bg-[#F5A524]/15 border-[#F5A524]/50 text-[#F5A524]'
                                    : 'bg-[#1A1A1D] border-white/[0.08] text-[#A1A1AA] hover:text-[#F5F5F4] hover:border-white/20'
                                }`}
                              >
                                <Scale className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate">
                                  {isComparing ? 'Обрано' : 'Порівняти'}
                                </span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Up Filter Sheet */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.32, ease: EASE_LUXURY }}
              className="relative z-10 max-h-[84vh] overflow-y-auto rounded-t-3xl bg-[#121214] border-t border-white/[0.12] p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-lg font-semibold text-[#F5F5F4]">
                  Фільтри каталогу
                </h3>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Закрити фільтри"
                  className="w-9 h-9 rounded-xl bg-[#1A1A1D] flex items-center justify-center text-[#F5F5F4] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {filterSidebarContent}
              <div className="mt-6 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="w-full h-12 rounded-xl bg-[#F5A524] text-[#0A0A0B] font-semibold text-sm cursor-pointer"
                >
                  Показати результати ({filteredItems.length})
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
