/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ActivistSection } from './components/ActivistSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { EcoChatbot } from './components/EcoChatbot';
import { EducationSection } from './components/EducationSection';
import { EnergyCampaignSection } from './components/EnergyCampaignSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { ECO_PRODUCTS, type EcoProduct, type ProductCategory } from './data/content';

const CART_STORAGE_KEY = 'bumilestari_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { id: string; quantity: number }[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = ECO_PRODUCTS.find((p) => p.id === entry.id);
        if (!product || typeof entry.quantity !== 'number' || entry.quantity <= 0) {
          return null;
        }
        return { product, quantity: Math.min(99, Math.floor(entry.quantity)) };
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

export default function App() {
  const [catalogFilter, setCatalogFilter] = useState<ProductCategory>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      const compact = cartItems.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [cartItems]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of cartItems) {
      map[item.product.id] = item.quantity;
    }
    return map;
  }, [cartItems]);

  const handleAddToCart = (product: EcoProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(99, item.quantity + 1) }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.querySelector(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigateWithFilter = (sectionId: string, filter?: ProductCategory) => {
    if (filter) {
      setCatalogFilter(filter);
    }
    scrollToSection(sectionId);
  };

  const handleExploreGreenTech = (filter: ProductCategory) => {
    setCatalogFilter(filter);
    scrollToSection('#katalog');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#1B4332]">
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection />
        <EducationSection onNavigateWithFilter={handleNavigateWithFilter} />
        <EnergyCampaignSection onExploreGreenTech={handleExploreGreenTech} />
        <ProductCatalogSection
          activeFilter={catalogFilter}
          onFilterChange={setCatalogFilter}
          onAddToCart={handleAddToCart}
          cartQuantities={cartQuantities}
          onOpenCart={() => setIsCartOpen(true)}
        />
        <ActivistSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <EcoChatbot />
    </div>
  );
}
