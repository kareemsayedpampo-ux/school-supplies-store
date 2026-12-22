import { useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { ProductCard } from './components/ProductCard';
import { StoreFooter } from './components/StoreFooter';
import { StoreHeader } from './components/StoreHeader';
import { StoreHero } from './components/StoreHero';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from './data/products';

const CART_STORAGE_KEY = 'maktabat_alnajah_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{ id: string; quantity: number }>;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product || typeof entry.quantity !== 'number' || entry.quantity < 1) return null;
        return { product, quantity: Math.floor(entry.quantity) };
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'الكل' | ProductCategory>('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const productsSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      const compact = cart.map((item) => ({ id: item.product.id, quantity: item.quantity }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'الكل' || product.category === selectedCategory;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const getProductQuantity = (productId: string) =>
    cart.find((item) => item.product.id === productId)?.quantity ?? 0;

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const scrollToProducts = () => {
    productsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setSelectedCategory('الكل');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--store-canvas)] text-[var(--store-text)]">
      <StoreHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <StoreHero onBrowseProducts={scrollToProducts} />

        <section
          id="products-section"
          ref={productsSectionRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 scroll-mt-24"
        >
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--store-text)]">
                تصفح المنتجات
              </h2>
              <p className="text-sm sm:text-base text-[var(--store-muted)] mt-1">
                اختر القسم المناسب أو ابحث مباشرة من الشريط العلوي
              </p>
            </div>
            <div className="text-sm text-[var(--store-muted)] tabular-nums">
              عرض {filteredProducts.length} من {PRODUCTS.length} منتج
            </div>
          </div>

          {/* Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="تصفية المنتجات حسب التصنيف"
            className="flex flex-wrap items-center gap-2.5 pb-8 mb-8 border-b border-[var(--store-border)]"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`h-11 px-4 sm:px-5 rounded-lg text-sm font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 border ${
                    isActive
                      ? 'bg-[var(--store-blue)] border-[var(--store-blue)] text-white'
                      : 'bg-[var(--store-surface)] border-[var(--store-border)] text-[var(--store-text)] hover:border-[var(--store-blue)] hover:text-[var(--store-blue)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="bg-[var(--store-surface)] border border-[var(--store-border)] rounded-xl py-16 px-6 text-center space-y-4">
              <h3 className="text-xl font-bold text-[var(--store-text)]">
                لا توجد منتجات مطابقة للبحث
              </h3>
              <p className="text-sm sm:text-base text-[var(--store-muted)] max-w-md mx-auto">
                جرّب البحث بكلمة مختلفة أو اعرض جميع المنتجات في المتجر.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="h-12 px-7 rounded-lg bg-[var(--store-blue)] hover:bg-[var(--store-blue-hover)] text-white text-sm sm:text-base font-bold cursor-pointer transition-colors"
              >
                عرض جميع المنتجات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantityInCart={getProductQuantity(product.id)}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <StoreFooter />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
