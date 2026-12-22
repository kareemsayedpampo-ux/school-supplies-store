import { useEffect, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { STORE_CONFIG, type Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, quantityInCart, onAddToCart }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 1200);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
  };

  return (
    <article className="group flex flex-col h-full bg-[var(--store-surface)] border border-[var(--store-border)] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Product Visual */}
      <div className="relative">
        <ProductVisual product={product} className="w-full aspect-[4/3]" />
        {product.badge && (
          <span className="sr-only">{product.badge}</span>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 p-4 sm:p-5 gap-3">
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center gap-2 text-xs text-[var(--store-muted)]">
            <span className="text-[var(--store-blue)] font-medium">{product.category}</span>
            {product.badge && (
              <>
                <span aria-hidden="true">·</span>
                <span>{product.badge}</span>
              </>
            )}
          </div>

          <h3 className="text-base sm:text-[17px] font-bold text-[var(--store-text)] leading-snug">
            {product.name}
          </h3>

          <p className="text-xs sm:text-sm text-[var(--store-muted)] leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Price & Action */}
        <div className="pt-3 mt-1 border-t border-[var(--store-border)] flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-[var(--store-text)] tabular-nums">
                {product.price}
              </span>
              <span className="text-sm font-semibold text-[var(--store-muted)]">
                {STORE_CONFIG.currency}
              </span>
            </div>
            {product.unit && (
              <span className="text-xs text-[var(--store-muted)] truncate">{product.unit}</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`w-full h-12 rounded-lg text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors duration-150 ${
              justAdded
                ? 'bg-[var(--store-blue)] text-white'
                : 'bg-[var(--store-orange)] hover:bg-[var(--store-orange-hover)] text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-5 h-5" strokeWidth={2.25} />
                <span>تمت الإضافة للسلة</span>
              </>
            ) : (
              <>
                <Plus className="w-5 h-5" strokeWidth={2.25} />
                <span>
                  أضف للسلة
                  {quantityInCart > 0 ? ` (${quantityInCart})` : ''}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
