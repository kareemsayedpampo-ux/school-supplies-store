import { ArrowDown } from 'lucide-react';
import { STORE_CONFIG } from '../data/products';

interface StoreHeroProps {
  onBrowseProducts: () => void;
}

export function StoreHero({ onBrowseProducts }: StoreHeroProps) {
  return (
    <section
      id="top"
      className="bg-[var(--store-surface)] border-b border-[var(--store-border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Right Text Column */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-6 py-2">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[var(--store-blue)]">
                أدوات مدرسية ومكتبية بجودة عالية
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.3] text-[var(--store-text)] headline-balance">
                {STORE_CONFIG.tagline}
              </h1>

              <p className="text-base sm:text-lg text-[var(--store-muted)] leading-relaxed max-w-md">
                جهّز حقيبة الدراسة والمكتب بسهولة: شنط مريحة، كشاكيل ناعمة، أقلام أصلية وأدوات
                هندسية بأسعار واضحة وتوصيل حتى باب المنزل.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onBrowseProducts}
                className="inline-flex items-center justify-center gap-2.5 h-13 px-8 rounded-lg bg-[var(--store-orange)] hover:bg-[var(--store-orange-hover)] text-white text-base font-bold cursor-pointer transition-colors"
              >
                <span>تصفح المنتجات</span>
                <ArrowDown className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[var(--store-muted)] pt-2 border-t border-[var(--store-border)]">
              {STORE_CONFIG.deliveryNote}
            </p>
          </div>

          {/* Left Studio Flat-Lay Photo */}
          <div className="lg:col-span-7 flex">
            <div className="w-full overflow-hidden rounded-xl border border-[var(--store-border)] bg-[var(--store-studio)] aspect-[16/9] lg:aspect-auto lg:h-full">
              <img
                src={STORE_CONFIG.heroImage}
                alt="أدوات مدرسية ومكتبية مرتبة على سطح أبيض نظيف"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-left"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
