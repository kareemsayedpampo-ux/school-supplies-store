import { Clock, MapPin, MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../data/products';

export function StoreFooter() {
  return (
    <footer className="bg-[var(--store-surface)] border-t border-[var(--store-border)] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <div className="text-2xl font-bold text-[var(--store-blue)]">{STORE_CONFIG.name}</div>
            <p className="text-sm text-[var(--store-muted)] leading-relaxed max-w-sm">
              {STORE_CONFIG.tagline}. نوفر جميع مستلزمات المدارس والجامعات والمكاتب بجودة مضمونة
              وأسعار مناسبة.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-[var(--store-text)]">
                <MessageCircle className="w-4 h-4 text-[var(--store-blue)]" strokeWidth={1.85} />
                <span>واتساب الطلبات</span>
              </div>
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
                dir="ltr"
                className="inline-block text-[var(--store-muted)] hover:text-[var(--store-blue)] transition-colors tabular-nums"
              >
                {STORE_CONFIG.whatsappDisplay}
              </a>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-[var(--store-text)]">
                <MapPin className="w-4 h-4 text-[var(--store-blue)]" strokeWidth={1.85} />
                <span>العنوان</span>
              </div>
              <p className="text-[var(--store-muted)] leading-relaxed">{STORE_CONFIG.address}</p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-[var(--store-text)]">
                <Clock className="w-4 h-4 text-[var(--store-blue)]" strokeWidth={1.85} />
                <span>مواعيد العمل</span>
              </div>
              <p className="text-[var(--store-muted)] leading-relaxed">
                {STORE_CONFIG.workingHours}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--store-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[var(--store-muted)]">
          <span>© ٢٠٢٦ {STORE_CONFIG.name} — جميع الحقوق محفوظة</span>
          <span>نسخة تجريبية لعرض المتجر</span>
        </div>
      </div>
    </footer>
  );
}
