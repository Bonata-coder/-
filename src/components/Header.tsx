import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { MagneticButton } from './MotionPrimitives';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onBookClick: () => void;
  onNavigateTab: (tab: 'tire' | 'wheel') => void;
}

const NAV_LINKS = [
  { label: 'Шини', href: '#catalog', tab: 'tire' as const },
  { label: 'Диски', href: '#catalog', tab: 'wheel' as const },
  { label: 'Шиномонтаж', href: '#services', tab: null },
  { label: 'Шинний готель', href: '#tire-hotel', tab: null },
  { label: 'Контакти', href: '#contacts', tab: null },
];

export function Header({
  cartCount,
  onOpenCart,
  onBookClick,
  onNavigateTab,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    tab: 'tire' | 'wheel' | null
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (tab) {
      onNavigateTab(tab);
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0B]/85 backdrop-blur-xl border-b border-white/[0.08] py-3'
          : 'bg-transparent border-b border-transparent py-4'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero', null)}
          className="font-display text-xl sm:text-2xl font-bold tracking-[-0.04em] text-[#F5F5F4] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A524] rounded"
        >
          TORQUE
        </a>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Головна навігація"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href, item.tab)}
              className="relative py-1 text-[#A1A1AA] hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#F5A524] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:text-[#F5A524]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Action Controls */}
        <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <a
            href="tel:+380443904510"
            className="hidden xl:inline-flex items-center gap-2 text-sm font-mono tabular-nums text-[#A1A1AA] hover:text-[#F5F5F4] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#F5A524]" />
            <span>+38 (044) 390-45-10</span>
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Відкрити кошик, товарів: ${cartCount}`}
            className="relative inline-flex items-center justify-center h-10 w-10 sm:w-auto sm:px-3.5 rounded-xl bg-[#121214] border border-white/[0.08] text-[#F5F5F4] hover:border-[#F5A524]/40 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A524]"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline ml-2 text-xs font-medium whitespace-nowrap">
              Кошик
            </span>
            {cartCount > 0 && (
              <span className="ml-1.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#F5A524] text-[#0A0A0B] text-[11px] font-bold tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <MagneticButton
            variant="primary"
            onClick={onBookClick}
            className="hidden sm:inline-flex !py-2.5 !px-4 text-xs sm:text-sm"
          >
            Записатися
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-xl bg-[#121214] border border-white/[0.08] text-[#F5F5F4] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-[#0A0A0B]/95 backdrop-blur-2xl border-b border-white/[0.08] px-4 pt-3 pb-6"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href, item.tab)}
                  className="py-3 px-3 rounded-xl text-base font-medium text-[#F5F5F4] hover:bg-white/[0.04] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-white/[0.08] flex flex-col gap-3">
              <a
                href="tel:+380443904510"
                className="flex items-center gap-2.5 px-3 py-2 text-sm font-mono tabular-nums text-[#A1A1AA]"
              >
                <Phone className="w-4 h-4 text-[#F5A524]" />
                <span>+38 (044) 390-45-10</span>
              </a>
              <MagneticButton
                variant="primary"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full"
              >
                Записатися на шиномонтаж
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
