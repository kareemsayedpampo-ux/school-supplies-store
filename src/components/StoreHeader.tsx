import { Search, ShoppingBag, X } from 'lucide-react';
import { STORE_CONFIG } from '../data/products';

interface StoreHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function StoreHeader({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
}: StoreHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[var(--store-surface)] border-b border-[var(--store-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop & Tablet Single Row */}
        <div className="h-16 sm:h-[72px] flex items-center justify-between gap-4 sm:gap-8">
          {/* Store Name Wordmark */}
          <a
            href="#top"
            className="text-xl sm:text-2xl font-bold text-[var(--store-blue)] whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          >
            {STORE_CONFIG.name}
          </a>

          {/* Instant Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-lg relative">
            <Search
              className="w-5 h-5 text-[var(--store-muted)] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.75}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث عن شنطة، كشكول، قلم أو أداة هندسية..."
              aria-label="ابحث عن المنتجات"
              className="w-full h-11 pr-11 pl-10 rounded-lg bg-[var(--store-studio)] border border-[var(--store-border)] text-sm text-[var(--store-text)] placeholder:text-[var(--store-muted)] focus:bg-[var(--store-surface)] focus:border-[var(--store-blue)] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="مسح البحث"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[var(--store-muted)] hover:text-[var(--store-text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Shopping Cart Button */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`فتح سلة المشتريات، ${cartCount} قطعة`}
            className="relative inline-flex items-center gap-2.5 h-11 px-4 sm:px-5 rounded-lg bg-[var(--store-blue)] text-white text-sm font-semibold hover:bg-[var(--store-blue-hover)] cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.85} />
            <span className="hidden sm:inline">السلة</span>
            <span className="inline-flex items-center justify-center min-w-[24px] h-6 px-1.5 rounded-full bg-[var(--store-orange)] text-white text-xs font-bold tabular-nums">
              {cartCount}
            </span>
          </button>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-3 relative">
          <Search
            className="w-5 h-5 text-[var(--store-muted)] absolute right-3.5 top-1/2 -translate-y-[calc(50%+6px)] pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="ابحث عن أي منتج..."
            aria-label="ابحث عن المنتجات"
            className="w-full h-11 pr-11 pl-10 rounded-lg bg-[var(--store-studio)] border border-[var(--store-border)] text-base text-[var(--store-text)] placeholder:text-[var(--store-muted)] focus:bg-[var(--store-surface)] focus:border-[var(--store-blue)] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="مسح البحث"
              className="absolute left-2.5 top-1/2 -translate-y-[calc(50%+6px)] p-1.5 text-[var(--store-muted)] hover:text-[var(--store-text)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
