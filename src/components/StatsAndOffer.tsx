import React, { useEffect, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CountUpNumber, MagneticButton, RevealBlock } from './MotionPrimitives';

interface StatsAndOfferProps {
  onSelectWinterOffer: () => void;
}

const STATS = [
  { value: 15, suffix: '', label: 'років досвіду', detail: 'Офіційний дилер в Україні' },
  { value: 20000, suffix: '+', label: 'клієнтів', detail: 'Довіряють нам щосезону' },
  { value: 5000, suffix: '+', label: 'шин на складі', detail: 'У Києві готові до видачі' },
  { value: 30, suffix: ' хв', label: 'монтаж комплекту', detail: 'Без черг за попереднім записом' },
];

export function StatsAndOffer({ onSelectWinterOffer }: StatsAndOfferProps) {
  // Countdown to end of seasonal campaign (11 days, 14 hours, 42 mins from mount)
  const [secondsLeft, setSecondsLeft] = useState(11 * 86400 + 14 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <section className="relative py-12 lg:py-16 border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
        {/* 4-column Stats Strip */}
        <RevealBlock>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 py-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1.5 border-l border-white/[0.08] pl-4 sm:pl-6 first:border-l-0 first:pl-0"
              >
                <div className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#F5F5F4]">
                  <span className="text-[#F5A524]">
                    <CountUpNumber target={stat.value} suffix={stat.suffix} />
                  </span>
                </div>
                <p className="text-sm sm:text-base font-semibold text-[#F5F5F4]">
                  {stat.label}
                </p>
                <p className="text-xs sm:text-sm text-[#A1A1AA]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </RevealBlock>

        {/* Seasonal Offer Banner */}
        <RevealBlock delay={0.1}>
          <div className="relative overflow-hidden rounded-2xl bg-[#121214] border border-white/[0.08] p-6 sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#F5A524]/[0.12] blur-[90px]"
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
              <div className="space-y-2.5 max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5A524]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Сезонна пропозиція</span>
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F4]"
                >
                  Купи комплект зимових шин — монтаж безкоштовно
                </h2>
                <p className="text-sm sm:text-base text-[#A1A1AA]">
                  При замовленні 4-х зимових шин Michelin, Continental, Pirelli або Nokian
                  отримуєте повний безконтактний шиномонтаж та балансування у подарунок.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-5 shrink-0">
                {/* Countdown */}
                <div className="flex items-center gap-2.5 bg-[#0A0A0B] border border-white/[0.08] rounded-xl px-4 py-3">
                  {[
                    { val: pad(days), unit: 'дн' },
                    { val: pad(hours), unit: 'год' },
                    { val: pad(mins), unit: 'хв' },
                    { val: pad(secs), unit: 'сек' },
                  ].map((item, idx) => (
                    <React.Fragment key={item.unit}>
                      {idx > 0 && (
                        <span className="text-[#A1A1AA]/40 font-mono text-sm">:</span>
                      )}
                      <div className="flex flex-col items-center min-w-[34px]">
                        <span className="font-mono text-lg sm:text-xl font-semibold tabular-nums text-[#F5F5F4] leading-none">
                          {item.val}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-[#A1A1AA] mt-1">
                          {item.unit}
                        </span>
                      </div>
                    </React.Fragment>
                  ))}
                </div>

                <MagneticButton variant="primary" onClick={onSelectWinterOffer}>
                  <span>Обрати зимові</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
