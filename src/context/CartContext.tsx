import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductBySlug, type PreviewSpread, type Product } from '../data/catalog';
import { trackAddToCart } from '../lib/analytics';

const BAG_STORAGE_KEY = 'doran_press_bag_v1';

interface DemoCheckoutState {
  isOpen: boolean;
  items: Product[];
  mode: 'single' | 'multi';
}

interface LightboxState {
  isOpen: boolean;
  spreads: PreviewSpread[];
  index: number;
}

interface CartContextValue {
  items: Product[];
  itemCount: number;
  subtotal: number;
  isBagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addToBag: (product: Product, openDrawer?: boolean) => void;
  removeFromBag: (slug: string) => void;
  clearBag: () => void;
  isInBag: (slug: string) => boolean;
  demoCheckout: DemoCheckoutState;
  openDemoCheckout: (items: Product[], mode?: 'single' | 'multi') => void;
  closeDemoCheckout: () => void;
  lightbox: LightboxState;
  openLightbox: (spreads: PreviewSpread[], initialIndex?: number) => void;
  closeLightbox: () => void;
  setLightboxIndex: (index: number) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStoredSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry): entry is string => typeof entry === 'string');
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [slugs, setSlugs] = useState<string[]>(() => readStoredSlugs());
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [demoCheckout, setDemoCheckout] = useState<DemoCheckoutState>({
    isOpen: false,
    items: [],
    mode: 'single',
  });
  const [lightbox, setLightbox] = useState<LightboxState>({
    isOpen: false,
    spreads: [],
    index: 0,
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(slugs));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }
  }, [slugs]);

  const items = useMemo(
    () =>
      slugs
        .map((slug) => getProductBySlug(slug))
        .filter((p): p is Product => Boolean(p && !p.comingSoon)),
    [slugs],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price, 0),
    [items],
  );

  const openBag = useCallback(() => setIsBagOpen(true), []);
  const closeBag = useCallback(() => setIsBagOpen(false), []);

  const addToBag = useCallback((product: Product, openDrawer = true) => {
    if (product.comingSoon) return;
    setSlugs((prev) => {
      if (prev.includes(product.slug)) return prev;
      trackAddToCart(product);
      return [...prev, product.slug];
    });
    if (openDrawer) {
      setIsBagOpen(true);
    }
  }, []);

  const removeFromBag = useCallback((slug: string) => {
    setSlugs((prev) => prev.filter((item) => item !== slug));
  }, []);

  const clearBag = useCallback(() => {
    setSlugs([]);
  }, []);

  const isInBag = useCallback(
    (slug: string) => slugs.includes(slug),
    [slugs],
  );

  const openDemoCheckout = useCallback((checkoutItems: Product[], mode?: 'single' | 'multi') => {
    setDemoCheckout({
      isOpen: true,
      items: checkoutItems,
      mode: mode ?? (checkoutItems.length > 1 ? 'multi' : 'single'),
    });
  }, []);

  const closeDemoCheckout = useCallback(() => {
    setDemoCheckout((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const openLightbox = useCallback((spreads: PreviewSpread[], initialIndex = 0) => {
    if (spreads.length === 0) return;
    setLightbox({
      isOpen: true,
      spreads,
      index: Math.max(0, Math.min(initialIndex, spreads.length - 1)),
    });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const setLightboxIndex = useCallback((index: number) => {
    setLightbox((prev) => {
      if (prev.spreads.length === 0) return prev;
      const wrapped = (index + prev.spreads.length) % prev.spreads.length;
      return { ...prev, index: wrapped };
    });
  }, []);

  const value: CartContextValue = {
    items,
    itemCount: items.length,
    subtotal,
    isBagOpen,
    openBag,
    closeBag,
    addToBag,
    removeFromBag,
    clearBag,
    isInBag,
    demoCheckout,
    openDemoCheckout,
    closeDemoCheckout,
    lightbox,
    openLightbox,
    closeLightbox,
    setLightboxIndex,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
