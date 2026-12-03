import React from 'react';
import { Clock, CreditCard, MapPin, Navigation, Phone, Truck } from 'lucide-react';
import { RevealBlock } from './MotionPrimitives';

export function Footer() {
  return (
    <footer
      id="contacts"
      className="relative pt-16 pb-10 border-t border-white/[0.08] bg-[#070708]"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
        <RevealBlock>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Brand, Contact Info, Hours, Payments & Delivery */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="font-display text-2xl font-bold tracking-[-0.04em] text-[#F5F5F4] block">
                  TORQUE
                </span>
                <p className="text-sm leading-relaxed text-[#A1A1AA] max-w-md">
                  Преміальний центр продажу шин, кованих дисків та безконтактного
                  шиномонтажу. Офіційна гарантія, власний склад у Києві та щоденна
                  відправка по Україні.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#F5A524]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Адреса сервісу</span>
                  </p>
                  <p className="text-sm font-medium text-[#F5F5F4]">
                    м. Київ, Столичне шосе, 104
                  </p>
                  <p className="text-xs text-[#A1A1AA]">
                    Зручний заїзд з боку Південного мосту, 6 підйомників
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#F5A524]">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Графік роботи</span>
                  </p>
                  <p className="text-sm font-mono tabular-nums text-[#F5F5F4]">
                    Пн – Сб: 08:30 – 20:00
                  </p>
                  <p className="text-sm font-mono tabular-nums text-[#A1A1AA]">
                    Нд: 09:30 – 18:00
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#F5A524]">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Звʼязок</span>
                  </p>
                  <a
                    href="tel:+380443904510"
                    className="block text-base font-mono font-semibold tabular-nums text-[#F5F5F4] hover:text-[#F5A524] transition-colors"
                  >
                    +38 (044) 390-45-10
                  </a>
                  {/* Messengers & Socials */}
                  <div className="flex items-center gap-2.5 pt-1">
                    <a
                      href="https://t.me"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Telegram TORQUE"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121214] border border-white/[0.08] text-xs font-medium text-[#F5F5F4] hover:border-[#F5A524]/50 transition-colors"
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-[#38BDF8]">
                        <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
                      </svg>
                      <span>Telegram</span>
                    </a>
                    <a
                      href="https://viber.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Viber TORQUE"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121214] border border-white/[0.08] text-xs font-medium text-[#F5F5F4] hover:border-[#F5A524]/50 transition-colors"
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-purple-400">
                        <path d="M12 2C6.48 2 2 5.92 2 10.75c0 2.75 1.46 5.21 3.74 6.81V22l4.18-2.3c.67.12 1.37.18 2.08.18 5.52 0 10-3.92 10-8.75S17.52 2 12 2zm4.82 11.98c-.21.58-1.22 1.11-1.69 1.16-.45.05-.99.07-1.6-.13-.37-.12-.85-.28-1.46-.54-2.58-1.11-4.26-3.71-4.39-3.88-.13-.17-1.05-1.39-1.05-2.66 0-1.26.66-1.88.9-2.14.23-.26.51-.32.68-.32h.49c.16 0 .37-.06.58.44.21.51.73 1.78.79 1.91.07.13.11.28.02.45-.09.17-.13.28-.26.43-.13.15-.27.33-.39.45-.13.13-.26.27-.11.53.15.26.67 1.1 1.44 1.78.99.88 1.82 1.15 2.08 1.28.26.13.41.11.56-.07.15-.17.64-.75.81-1.01.17-.26.34-.21.58-.13.24.09 1.52.72 1.78.85.26.13.43.19.49.3.07.11.07.64-.14 1.22z" />
                      </svg>
                      <span>Viber</span>
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram TORQUE"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121214] border border-white/[0.08] text-xs font-medium text-[#F5F5F4] hover:border-[#F5A524]/50 transition-colors"
                    >
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>

                {/* Delivery & Installments */}
                <div className="space-y-3">
                  <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#F5A524]">
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Оплата та доставка</span>
                  </p>
                  <div className="space-y-2 text-xs text-[#A1A1AA]">
                    <p className="flex items-center gap-2 text-[#F5F5F4]">
                      <span className="font-semibold">Monobank</span>
                      <span className="text-white/25">·</span>
                      <span className="font-semibold">ПриватБанк</span>
                      <span className="text-[#A1A1AA]">«Оплата частинами»</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Truck className="w-3.5 h-3.5 text-[#F5A524] shrink-0" />
                      <span>Доставка Новою поштою по всій Україні в день замовлення</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Dark Embedded Architectural Map */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[290px] rounded-2xl bg-[#121214] border border-white/[0.08] overflow-hidden flex flex-col justify-between">
                {/* Dark Stylized Vector Map of Kyiv / Stolychne Highway */}
                <svg
                  viewBox="0 0 640 340"
                  className="absolute inset-0 w-full h-full object-cover"
                  role="img"
                  aria-label="Карта проїзду до сервісу TORQUE: Київ, Столичне шосе, 104"
                >
                  <rect width="640" height="340" fill="#0E0E11" />
                  {/* Subtle city block grid */}
                  <g stroke="rgba(255,255,255,0.035)" strokeWidth="1">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <line key={`v-${i}`} x1={i * 58} y1="0" x2={i * 58} y2="340" />
                    ))}
                    {Array.from({ length: 7 }).map((_, i) => (
                      <line key={`h-${i}`} x1="0" y1={i * 54} x2="640" y2={i * 54} />
                    ))}
                  </g>

                  {/* Dnipro River silhouette */}
                  <path
                    d="M 480 0 C 460 95, 510 190, 540 340 L 640 340 L 640 0 Z"
                    fill="#141820"
                  />

                  {/* Secondary Roads */}
                  <path
                    d="M 0 110 L 340 165 L 495 140"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="5"
                  />
                  <path
                    d="M 160 0 L 245 340"
                    fill="none"
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="4"
                  />

                  {/* Main Arterial: Столичне шосе */}
                  <path
                    d="M 290 0 C 315 110, 340 215, 395 340"
                    fill="none"
                    stroke="#27272D"
                    strokeWidth="12"
                  />
                  <path
                    d="M 290 0 C 315 110, 340 215, 395 340"
                    fill="none"
                    stroke="rgba(245,165,36,0.35)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />

                  {/* Highway label */}
                  <text
                    x="220"
                    y="75"
                    fill="#71717A"
                    fontSize="11"
                    fontFamily="Inter, sans-serif"
                  >
                    Південний міст
                  </text>
                  <text
                    x="355"
                    y="238"
                    fill="#A1A1AA"
                    fontSize="12"
                    fontFamily="Inter, sans-serif"
                    transform="rotate(66 355 238)"
                  >
                    Столичне шосе
                  </text>
                  <text
                    x="530"
                    y="175"
                    fill="#52525B"
                    fontSize="12"
                    fontFamily="Inter, sans-serif"
                  >
                    р. Дніпро
                  </text>

                  {/* Glowing Amber Pin at TORQUE hub */}
                  <circle cx="332" cy="166" r="36" fill="rgba(245,165,36,0.12)" />
                  <circle cx="332" cy="166" r="14" fill="rgba(245,165,36,0.28)" />
                  <circle
                    cx="332"
                    cy="166"
                    r="7"
                    fill="#F5A524"
                    stroke="#0A0A0B"
                    strokeWidth="2.5"
                  />
                </svg>

                {/* Overlay Header & Bottom Route Bar */}
                <div className="relative z-10 p-4 flex items-start justify-between">
                  <div className="rounded-xl bg-[#0A0A0B]/90 backdrop-blur-md border border-white/[0.08] px-3.5 py-2">
                    <p className="font-display text-xs font-semibold text-[#F5F5F4]">
                      TORQUE Service Hub
                    </p>
                    <p className="font-mono text-[11px] text-[#A1A1AA] mt-0.5">
                      50.369° N, 30.551° E
                    </p>
                  </div>
                </div>

                <div className="relative z-10 p-4 flex items-center justify-between gap-3 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/85 to-transparent">
                  <div className="text-xs text-[#A1A1AA]">
                    Парковка на 18 авто · Кімната очікування з кавою
                  </div>
                  <a
                    href="https://maps.google.com/?q=50.369,30.551"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5A524] text-[#0A0A0B] text-xs font-semibold hover:bg-[#f7b13d] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Маршрут</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} TORQUE. Усі права захищено.</p>
          <p>Шини, ковані диски та професійний шиномонтаж у Києві</p>
        </div>
      </div>
    </footer>
  );
}
