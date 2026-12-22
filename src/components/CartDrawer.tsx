import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_CONFIG, type Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'success';

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  phone: string;
  address: string;
  total: number;
  itemCount: number;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shipping =
    items.length === 0 || subtotal >= STORE_CONFIG.freeShippingThreshold
      ? 0
      : STORE_CONFIG.shippingFee;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, STORE_CONFIG.freeShippingThreshold - subtotal);

  const handleClose = () => {
    if (step === 'success') {
      setStep('cart');
      setConfirmedOrder(null);
    }
    setFormError('');
    onClose();
  };

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();

    if (trimmedName.length < 3) {
      setFormError('من فضلك أدخل الاسم بالكامل (٣ أحرف على الأقل).');
      return;
    }
    if (!/^[\d\s+\-]{8,16}$/.test(trimmedPhone)) {
      setFormError('من فضلك أدخل رقم تليفون صحيح.');
      return;
    }
    if (trimmedAddress.length < 8) {
      setFormError('من فضلك أدخل العنوان بالتفصيل لتسهيل التوصيل.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setConfirmedOrder({
      orderNumber: `NJ-${randomCode}`,
      customerName: trimmedName,
      phone: trimmedPhone,
      address: trimmedAddress,
      total,
      itemCount,
    });
    onClearCart();
    setCustomerName('');
    setPhone('');
    setAddress('');
    setFormError('');
    setStep('success');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="سلة المشتريات"
    >
      {/* Overlay */}
      <button
        type="button"
        aria-label="إغلاق السلة"
        onClick={handleClose}
        className="absolute inset-0 bg-slate-900/40 cursor-pointer"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[var(--store-surface)] h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[var(--store-border)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setFormError('');
                  setStep('cart');
                }}
                aria-label="الرجوع إلى السلة"
                className="p-2 -mr-2 text-[var(--store-muted)] hover:text-[var(--store-text)] cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
            <h2 className="text-lg font-bold text-[var(--store-text)]">
              {step === 'cart' && `سلة المشتريات (${itemCount})`}
              {step === 'checkout' && 'بيانات توصيل الطلب'}
              {step === 'success' && 'تم تأكيد الطلب'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="إغلاق"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[var(--store-muted)] hover:bg-[var(--store-studio)] hover:text-[var(--store-text)] cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[var(--store-blue-soft)] flex items-center justify-center text-[var(--store-blue)]">
                    <ShoppingBag className="w-8 h-8" strokeWidth={1.6} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-[var(--store-text)]">
                      سلة المشتريات فارغة
                    </h3>
                    <p className="text-sm text-[var(--store-muted)] max-w-xs">
                      أضف الأدوات المدرسية والمكتبية التي تحتاجها من المتجر لتظهر هنا.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="h-11 px-6 rounded-lg bg-[var(--store-blue)] text-white text-sm font-semibold hover:bg-[var(--store-blue-hover)] cursor-pointer transition-colors"
                  >
                    العودة للمنتجات
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {remainingForFreeShipping > 0 && (
                    <div className="p-3.5 rounded-lg bg-[var(--store-blue-soft)] text-xs sm:text-sm text-[var(--store-blue)] font-medium">
                      أضف منتجات بقيمة{' '}
                      <span className="font-bold tabular-nums">
                        {remainingForFreeShipping} {STORE_CONFIG.currency}
                      </span>{' '}
                      للحصول على توصيل مجاني.
                    </div>
                  )}

                  <ul className="divide-y divide-[var(--store-border)]">
                    {items.map(({ product, quantity }) => (
                      <li key={product.id} className="py-4 flex gap-3.5">
                        <div className="w-20 h-20 rounded-lg overflow-hidden border border-[var(--store-border)] shrink-0">
                          <ProductVisual product={product} className="w-full h-full" />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold text-[var(--store-text)] leading-snug">
                              {product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              aria-label={`حذف ${product.name}`}
                              className="p-1.5 text-[var(--store-muted)] hover:text-red-600 cursor-pointer transition-colors shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <div className="inline-flex items-center border border-[var(--store-border)] rounded-lg overflow-hidden bg-[var(--store-surface)]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                aria-label={`زيادة كمية ${product.name}`}
                                className="w-9 h-9 flex items-center justify-center text-[var(--store-text)] hover:bg-[var(--store-studio)] cursor-pointer"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                              <span className="w-9 text-center text-sm font-bold tabular-nums text-[var(--store-text)]">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                aria-label={`تقليل كمية ${product.name}`}
                                className="w-9 h-9 flex items-center justify-center text-[var(--store-text)] hover:bg-[var(--store-studio)] cursor-pointer"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="text-sm font-bold text-[var(--store-text)] tabular-nums whitespace-nowrap">
                              {product.price * quantity} {STORE_CONFIG.currency}
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-5">
              <div className="p-3.5 rounded-lg bg-[var(--store-blue-soft)] text-sm text-[var(--store-blue)] flex items-center justify-between">
                <span>إجمالي الطلب ({itemCount} قطعة)</span>
                <span className="font-bold tabular-nums">
                  {total} {STORE_CONFIG.currency}
                </span>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="order-name"
                  className="block text-sm font-semibold text-[var(--store-text)]"
                >
                  الاسم الكامل
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="مثال: أحمد محمد علي"
                  className="w-full h-12 px-4 rounded-lg border border-[var(--store-border)] bg-[var(--store-surface)] text-base text-[var(--store-text)] focus:border-[var(--store-blue)]"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="order-phone"
                  className="block text-sm font-semibold text-[var(--store-text)]"
                >
                  رقم التليفون
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0100 123 4567"
                  className="w-full h-12 px-4 rounded-lg border border-[var(--store-border)] bg-[var(--store-surface)] text-base text-[var(--store-text)] text-right focus:border-[var(--store-blue)]"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="order-address"
                  className="block text-sm font-semibold text-[var(--store-text)]"
                >
                  العنوان بالتفصيل
                </label>
                <textarea
                  id="order-address"
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="المنطقة، اسم الشارع، رقم العمارة والشقة"
                  className="w-full p-4 rounded-lg border border-[var(--store-border)] bg-[var(--store-surface)] text-base text-[var(--store-text)] focus:border-[var(--store-blue)] resize-none"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700 font-medium"
                >
                  {formError}
                </div>
              )}

              <p className="text-xs text-[var(--store-muted)] leading-relaxed">
                طريقة الدفع: الدفع عند الاستلام بعد مراجعة المنتجات. هذا طلب تجريبي لمعاينة
                المتجر.
              </p>
            </form>
          )}

          {step === 'success' && confirmedOrder && (
            <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center gap-5 py-6">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700">
                <CheckCircle2 className="w-10 h-10" strokeWidth={1.75} />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[var(--store-text)]">
                  تم استلام طلبك بنجاح
                </h3>
                <p className="text-sm text-[var(--store-muted)]">
                  شكراً لك يا {confirmedOrder.customerName}، سيتواصل معك فريق {STORE_CONFIG.name}{' '}
                  قريباً لتأكيد موعد التوصيل.
                </p>
              </div>

              <div className="w-full p-4 rounded-xl bg-[var(--store-studio)] border border-[var(--store-border)] text-sm space-y-2.5 text-right">
                <div className="flex justify-between gap-2 pb-2 border-b border-[var(--store-border)]">
                  <span className="text-[var(--store-muted)]">رقم الطلب التجريبي</span>
                  <span className="font-bold text-[var(--store-blue)] tabular-nums" dir="ltr">
                    #{confirmedOrder.orderNumber}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--store-muted)]">عدد القطع</span>
                  <span className="font-semibold text-[var(--store-text)] tabular-nums">
                    {confirmedOrder.itemCount}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--store-muted)]">الإجمالي المطلوب</span>
                  <span className="font-bold text-[var(--store-text)] tabular-nums">
                    {confirmedOrder.total} {STORE_CONFIG.currency}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[var(--store-muted)]">رقم التواصل</span>
                  <span className="font-semibold text-[var(--store-text)] tabular-nums" dir="ltr">
                    {confirmedOrder.phone}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full h-12 rounded-lg bg-[var(--store-blue)] hover:bg-[var(--store-blue-hover)] text-white text-base font-bold cursor-pointer transition-colors"
              >
                متابعة التسوق
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step === 'cart' && items.length > 0 && (
          <div className="p-5 border-t border-[var(--store-border)] bg-[var(--store-canvas)] space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[var(--store-muted)]">
                <span>المجموع الفرعي</span>
                <span className="font-semibold text-[var(--store-text)] tabular-nums">
                  {subtotal} {STORE_CONFIG.currency}
                </span>
              </div>
              <div className="flex justify-between text-[var(--store-muted)]">
                <span>التوصيل</span>
                <span className="font-semibold text-[var(--store-text)] tabular-nums">
                  {shipping === 0 ? 'مجاني' : `${shipping} ${STORE_CONFIG.currency}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[var(--store-text)] pt-2 border-t border-[var(--store-border)]">
                <span>الإجمالي</span>
                <span className="tabular-nums">
                  {total} {STORE_CONFIG.currency}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full h-13 rounded-lg bg-[var(--store-orange)] hover:bg-[var(--store-orange-hover)] text-white text-base font-bold cursor-pointer transition-colors"
            >
              إتمام الطلب
            </button>
          </div>
        )}

        {step === 'checkout' && (
          <div className="p-5 border-t border-[var(--store-border)] bg-[var(--store-canvas)]">
            <button
              type="submit"
              form="checkout-form"
              className="w-full h-13 rounded-lg bg-[var(--store-orange)] hover:bg-[var(--store-orange-hover)] text-white text-base font-bold cursor-pointer transition-colors"
            >
              تأكيد الطلب ({total} {STORE_CONFIG.currency})
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
