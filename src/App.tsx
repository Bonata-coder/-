import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BookingSection } from './components/BookingSection';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CatalogFilterState, CatalogSection } from './components/CatalogSection';
import { CompareDrawer } from './components/CompareDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection, SelectorFilterPayload } from './components/HeroSection';
import { ServicesAndHotel } from './components/ServicesAndHotel';
import { SocialProofAndFaq } from './components/SocialProofAndFaq';
import { StatsAndOffer } from './components/StatsAndOffer';
import { TorqueClubSection } from './components/TorqueClubSection';
import { WheelVisualizer } from './components/WheelVisualizer';
import { CatalogProduct, TIRES } from './data/catalog';

const DEFAULT_FILTERS: CatalogFilterState = {
  tab: 'tire',
  brands: [],
  season: 'all',
  finish: 'all',
  diameter: 'all',
  maxPrice: 20000,
  studdedOnly: false,
  forgedOnly: false,
  newArrivalsOnly: false,
};

export default function App() {
  const [filters, setFilters] = useState<CatalogFilterState>(DEFAULT_FILTERS);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: TIRES[0], quantity: 4 },
  ]);
  const [cartOpen, setCartOpen] = useState(false);

  const [compareItems, setCompareItems] = useState<CatalogProduct[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const [selectedServiceId, setSelectedServiceId] = useState('fitting');

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplySelector = (payload: SelectorFilterPayload) => {
    setFilters({
      ...DEFAULT_FILTERS,
      tab: payload.tab,
      diameter: payload.diameter ?? 'all',
      season: payload.season ?? 'all',
      exactWidth: payload.width,
      exactProfile: payload.profile,
      maxPrice: payload.tab === 'tire' ? 20000 : 65000,
      selectorBanner: payload.summaryLabel,
    });
    scrollToSection('#catalog');
  };

  const handleSelectWinterOffer = () => {
    setFilters({
      ...DEFAULT_FILTERS,
      tab: 'tire',
      season: 'winter',
      selectorBanner: 'Зимові шини · Монтаж безкоштовно',
    });
    scrollToSection('#catalog');
  };

  const handleSelectWheelInCatalog = (brand: string) => {
    const brandMap: Record<string, string> = {
      TORQUE: 'Forgiato',
    };
    const resolvedBrand = brandMap[brand] ?? brand;
    setFilters({
      ...DEFAULT_FILTERS,
      tab: 'wheel',
      brands: [resolvedBrand],
      maxPrice: 65000,
      selectorBanner: `Диски ${resolvedBrand}`,
    });
    scrollToSection('#catalog');
  };

  const handleAddToCart = (product: CatalogProduct, quantity = 4) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const handleUpdateCartQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleToggleCompare = (product: CatalogProduct) => {
    setCompareItems((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), product];
      }
      return [...prev, product];
    });
  };

  const handleBookService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToSection('#booking');
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0A0A0B] text-[#F5F5F4] selection:bg-[#F5A524]/30">
        {/* Subtle film-grain noise overlay */}
        <div
          aria-hidden="true"
          className="torque-grain pointer-events-none fixed inset-0 z-[60] opacity-70"
        />

        <Header
          cartCount={totalCartCount}
          onOpenCart={() => setCartOpen(true)}
          onBookClick={() => scrollToSection('#booking')}
          onNavigateTab={(tab) =>
            setFilters({
              ...DEFAULT_FILTERS,
              tab,
              maxPrice: tab === 'tire' ? 20000 : 65000,
            })
          }
        />

        <main>
          <HeroSection onApplySelector={handleApplySelector} />

          <StatsAndOffer onSelectWinterOffer={handleSelectWinterOffer} />

          <CatalogSection
            filters={filters}
            onChangeFilters={setFilters}
            onResetFilters={() =>
              setFilters({
                ...DEFAULT_FILTERS,
                tab: filters.tab,
                maxPrice: filters.tab === 'tire' ? 20000 : 65000,
              })
            }
            onAddToCart={handleAddToCart}
            compareIds={compareItems.map((i) => i.id)}
            onToggleCompare={handleToggleCompare}
          />

          <WheelVisualizer onSelectWheelInCatalog={handleSelectWheelInCatalog} />

          <ServicesAndHotel onBookService={handleBookService} />

          <TorqueClubSection />

          <BookingSection
            selectedServiceId={selectedServiceId}
            onSelectServiceId={setSelectedServiceId}
          />

          <SocialProofAndFaq />
        </main>

        <Footer />

        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cartItems}
          onUpdateQty={handleUpdateCartQty}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={() => setCartItems([])}
        />

        <CompareDrawer
          items={compareItems}
          isOpen={compareOpen}
          onOpen={() => setCompareOpen(true)}
          onClose={() => setCompareOpen(false)}
          onRemove={(id) =>
            setCompareItems((prev) => prev.filter((item) => item.id !== id))
          }
          onClear={() => {
            setCompareItems([]);
            setCompareOpen(false);
          }}
          onAddToCart={(product) => {
            handleAddToCart(product, 4);
            setCartOpen(true);
          }}
        />
      </div>
    </MotionConfig>
  );
}
