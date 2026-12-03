import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Disc, Gauge, Warehouse, Wrench } from 'lucide-react';
import { HOTEL_TIERS, SERVICES } from '../data/catalog';
import { EASE_LUXURY, formatUAH, MagneticButton, RevealBlock } from './MotionPrimitives';

interface ServicesAndHotelProps {
  onBookService: (serviceId: string) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  fitting: <Wrench className="w-5 h-5 text-[#F5A524]" />,
  balancing: <Gauge className="w-5 h-5 text-[#F5A524]" />,
  hotel: <Warehouse className="w-5 h-5 text-[#F5A524]" />,
  'rim-repair': <Disc className="w-5 h-5 text-[#F5A524]" />,
};

const HOTEL_STEPS = [
  {
    step: '01',
    title: 'Приймання, мийка та маркування',
    text: 'Кожне колесо проходить автоматичну безконтактну мийку від реагентів, сушіння та отримує індивідуальний штрих-код із заміром залишку протектора.',
  },
  {
    step: '02',
    title: 'Клімат-контроль +15 °C без УФ',
    text: 'Шини зберігаються у затемненому приміщенні зі стабільною вологістю 55%. Гума на дисках тримається горизонтально, без дисків — вертикально з регулярним обертанням.',
  },
  {
    step: '03',
    title: 'Монтаж за 20 хвилин без черги',
    text: 'Перед вашим приїздом комплект заздалегідь перевіряють на балансувальному стенді та подають у бокс — ви одразу заїжджаєте на підйомник.',
  },
];

export function ServicesAndHotel({ onBookService }: ServicesAndHotelProps) {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Services Section */}
      <section id="services" className="relative py-16 lg:py-24 border-t border-white/[0.08]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <RevealBlock>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-2 max-w-xl">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#F5A524]">
                  Власний сервісний центр
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F4]"
                >
                  Високоточний шиномонтаж у Києві
                </h2>
              </div>
              <p className="text-sm text-[#A1A1AA] max-w-md">
                Працюємо на обладнанні Corghi та Hunter Road Force. Гарантуємо збереження
                лакофарбового покриття кованих дисків та точність балансування до 1 грама.
              </p>
            </div>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={
                  prefersReduced ? false : { opacity: 0, y: 32, filter: 'blur(8px)' }
                }
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, delay: idx * 0.08, ease: EASE_LUXURY }}
                className="group flex flex-col justify-between rounded-2xl bg-[#121214] border border-white/[0.08] p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5A524]/40 hover:shadow-[0_20px_50px_rgba(245,165,36,0.08)]"
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1A1A1D] border border-white/[0.08] flex items-center justify-center">
                      {SERVICE_ICONS[service.id]}
                    </div>
                    <div className="text-right">
                      <p className="font-display text-xl font-semibold tabular-nums text-[#F5A524]">
                        від {formatUAH(service.priceFrom)}
                      </p>
                      <p className="text-xs text-[#A1A1AA] mt-0.5">
                        {service.unit} · {service.duration}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-semibold text-[#F5F5F4]">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
                      {service.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2">
                    {service.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-xs sm:text-sm text-[#F5F5F4]/85"
                      >
                        <Check className="w-4 h-4 text-[#F5A524] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.08] flex items-center justify-between">
                  <span className="text-xs text-[#A1A1AA]">Запис без передоплати</span>
                  <button
                    type="button"
                    onClick={() => onBookService(service.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F5F5F4] group-hover:text-[#F5A524] transition-colors cursor-pointer"
                  >
                    <span>Записатися</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tire Hotel Section */}
      <section
        id="tire-hotel"
        className="relative py-16 lg:py-24 border-t border-white/[0.08]"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Heading + 3-Step Animated Timeline */}
            <div className="lg:col-span-7 space-y-8">
              <RevealBlock>
                <div className="space-y-3">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#F5A524]">
                    Сезонне зберігання
                  </p>
                  <h2
                    style={{ textWrap: 'balance' }}
                    className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F4]"
                  >
                    Шинний готель TORQUE
                  </h2>
                  <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl">
                    Звільніть балкон чи гараж. Ми беремо на себе догляд, контроль умов
                    зберігання та підготовку ваших коліс до наступного сезону.
                  </p>
                </div>
              </RevealBlock>

              {/* 3-Step Timeline */}
              <div className="relative pl-6 sm:pl-8 space-y-8 border-l border-white/[0.1]">
                {HOTEL_STEPS.map((item, idx) => (
                  <motion.div
                    key={item.step}
                    initial={
                      prefersReduced ? false : { opacity: 0, x: -16, filter: 'blur(6px)' }
                    }
                    whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: idx * 0.12, ease: EASE_LUXURY }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] sm:-left-[39px] top-0.5 w-3.5 h-3.5 rounded-full bg-[#0A0A0B] border-2 border-[#F5A524]"
                    />
                    <p className="font-mono text-xs font-semibold text-[#F5A524] mb-1">
                      {item.step}. Крок
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#F5F5F4] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A1A1AA]">{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Pricing Subscription Cards */}
            <div className="lg:col-span-5">
              <RevealBlock delay={0.15}>
                <div className="rounded-2xl bg-[#121214] border border-white/[0.08] p-6 sm:p-8 space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-semibold text-[#F5F5F4]">
                      Тарифи на сезон (6 місяців)
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">
                      Ціна вказана за комплект із 4 коліс (з дисками або без)
                    </p>
                  </div>

                  <div className="space-y-3">
                    {HOTEL_TIERS.map((tier) => (
                      <div
                        key={tier.id}
                        className="flex items-center justify-between gap-4 rounded-xl bg-[#0A0A0B] border border-white/[0.08] p-4 hover:border-[#F5A524]/40 transition-colors"
                      >
                        <div className="space-y-0.5">
                          <p className="font-mono text-sm font-semibold text-[#F5A524]">
                            {tier.sizeRange}
                          </p>
                          <p className="text-sm font-medium text-[#F5F5F4]">
                            {tier.label}
                          </p>
                          <p className="text-xs text-[#A1A1AA]">{tier.note}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-display text-lg font-semibold tabular-nums text-[#F5F5F4]">
                            {formatUAH(tier.priceSeason)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <MagneticButton
                    variant="primary"
                    onClick={() => onBookService('hotel')}
                    className="w-full"
                  >
                    Забронювати місце у готелі
                  </MagneticButton>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
