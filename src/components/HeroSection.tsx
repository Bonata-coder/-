import React, { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, Car, CheckCircle2, Loader2, Ruler, Search } from 'lucide-react';
import {
  CAR_DATABASE,
  IMG_HERO_WHEEL,
  lookupByLicensePlate,
  PlateLookupResult,
  SeasonType,
} from '../data/catalog';
import { EASE_LUXURY, MagneticButton } from './MotionPrimitives';

export interface SelectorFilterPayload {
  tab: 'tire' | 'wheel';
  diameter?: number;
  width?: number;
  profile?: number;
  season?: SeasonType | 'all';
  summaryLabel: string;
}

interface HeroSectionProps {
  onApplySelector: (payload: SelectorFilterPayload) => void;
}

type SelectorTab = 'plate' | 'car' | 'size';

const WIDTH_OPTIONS = [215, 225, 235, 245, 255, 265, 275];
const PROFILE_OPTIONS = [35, 40, 45, 50, 55, 60];
const DIAMETER_OPTIONS = [16, 17, 18, 19, 20, 21];

export function HeroSection({ onApplySelector }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  // Desktop cursor-follow amber glow
  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);
  const smoothX = useSpring(cursorX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(cursorY, { stiffness: 120, damping: 24 });

  // Scroll parallax for hero wheel
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const wheelParallaxY = useTransform(scrollYProgress, [0, 1], [0, 75]);

  // Selector state
  const [activeTab, setActiveTab] = useState<SelectorTab>('plate');

  // Tab 1: License Plate
  const [plateInput, setPlateInput] = useState('AA 1234 BB');
  const [plateLoading, setPlateLoading] = useState(false);
  const [plateResult, setPlateResult] = useState<PlateLookupResult | null>(null);
  const [plateError, setPlateError] = useState('');

  // Tab 2: By Car
  const [selectedBrand, setSelectedBrand] = useState(CAR_DATABASE[0].name);
  const brandObj = useMemo(
    () => CAR_DATABASE.find((b) => b.name === selectedBrand) ?? CAR_DATABASE[0],
    [selectedBrand]
  );
  const [selectedModel, setSelectedModel] = useState(brandObj.models[0].name);
  const modelObj = useMemo(
    () => brandObj.models.find((m) => m.name === selectedModel) ?? brandObj.models[0],
    [brandObj, selectedModel]
  );
  const [selectedYear, setSelectedYear] = useState(modelObj.years[0]);
  const [selectedModIdx, setSelectedModIdx] = useState(0);

  // Tab 3: By Size
  const [sizeWidth, setSizeWidth] = useState<number>(245);
  const [sizeProfile, setSizeProfile] = useState<number>(40);
  const [sizeDiameter, setSizeDiameter] = useState<number>(18);
  const [sizeSeason, setSizeSeason] = useState<SeasonType | 'all'>('all');

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  const handlePlateLookup = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = plateInput.trim();
    if (cleaned.length < 4) {
      setPlateError('Введіть держномер у форматі AA 1234 BB');
      return;
    }
    setPlateError('');
    setPlateLoading(true);
    try {
      const result = await lookupByLicensePlate(cleaned);
      setPlateResult(result);
    } finally {
      setPlateLoading(false);
    }
  };

  const handleApplyPlateResult = async () => {
    let resolved = plateResult;
    if (!resolved) {
      const cleaned = plateInput.trim();
      if (cleaned.length < 4) {
        setPlateError('Введіть держномер у форматі AA 1234 BB');
        return;
      }
      setPlateLoading(true);
      resolved = await lookupByLicensePlate(cleaned);
      setPlateResult(resolved);
      setPlateLoading(false);
    }
    onApplySelector({
      tab: 'tire',
      diameter: resolved.recommendedSize.diameter,
      width: resolved.recommendedSize.width,
      profile: resolved.recommendedSize.profile,
      summaryLabel: `${resolved.carName} (${resolved.recommendedSize.width}/${resolved.recommendedSize.profile} R${resolved.recommendedSize.diameter})`,
    });
  };

  const handleApplyCarResult = () => {
    const mod = modelObj.modifications[selectedModIdx] ?? modelObj.modifications[0];
    onApplySelector({
      tab: 'tire',
      diameter: mod.diameter,
      width: mod.width,
      profile: mod.profile,
      summaryLabel: `${brandObj.name} ${modelObj.name} ${selectedYear} (${mod.width}/${mod.profile} R${mod.diameter})`,
    });
  };

  const handleApplySizeResult = () => {
    onApplySelector({
      tab: 'tire',
      diameter: sizeDiameter,
      width: sizeWidth,
      profile: sizeProfile,
      season: sizeSeason,
      summaryLabel: `Розмір ${sizeWidth}/${sizeProfile} R${sizeDiameter}`,
    });
  };

  const headlineWords = ['Ідеальне', 'зчеплення', 'з', 'дорогою'];

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] pt-24 pb-16 lg:pt-28 lg:pb-24 overflow-hidden flex items-center"
    >
      {/* Background ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-10%] right-[-5%] w-[640px] h-[640px] rounded-full bg-[#F5A524]/[0.07] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-15%] left-[-10%] w-[520px] h-[520px] rounded-full bg-white/[0.03] blur-[120px]"
      />

      {/* Desktop cursor-follow amber radial glow */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ left: smoothX, top: smoothY }}
          className="pointer-events-none hidden lg:block absolute -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(245,165,36,0.12)_0%,rgba(245,165,36,0)_70%)]"
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Headline + Tire Selector Widget */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <div className="flex flex-col gap-4">
              <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#F5A524]">
                TORQUE · Київ · Столичне шосе, 104
              </p>

              <h1
                style={{ fontSize: 'clamp(2.5rem, 5vw, 5.25rem)', textWrap: 'balance' }}
                className="font-display font-semibold leading-[1.03] tracking-[-0.03em] text-[#F5F5F4]"
              >
                {headlineWords.map((word, idx) => (
                  <span key={word} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={prefersReduced ? false : { y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.75,
                        delay: idx * 0.08,
                        ease: EASE_LUXURY,
                      }}
                    >
                      {word === 'дорогою' ? (
                        <span className="text-[#F5A524]">{word}</span>
                      ) : (
                        word
                      )}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35, ease: EASE_LUXURY }}
                className="max-w-xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]"
              >
                Оригінальні шини Michelin, Continental і Pirelli та ковані диски Vossen.
                Миттєвий підбір за номером авто й безконтактний шиномонтаж за 30 хвилин.
              </motion.p>
            </div>

            {/* Tire Selector Widget — bottom-sheet feel on mobile, crisp glass card on desktop */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 28, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.45, ease: EASE_LUXURY }}
              className="rounded-t-3xl sm:rounded-2xl bg-[#121214]/92 backdrop-blur-xl border border-white/[0.08] p-4 sm:p-6 shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
            >
              {/* Tabs */}
              <div
                role="tablist"
                aria-label="Спосіб підбору шин"
                className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#0A0A0B] border border-white/[0.06] mb-5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'plate'}
                  onClick={() => setActiveTab('plate')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-2 sm:px-3 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === 'plate'
                      ? 'bg-[#1A1A1D] text-[#F5A524] border border-white/[0.08]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                  }`}
                >
                  <Search className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">За держномером</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'car'}
                  onClick={() => setActiveTab('car')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-2 sm:px-3 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === 'car'
                      ? 'bg-[#1A1A1D] text-[#F5A524] border border-white/[0.08]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                  }`}
                >
                  <Car className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">За авто</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'size'}
                  onClick={() => setActiveTab('size')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-2 sm:px-3 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                    activeTab === 'size'
                      ? 'bg-[#1A1A1D] text-[#F5A524] border border-white/[0.08]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F4]'
                  }`}
                >
                  <Ruler className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">За розміром</span>
                </button>
              </div>

              {/* Tab Panels */}
              <AnimatePresence mode="wait">
                {activeTab === 'plate' && (
                  <motion.div
                    key="tab-plate"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <form
                      onSubmit={handlePlateLookup}
                      className="flex flex-col sm:flex-row gap-3 items-stretch"
                    >
                      {/* Ukrainian License Plate Styled Input */}
                      <div className="flex-1 flex items-stretch rounded-xl overflow-hidden bg-[#F5F5F4] text-[#0A0A0B] border-2 border-[#1A1A1D] shadow-inner focus-within:ring-2 focus-within:ring-[#F5A524]">
                        <div className="w-9 bg-[#0057B7] flex flex-col items-center justify-between py-1.5 shrink-0">
                          <span className="w-4 h-2.5 rounded-[1px] bg-gradient-to-b from-[#0057B7] via-[#0057B7] to-[#FFD700] border border-white/25" />
                          <span className="text-[10px] font-bold tracking-wider text-white leading-none">
                            UA
                          </span>
                        </div>
                        <input
                          type="text"
                          value={plateInput}
                          onChange={(e) => setPlateInput(e.target.value.toUpperCase())}
                          placeholder="AA 1234 BB"
                          maxLength={12}
                          aria-label="Державний номер автомобіля"
                          className="w-full px-4 py-3 bg-transparent font-mono text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#0A0A0B] placeholder:text-[#71717A] focus:outline-none uppercase"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={plateLoading}
                        className="px-5 py-3 rounded-xl bg-[#1A1A1D] border border-white/[0.1] text-sm font-medium text-[#F5F5F4] hover:border-[#F5A524]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center justify-center gap-2"
                      >
                        {plateLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#F5A524]" />
                            <span>Пошук...</span>
                          </>
                        ) : (
                          <span>Визначити авто</span>
                        )}
                      </button>

                      <MagneticButton
                        variant="primary"
                        onClick={handleApplyPlateResult}
                        disabled={plateLoading}
                        className="sm:px-6"
                      >
                        <span>Підібрати</span>
                        <ArrowRight className="w-4 h-4" />
                      </MagneticButton>
                    </form>

                    {plateError && (
                      <p className="text-xs text-rose-400">{plateError}</p>
                    )}

                    {/* Quick plate examples */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#A1A1AA]">
                      <span>Приклади номерів:</span>
                      {['AA 1234 BB', 'KA 7777 OO', 'BC 0505 AA'].map((sample) => (
                        <button
                          key={sample}
                          type="button"
                          onClick={() => {
                            setPlateInput(sample);
                            setPlateError('');
                          }}
                          className="font-mono text-[#F5F5F4]/80 hover:text-[#F5A524] underline underline-offset-4 decoration-white/20 cursor-pointer transition-colors"
                        >
                          {sample}
                        </button>
                      ))}
                    </div>

                    {/* Detected Car Preview */}
                    <AnimatePresence>
                      {plateResult && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-3 mt-2 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-[#F5A524] shrink-0 mt-0.5" />
                              <div>
                                <p className="text-sm font-semibold text-[#F5F5F4]">
                                  {plateResult.carName} · {plateResult.year}
                                </p>
                                <p className="text-xs text-[#A1A1AA] mt-0.5 font-mono tabular-nums">
                                  {plateResult.engine} · Заводський розмір{' '}
                                  <span className="text-[#F5A524]">
                                    {plateResult.recommendedSize.width}/
                                    {plateResult.recommendedSize.profile} R
                                    {plateResult.recommendedSize.diameter}
                                  </span>{' '}
                                  · {plateResult.pcd}
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {activeTab === 'car' && (
                  <motion.div
                    key="tab-car"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Марка
                        </span>
                        <select
                          value={selectedBrand}
                          onChange={(e) => {
                            const nextBrand =
                              CAR_DATABASE.find((b) => b.name === e.target.value) ??
                              CAR_DATABASE[0];
                            setSelectedBrand(nextBrand.name);
                            setSelectedModel(nextBrand.models[0].name);
                            setSelectedYear(nextBrand.models[0].years[0]);
                            setSelectedModIdx(0);
                          }}
                          className="h-11 rounded-xl bg-[#0A0A0B] border border-white/[0.1] px-3 text-sm text-[#F5F5F4] focus:border-[#F5A524] focus:outline-none"
                        >
                          {CAR_DATABASE.map((b) => (
                            <option key={b.name} value={b.name}>
                              {b.name}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Модель
                        </span>
                        <select
                          value={selectedModel}
                          onChange={(e) => {
                            const nextModel =
                              brandObj.models.find((m) => m.name === e.target.value) ??
                              brandObj.models[0];
                            setSelectedModel(nextModel.name);
                            setSelectedYear(nextModel.years[0]);
                            setSelectedModIdx(0);
                          }}
                          className="h-11 rounded-xl bg-[#0A0A0B] border border-white/[0.1] px-3 text-sm text-[#F5F5F4] focus:border-[#F5A524] focus:outline-none"
                        >
                          {brandObj.models.map((m) => (
                            <option key={m.name} value={m.name}>
                              {m.name}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Рік
                        </span>
                        <select
                          value={selectedYear}
                          onChange={(e) => setSelectedYear(e.target.value)}
                          className="h-11 rounded-xl bg-[#0A0A0B] border border-white/[0.1] px-3 text-sm font-mono tabular-nums text-[#F5F5F4] focus:border-[#F5A524] focus:outline-none"
                        >
                          {modelObj.years.map((y) => (
                            <option key={y} value={y}>
                              {y}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Модифікація
                        </span>
                        <select
                          value={selectedModIdx}
                          onChange={(e) => setSelectedModIdx(Number(e.target.value))}
                          className="h-11 rounded-xl bg-[#0A0A0B] border border-white/[0.1] px-3 text-sm text-[#F5F5F4] focus:border-[#F5A524] focus:outline-none"
                        >
                          {modelObj.modifications.map((mod, idx) => (
                            <option key={mod.label} value={idx}>
                              {mod.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <p className="text-xs text-[#A1A1AA] font-mono tabular-nums">
                        Рекомендовано:{' '}
                        <span className="text-[#F5F5F4]">
                          {modelObj.modifications[selectedModIdx]?.width}/
                          {modelObj.modifications[selectedModIdx]?.profile} R
                          {modelObj.modifications[selectedModIdx]?.diameter}
                        </span>{' '}
                        · {modelObj.modifications[selectedModIdx]?.pcd}
                      </p>
                      <MagneticButton variant="primary" onClick={handleApplyCarResult}>
                        <span>Підібрати</span>
                        <ArrowRight className="w-4 h-4" />
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'size' && (
                  <motion.div
                    key="tab-size"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-3 gap-3">
                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Ширина
                        </span>
                        <select
                          value={sizeWidth}
                          onChange={(e) => setSizeWidth(Number(e.target.value))}
                          className="h-11 rounded-xl bg-[#0A0A0B] border border-white/[0.1] px-3 text-sm font-mono tabular-nums text-[#F5F5F4] focus:border-[#F5A524] focus:outline-none"
                        >
                          {WIDTH_OPTIONS.map((w) => (
                            <option key={w} value={w}>
                              {w} мм
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Профіль
                        </span>
                        <select
                          value={sizeProfile}
                          onChange={(e) => setSizeProfile(Number(e.target.value))}
                          className="h-11 rounded-xl bg-[#0A0A0B] border border-white/[0.1] px-3 text-sm font-mono tabular-nums text-[#F5F5F4] focus:border-[#F5A524] focus:outline-none"
                        >
                          {PROFILE_OPTIONS.map((p) => (
                            <option key={p} value={p}>
                              {p}%
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="flex flex-col gap-1.5">
                        <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                          Діаметр
                        </span>
                        <select
                          value={sizeDiameter}
                          onChange={(e) => setSizeDiameter(Number(e.target.value))}
                          className="h-11 rounded-xl bg-[#0A0A0B] border border-white/[0.1] px-3 text-sm font-mono tabular-nums text-[#F5F5F4] focus:border-[#F5A524] focus:outline-none"
                        >
                          {DIAMETER_OPTIONS.map((d) => (
                            <option key={d} value={d}>
                              R{d}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {(
                          [
                            { value: 'all', label: 'Усі сезони' },
                            { value: 'summer', label: 'Літні' },
                            { value: 'winter', label: 'Зимові' },
                            { value: 'all-season', label: 'Всесезонні' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setSizeSeason(opt.value)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              sizeSeason === opt.value
                                ? 'bg-[#F5A524]/15 text-[#F5A524] border border-[#F5A524]/40'
                                : 'bg-[#0A0A0B] text-[#A1A1AA] border border-white/[0.06] hover:text-[#F5F5F4]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>

                      <MagneticButton variant="primary" onClick={handleApplySizeResult}>
                        <span>Підібрати</span>
                        <ArrowRight className="w-4 h-4" />
                      </MagneticButton>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right Column: Rotating Forged Wheel Visual with Parallax & Radial Amber Glow */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <motion.div
              style={prefersReduced ? undefined : { y: wheelParallaxY }}
              className="relative w-full max-w-[440px] aspect-square flex items-center justify-center"
            >
              {/* Soft radial amber glow behind wheel */}
              <div
                aria-hidden="true"
                className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(245,165,36,0.22)_0%,rgba(245,165,36,0.04)_55%,transparent_75%)] blur-2xl"
              />

              {/* Subtle precision degree ring */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-white/[0.07]"
              />

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                animate={
                  prefersReduced
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 1, scale: 1, rotate: 360 }
                }
                transition={
                  prefersReduced
                    ? { duration: 0.5 }
                    : {
                        opacity: { duration: 0.9, ease: EASE_LUXURY },
                        scale: { duration: 0.9, ease: EASE_LUXURY },
                        rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
                      }
                }
                className="relative w-[88%] h-[88%] rounded-full overflow-hidden border border-white/[0.08] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
              >
                <img
                  src={IMG_HERO_WHEEL}
                  alt="Кований диск TORQUE з керамічним гальмівним супортом"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
