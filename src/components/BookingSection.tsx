import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { SERVICES } from '../data/catalog';
import { EASE_LUXURY, formatUAH, MagneticButton, RevealBlock } from './MotionPrimitives';

interface BookingSectionProps {
  selectedServiceId: string;
  onSelectServiceId: (id: string) => void;
}

const TIME_SLOTS = [
  '09:00',
  '10:30',
  '12:00',
  '13:30',
  '15:00',
  '16:30',
  '18:00',
  '19:00',
];

const UA_WEEKDAYS = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
const UA_MONTHS = [
  'січня',
  'лютого',
  'березня',
  'квітня',
  'травня',
  'червня',
  'липня',
  'серпня',
  'вересня',
  'жовтня',
  'листопада',
  'грудня',
];

export function BookingSection({
  selectedServiceId,
  onSelectServiceId,
}: BookingSectionProps) {
  const days = useMemo(() => {
    const list: { key: string; weekday: string; dayNum: number; label: string }[] = [];
    const base = new Date();
    for (let i = 0; i < 10; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      list.push({
        key,
        weekday: i === 0 ? 'Сьогодні' : UA_WEEKDAYS[d.getDay()],
        dayNum: d.getDate(),
        label: `${d.getDate()} ${UA_MONTHS[d.getMonth()]}`,
      });
    }
    return list;
  }, []);

  const [selectedDayKey, setSelectedDayKey] = useState(days[1]?.key ?? days[0].key);
  const [selectedTime, setSelectedTime] = useState('12:00');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+380 ');
  const [carInfo, setCarInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  const activeDay = days.find((d) => d.key === selectedDayKey) ?? days[0];
  const activeService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setErrorMsg('Вкажіть ваше імʼя');
      return;
    }
    if (digits.length < 10) {
      setErrorMsg('Введіть коректний номер телефону (+380...)');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    const randomCode = `TRQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingCode(randomCode);
    setSubmitting(false);
  };

  return (
    <section id="booking" className="relative py-16 lg:py-24 border-t border-white/[0.08]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <RevealBlock>
          <div className="space-y-2 max-w-2xl mb-10">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#F5A524]">
              Онлайн-запис
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F5F5F4]"
            >
              Забронюйте зручний час у боксі
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA]">
              Без черг та очікування — вільний підйомник буде готовий точно до вашого візиту.
            </p>
          </div>
        </RevealBlock>

        <RevealBlock delay={0.1}>
          <div className="rounded-2xl bg-[#121214] border border-white/[0.08] p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              {bookingCode ? (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE_LUXURY }}
                  className="py-10 text-center max-w-lg mx-auto space-y-5"
                >
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 18 }}
                    className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center mx-auto"
                  >
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </motion.div>
                  <div className="space-y-2">
                    <p className="font-mono text-xs uppercase tracking-widest text-[#F5A524]">
                      Запис підтверджено · {bookingCode}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#F5F5F4]">
                      Чекаємо на вас {activeDay.label} о {selectedTime}
                    </h3>
                    <p className="text-sm text-[#A1A1AA]">
                      Послуга: <strong className="text-[#F5F5F4]">{activeService.title}</strong>.
                      Деталі маршруту та нагадування надіслано на номер {phone}.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBookingCode(null);
                      setName('');
                      setCarInfo('');
                    }}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#1A1A1D] border border-white/[0.1] text-sm font-medium text-[#F5F5F4] hover:border-[#F5A524]/50 transition-colors cursor-pointer"
                  >
                    Створити ще один запис
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="booking-form"
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10"
                >
                  {/* Left: Service, Calendar Date, Time Slots */}
                  <div className="lg:col-span-7 space-y-7">
                    {/* Service Selection */}
                    <div className="space-y-3">
                      <label className="text-xs font-medium uppercase tracking-wider text-[#A1A1AA] block">
                        1. Оберіть послугу
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {SERVICES.map((svc) => {
                          const active = svc.id === selectedServiceId;
                          return (
                            <button
                              key={svc.id}
                              type="button"
                              onClick={() => onSelectServiceId(svc.id)}
                              className={`flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left border transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#F5A524]/15 border-[#F5A524]/60 text-[#F5F5F4]'
                                  : 'bg-[#0A0A0B] border-white/[0.08] text-[#A1A1AA] hover:text-[#F5F5F4]'
                              }`}
                            >
                              <span className="text-sm font-medium truncate">
                                {svc.title}
                              </span>
                              <span className="font-mono text-xs tabular-nums text-[#F5A524] shrink-0">
                                від {formatUAH(svc.priceFrom)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Date Picker */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                          <Calendar className="w-3.5 h-3.5 text-[#F5A524]" />
                          2. Оберіть дату
                        </span>
                        <span className="text-xs text-[#F5F5F4] font-medium">
                          {activeDay.label}
                        </span>
                      </div>
                      <div className="grid grid-cols-5 gap-2">
                        {days.map((d) => {
                          const active = d.key === selectedDayKey;
                          return (
                            <button
                              key={d.key}
                              type="button"
                              onClick={() => setSelectedDayKey(d.key)}
                              className={`flex flex-col items-center justify-center py-2.5 px-1 rounded-xl border transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#F5A524] border-[#F5A524] text-[#0A0A0B]'
                                  : 'bg-[#0A0A0B] border-white/[0.08] text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F5F4]'
                              }`}
                            >
                              <span className="text-[11px] font-medium leading-tight">
                                {d.weekday}
                              </span>
                              <span className="font-mono text-base font-semibold tabular-nums mt-0.5">
                                {d.dayNum}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div className="space-y-3">
                      <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#A1A1AA]">
                        <Clock className="w-3.5 h-3.5 text-[#F5A524]" />
                        3. Доступний час
                      </span>
                      <div className="grid grid-cols-4 gap-2">
                        {TIME_SLOTS.map((slot) => {
                          const active = slot === selectedTime;
                          const busy = slot === '10:30'; // Realistic single busy slot
                          return (
                            <button
                              key={slot}
                              type="button"
                              disabled={busy}
                              onClick={() => setSelectedTime(slot)}
                              className={`py-2.5 rounded-xl font-mono text-sm tabular-nums border transition-all ${
                                busy
                                  ? 'bg-[#0A0A0B]/40 border-white/[0.04] text-[#A1A1AA]/30 line-through cursor-not-allowed'
                                  : active
                                  ? 'bg-[#F5A524]/15 border-[#F5A524] text-[#F5A524] font-semibold cursor-pointer'
                                  : 'bg-[#0A0A0B] border-white/[0.08] text-[#F5F5F4] hover:border-white/25 cursor-pointer'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right: Contact Form */}
                  <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[#0A0A0B] border border-white/[0.08] p-6 space-y-5">
                    <div className="space-y-4">
                      <h3 className="font-display text-lg font-semibold text-[#F5F5F4]">
                        Контактні дані
                      </h3>

                      <label className="block space-y-1.5">
                        <span className="text-xs text-[#A1A1AA]">Ваше імʼя *</span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Олександр"
                          className="w-full h-11 rounded-xl bg-[#121214] border border-white/[0.1] px-4 text-sm text-[#F5F5F4] placeholder:text-[#A1A1AA]/45 focus:border-[#F5A524] focus:outline-none"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs text-[#A1A1AA]">Номер телефону *</span>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+380 67 000 00 00"
                          className="w-full h-11 rounded-xl bg-[#121214] border border-white/[0.1] px-4 font-mono text-sm text-[#F5F5F4] placeholder:text-[#A1A1AA]/45 focus:border-[#F5A524] focus:outline-none"
                        />
                      </label>

                      <label className="block space-y-1.5">
                        <span className="text-xs text-[#A1A1AA]">
                          Автомобіль або держномер (необовʼязково)
                        </span>
                        <input
                          type="text"
                          value={carInfo}
                          onChange={(e) => setCarInfo(e.target.value)}
                          placeholder="BMW X5 · AA 1234 BB"
                          className="w-full h-11 rounded-xl bg-[#121214] border border-white/[0.1] px-4 text-sm text-[#F5F5F4] placeholder:text-[#A1A1AA]/45 focus:border-[#F5A524] focus:outline-none"
                        />
                      </label>

                      {errorMsg && (
                        <p className="text-xs text-rose-400">{errorMsg}</p>
                      )}
                    </div>

                    <div className="space-y-3 pt-4 border-t border-white/[0.08]">
                      <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                        <span>Обраний візит</span>
                        <span className="font-mono text-[#F5F5F4]">
                          {activeDay.label}, {selectedTime}
                        </span>
                      </div>

                      <MagneticButton
                        type="submit"
                        variant="primary"
                        disabled={submitting}
                        className="w-full h-12"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Бронюємо бокс...</span>
                          </>
                        ) : (
                          <span>Підтвердити запис</span>
                        )}
                      </MagneticButton>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
