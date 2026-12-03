import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, Check, CheckCircle2, Crown, Loader2, ShieldCheck } from 'lucide-react';
import { EASE_LUXURY, formatUAH, MagneticButton, RevealBlock } from './MotionPrimitives';

interface ClubTier {
  id: 'drive' | 'apex' | 'paddock';
  name: string;
  threshold: number;
  cashbackPct: number;
  serviceDiscountPct: number;
  hotelBenefit: string;
  perks: string[];
}

const CLUB_TIERS: ClubTier[] = [
  {
    id: 'drive',
    name: 'Drive',
    threshold: 0,
    cashbackPct: 3,
    serviceDiscountPct: 5,
    hotelBenefit: 'Пріоритетна черга на сезонний монтаж',
    perks: [
      '3% бонусами з кожної покупки шин та дисків',
      'Знижка 5% на роботи шиномонтажу та балансування',
      '500 ₴ вітальних бонусів одразу після реєстрації',
    ],
  },
  {
    id: 'apex',
    name: 'Apex',
    threshold: 25000,
    cashbackPct: 6,
    serviceDiscountPct: 15,
    hotelBenefit: 'Знижка 20% на «Шинний готель» (сезон)',
    perks: [
      '6% бонусами на шини, ковані диски та комплектуючі',
      'Знижка 15% на шиномонтаж, правку дисків і Hunter Road Force',
      'Безкоштовна перевірка тиску, глибини протектора та підкачка азотом',
    ],
  },
  {
    id: 'paddock',
    name: 'Paddock',
    threshold: 75000,
    cashbackPct: 10,
    serviceDiscountPct: 100,
    hotelBenefit: 'Безкоштовне сезонне зберігання 1 комплекту',
    perks: [
      '10% бонусами на всі покупки (оплата до 50% вартості чека)',
      '2 безкоштовні повні шиномонтажі на рік без черг',
      'Консьєрж-сервіс: забираємо авто на перевзуття та повертаємо до вас',
    ],
  },
];

const MAX_SPEND = 100000;

export function TorqueClubSection() {
  const prefersReduced = useReducedMotion();
  const [annualSpend, setAnnualSpend] = useState<number>(38000);
  const [regOpen, setRegOpen] = useState(false);
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('+380 ');
  const [submitting, setSubmitting] = useState(false);
  const [memberCardId, setMemberCardId] = useState<string | null>(null);

  const currentTier = useMemo(() => {
    if (annualSpend >= 75000) return CLUB_TIERS[2];
    if (annualSpend >= 25000) return CLUB_TIERS[1];
    return CLUB_TIERS[0];
  }, [annualSpend]);

  const nextTier = useMemo(() => {
    if (currentTier.id === 'drive') return CLUB_TIERS[1];
    if (currentTier.id === 'apex') return CLUB_TIERS[2];
    return null;
  }, [currentTier]);

  const progressPct = Math.min(100, Math.round((annualSpend / MAX_SPEND) * 100));

  const remainingToNext = nextTier ? Math.max(0, nextTier.threshold - annualSpend) : 0;

  // Potential annual savings breakdown based on spend + typical 2 seasonal fittings + tire hotel
  const savingsBreakdown = useMemo(() => {
    const purchaseCashback = Math.round(annualSpend * (currentTier.cashbackPct / 100));
    const fittingSavings =
      currentTier.id === 'paddock'
        ? 3200
        : currentTier.id === 'apex'
        ? 900
        : 300;
    const hotelSavings =
      currentTier.id === 'paddock'
        ? 2300
        : currentTier.id === 'apex'
        ? 460
        : 0;
    const total = purchaseCashback + fittingSavings + hotelSavings + 500;
    return {
      purchaseCashback,
      serviceAndHotel: fittingSavings + hotelSavings,
      welcomeBonus: 500,
      total,
    };
  }, [annualSpend, currentTier]);

  const handleJoinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (regName.trim().length < 2 || regPhone.replace(/\D/g, '').length < 10) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    setMemberCardId(`TRQ-${Math.floor(100000 + Math.random() * 899999)}`);
    setSubmitting(false);
  };

  return (
    <section
      id="torque-club"
      className="relative py-16 lg:py-24 border-t border-white/[0.08]"
    >
      {/* Subtle amber ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 w-[560px] h-[340px] rounded-full bg-[#F5A524]/[0.05] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5A524]">
                <Crown className="w-3.5 h-3.5" />
                <span>Програма лояльності</span>
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F4]"
              >
                TORQUE Club — привілеї та кешбек для постійних водіїв
              </h2>
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-md">
              Реєструйтеся за номером телефону та отримуйте до 10% кешбеку, знижки на
              шиномонтаж і безкоштовне зберігання коліс у «Шинному готелі».
            </p>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <div className="rounded-2xl bg-[#121214] border border-white/[0.08] p-6 sm:p-8 lg:p-10 space-y-8">
            {/* Top Interactive Progress & Potential Savings Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left: Tier Status Progress Bar & Spend Simulator */}
              <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[#0A0A0B] border border-white/[0.08] p-6 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                      Поточний статус у клубі
                    </span>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="font-display text-2xl sm:text-3xl font-semibold text-[#F5A524]">
                        {currentTier.name}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-[#F5F5F4]/80">
                        · {currentTier.cashbackPct}% кешбек
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-[#A1A1AA] block">
                      Річний обсяг замовлень
                    </span>
                    <span className="font-mono text-xl font-semibold tabular-nums text-[#F5F5F4]">
                      {formatUAH(annualSpend)}
                    </span>
                  </div>
                </div>

                {/* Progress Bar with Tier Milestones */}
                <div className="space-y-3">
                  <div className="relative h-3 w-full rounded-full bg-[#1A1A1D] border border-white/[0.06] overflow-hidden">
                    <motion.div
                      initial={false}
                      animate={{ width: `${progressPct}%` }}
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.45, ease: EASE_LUXURY }
                      }
                      className="h-full rounded-full bg-gradient-to-r from-[#D97706] to-[#F5A524] shadow-[0_0_16px_rgba(245,165,36,0.45)]"
                    />
                  </div>

                  {/* Milestone Labels */}
                  <div className="grid grid-cols-3 text-[11px] font-mono tabular-nums text-[#A1A1AA]">
                    <button
                      type="button"
                      onClick={() => setAnnualSpend(12000)}
                      className={`text-left transition-colors cursor-pointer ${
                        currentTier.id === 'drive'
                          ? 'text-[#F5A524] font-semibold'
                          : 'hover:text-[#F5F5F4]'
                      }`}
                    >
                      Drive · 0 ₴
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnnualSpend(25000)}
                      className={`text-center transition-colors cursor-pointer ${
                        currentTier.id === 'apex'
                          ? 'text-[#F5A524] font-semibold'
                          : 'hover:text-[#F5F5F4]'
                      }`}
                    >
                      Apex · 25 000 ₴
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnnualSpend(75000)}
                      className={`text-right transition-colors cursor-pointer ${
                        currentTier.id === 'paddock'
                          ? 'text-[#F5A524] font-semibold'
                          : 'hover:text-[#F5F5F4]'
                      }`}
                    >
                      Paddock · 75 000 ₴
                    </button>
                  </div>

                  <p className="text-xs text-[#A1A1AA] pt-1">
                    {nextTier ? (
                      <>
                        До статусу{' '}
                        <strong className="text-[#F5F5F4]">{nextTier.name}</strong>{' '}
                        залишилось{' '}
                        <span className="font-mono font-semibold tabular-nums text-[#F5A524]">
                          {formatUAH(remainingToNext)}
                        </span>
                      </>
                    ) : (
                      <span className="text-[#F5A524] font-medium">
                        Досягнуто максимальний рівень привілеїв Paddock
                      </span>
                    )}
                  </p>
                </div>

                {/* Interactive Annual Spend Slider */}
                <div className="pt-4 border-t border-white/[0.08] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="club-spend-slider" className="text-[#A1A1AA]">
                      Розрахувати вигоду (змоделюйте суму покупок за рік):
                    </label>
                  </div>
                  <input
                    id="club-spend-slider"
                    type="range"
                    min={0}
                    max={MAX_SPEND}
                    step={2500}
                    value={annualSpend}
                    onChange={(e) => setAnnualSpend(Number(e.target.value))}
                    className="torque-slider w-full"
                  />
                </div>
              </div>

              {/* Right: Potential Annual Savings & Quick Registration */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#0A0A0B] border border-white/[0.08] p-6 space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                      Потенційна економія на рік
                    </span>
                    <Award className="w-4 h-4 text-[#F5A524]" />
                  </div>

                  <div className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#F5F5F4]">
                    {formatUAH(savingsBreakdown.total)}
                  </div>

                  <dl className="space-y-2.5 pt-3 border-t border-white/[0.08] text-xs sm:text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#A1A1AA]">
                        Кешбек {currentTier.cashbackPct}% на шини й диски
                      </dt>
                      <dd className="font-mono font-semibold tabular-nums text-[#F5F5F4]">
                        {formatUAH(savingsBreakdown.purchaseCashback)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#A1A1AA]">
                        Знижка на сервіс та шинний готель
                      </dt>
                      <dd className="font-mono font-semibold tabular-nums text-[#F5F5F4]">
                        {formatUAH(savingsBreakdown.serviceAndHotel)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#A1A1AA]">Вітальний бонус при старті</dt>
                      <dd className="font-mono font-semibold tabular-nums text-[#F5A524]">
                        +{formatUAH(savingsBreakdown.welcomeBonus)}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Registration Area */}
                <div className="pt-4 border-t border-white/[0.08]">
                  <AnimatePresence mode="wait">
                    {memberCardId ? (
                      <motion.div
                        key="club-joined"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3.5 flex items-center gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#F5F5F4]">
                            Ви в TORQUE Club · {memberCardId}
                          </p>
                          <p className="text-[11px] text-[#A1A1AA]">
                            Нараховано 500 ₴ вітального бонусу для {regName}
                          </p>
                        </div>
                      </motion.div>
                    ) : regOpen ? (
                      <motion.form
                        key="club-form"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleJoinSubmit}
                        className="space-y-2.5"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            required
                            value={regName}
                            onChange={(e) => setRegName(e.target.value)}
                            placeholder="Ваше імʼя"
                            className="h-10 rounded-xl bg-[#121214] border border-white/[0.1] px-3 text-xs text-[#F5F5F4] placeholder:text-[#A1A1AA]/50 focus:border-[#F5A524] focus:outline-none"
                          />
                          <input
                            type="tel"
                            required
                            value={regPhone}
                            onChange={(e) => setRegPhone(e.target.value)}
                            placeholder="+380 67 000 00 00"
                            className="h-10 rounded-xl bg-[#121214] border border-white/[0.1] px-3 font-mono text-xs text-[#F5F5F4] placeholder:text-[#A1A1AA]/50 focus:border-[#F5A524] focus:outline-none"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="submit"
                            disabled={submitting}
                            className="flex-1 h-10 rounded-xl bg-[#F5A524] text-[#0A0A0B] text-xs font-semibold hover:bg-[#f7b13d] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                          >
                            {submitting ? (
                              <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Активація...</span>
                              </>
                            ) : (
                              <span>Отримати 500 ₴ бонусу</span>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => setRegOpen(false)}
                            className="h-10 px-3 rounded-xl bg-[#121214] border border-white/[0.08] text-xs text-[#A1A1AA] hover:text-[#F5F5F4] cursor-pointer"
                          >
                            Скасувати
                          </button>
                        </div>
                      </motion.form>
                    ) : (
                      <motion.div key="club-cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <MagneticButton
                          variant="primary"
                          onClick={() => setRegOpen(true)}
                          className="w-full"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>Приєднатися до TORQUE Club</span>
                        </MagneticButton>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* 3 Tier Cards Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
              {CLUB_TIERS.map((tier) => {
                const isActive = tier.id === currentTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() =>
                      setAnnualSpend(tier.threshold === 0 ? 12000 : tier.threshold)
                    }
                    className={`text-left rounded-2xl p-5 sm:p-6 border transition-all cursor-pointer flex flex-col justify-between space-y-4 ${
                      isActive
                        ? 'bg-[#1A1A1D] border-[#F5A524]/60 shadow-[0_14px_40px_rgba(245,165,36,0.08)]'
                        : 'bg-[#0A0A0B] border-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold text-[#F5F5F4]">
                          {tier.name}
                        </h3>
                        <span className="font-mono text-xs tabular-nums text-[#F5A524]">
                          від {formatUAH(tier.threshold)}
                        </span>
                      </div>

                      <p className="text-xs font-medium text-[#F5F5F4]/90">
                        {tier.hotelBenefit}
                      </p>

                      <ul className="space-y-2 pt-2 border-t border-white/[0.06]">
                        {tier.perks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#A1A1AA]"
                          >
                            <Check className="w-3.5 h-3.5 text-[#F5A524] shrink-0 mt-0.5" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                      <span className={isActive ? 'text-[#F5A524]' : 'text-[#A1A1AA]'}>
                        {isActive ? 'Активний рівень' : 'Переглянути рівень'}
                      </span>
                      <span className="text-[#F5F5F4]">{tier.cashbackPct}% кешбек</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
