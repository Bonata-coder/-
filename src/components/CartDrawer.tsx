import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Loader2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import { CatalogProduct } from '../data/catalog';
import { EASE_LUXURY, formatUAH, ProductImage } from './MotionPrimitives';

export interface CartItem {
  product: CatalogProduct;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [includeFitting, setIncludeFitting] = useState(true);
  const [deliveryType, setDeliveryType] = useState<'pickup' | 'novaposhta'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('+380 ');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'success'>('cart');
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const productsSubtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  // Winter tire sets of 4+ get free fitting per seasonal promo
  const fittingTotal = includeFitting
    ? items.reduce((sum, item) => {
        if (
          item.product.type === 'tire' &&
          item.product.season === 'winter' &&
          item.quantity >= 4
        ) {
          return sum;
        }
        const unitFit =
          item.product.type === 'tire'
            ? item.product.fittingPerTire
            : item.product.fittingPerWheel;
        return sum + unitFit * item.quantity;
      }, 0)
    : 0;

  const grandTotal = productsSubtotal + fittingTotal;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 650));
    setOrderNumber(`TQ-${Math.floor(10000 + Math.random() * 89999)}`);
    setCheckoutStep('success');
    onClearCart();
    setSubmitting(false);
  };

  const handleClose = () => {
    onClose();
    window.setTimeout(() => {
      if (checkoutStep === 'success') setCheckoutStep('cart');
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Кошик замовлення"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-in Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: EASE_LUXURY }}
            className="relative z-10 w-full max-w-md bg-[#121214] border-l border-white/[0.08] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#F5A524]" />
                <h2 className="font-display text-lg font-semibold text-[#F5F5F4]">
                  Кошик
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Закрити кошик"
                className="w-9 h-9 rounded-xl bg-[#1A1A1D] border border-white/[0.08] flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkoutStep === 'success' ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                  </div>
                  <p className="font-mono text-xs text-[#F5A524]">
                    Замовлення #{orderNumber}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#F5F5F4]">
                    Дякуємо за замовлення!
                  </h3>
                  <p className="text-sm text-[#A1A1AA]">
                    Менеджер TORQUE звʼяжеться з вами протягом 10 хвилин для підтвердження{' '}
                    {deliveryType === 'pickup'
                      ? 'часу візиту на сервіс'
                      : 'відділення Нової пошти'}
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-4 w-full h-11 rounded-xl bg-[#F5A524] text-[#0A0A0B] font-semibold text-sm cursor-pointer"
                  >
                    Повернутися до каталогу
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingBag className="w-10 h-10 text-[#A1A1AA]/40 mx-auto" />
                  <p className="font-display text-base font-medium text-[#F5F5F4]">
                    Кошик порожній
                  </p>
                  <p className="text-sm text-[#A1A1AA]">
                    Оберіть шини або диски з каталогу, щоб сформувати комплект.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex gap-3.5 rounded-2xl bg-[#0A0A0B] border border-white/[0.08] p-3.5"
                    >
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#121214] shrink-0">
                        <ProductImage
                          src={product.image}
                          alt={product.model}
                          title={product.model}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                              {product.brand}
                            </p>
                            <p className="text-sm font-semibold text-[#F5F5F4] truncate">
                              {product.model}
                            </p>
                            <p className="font-mono text-[11px] text-[#F5A524]">
                              {product.sizeLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Видалити ${product.model}`}
                            className="text-[#A1A1AA] hover:text-rose-400 transition-colors cursor-pointer p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 mt-3">
                          <div className="inline-flex items-center rounded-lg bg-[#121214] border border-white/[0.08]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, -1)}
                              aria-label="Зменшити кількість"
                              className="w-8 h-8 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F4] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center font-mono text-xs tabular-nums text-[#F5F5F4]">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(product.id, 1)}
                              aria-label="Збільшити кількість"
                              className="w-8 h-8 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F4] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-mono text-sm font-semibold tabular-nums text-[#F5F5F4]">
                            {formatUAH(product.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Fitting Option */}
                  <div className="rounded-xl bg-[#0A0A0B] border border-white/[0.08] p-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <Wrench className="w-4 h-4 text-[#F5A524] shrink-0" />
                      <div>
                        <p className="text-xs font-semibold text-[#F5F5F4]">
                          Додати шиномонтаж і балансування
                        </p>
                        <p className="text-[11px] text-[#A1A1AA]">
                          Для комплекту 4 зимових шин — 0 ₴
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={includeFitting}
                      onClick={() => setIncludeFitting((p) => !p)}
                      className={`relative w-10 h-5 rounded-full transition-colors cursor-pointer shrink-0 ${
                        includeFitting ? 'bg-[#F5A524]' : 'bg-white/[0.15]'
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-[#0A0A0B] transition-transform ${
                          includeFitting ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Quick Checkout Form */}
                  <form
                    id="cart-checkout-form"
                    onSubmit={handleCheckout}
                    className="space-y-3 pt-2"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setDeliveryType('pickup')}
                        className={`py-2 px-3 rounded-xl text-xs font-medium border cursor-pointer ${
                          deliveryType === 'pickup'
                            ? 'bg-[#F5A524]/15 border-[#F5A524]/50 text-[#F5A524]'
                            : 'bg-[#0A0A0B] border-white/[0.08] text-[#A1A1AA]'
                        }`}
                      >
                        Сервіс Київ
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeliveryType('novaposhta')}
                        className={`py-2 px-3 rounded-xl text-xs font-medium border cursor-pointer ${
                          deliveryType === 'novaposhta'
                            ? 'bg-[#F5A524]/15 border-[#F5A524]/50 text-[#F5A524]'
                            : 'bg-[#0A0A0B] border-white/[0.08] text-[#A1A1AA]'
                        }`}
                      >
                        Нова пошта
                      </button>
                    </div>

                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ваше імʼя"
                      className="w-full h-10 rounded-xl bg-[#0A0A0B] border border-white/[0.1] px-3.5 text-sm text-[#F5F5F4] placeholder:text-[#A1A1AA]/50 focus:border-[#F5A524] focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+380 67 000 00 00"
                      className="w-full h-10 rounded-xl bg-[#0A0A0B] border border-white/[0.1] px-3.5 font-mono text-sm text-[#F5F5F4] placeholder:text-[#A1A1AA]/50 focus:border-[#F5A524] focus:outline-none"
                    />
                  </form>
                </div>
              )}
            </div>

            {/* Footer Totals */}
            {items.length > 0 && checkoutStep === 'cart' && (
              <div className="p-6 border-t border-white/[0.08] bg-[#0A0A0B] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#A1A1AA]">
                    <span>Товари</span>
                    <span className="font-mono tabular-nums text-[#F5F5F4]">
                      {formatUAH(productsSubtotal)}
                    </span>
                  </div>
                  {includeFitting && (
                    <div className="flex justify-between text-[#A1A1AA]">
                      <span>Шиномонтаж</span>
                      <span className="font-mono tabular-nums text-[#F5A524]">
                        {fittingTotal === 0 ? 'Безкоштовно' : formatUAH(fittingTotal)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-baseline pt-2 border-t border-white/[0.08]">
                    <span className="font-medium text-[#F5F5F4]">Разом до сплати</span>
                    <span className="font-display text-xl font-semibold tabular-nums text-[#F5A524]">
                      {formatUAH(grandTotal)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="cart-checkout-form"
                  disabled={submitting}
                  className="w-full h-12 rounded-xl bg-[#F5A524] text-[#0A0A0B] font-semibold text-sm hover:bg-[#f7b13d] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Оформлюємо...</span>
                    </>
                  ) : (
                    <span>Оформити замовлення</span>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
