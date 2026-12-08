import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, Order, OrderFormData, PaymentMethod } from '../types/store';
import {
  formatTaka,
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
  toBengaliDigits,
} from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (orderData: OrderFormData, promoCode: string | undefined, discount: number, shippingFee: number) => Order;
  onOpenTracking: (orderId?: string) => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

const DISTRICTS = ['গাইবান্ধা', 'ঢাকা', 'চট্টগ্রাম', 'সিলেট', 'রাজশাহী', 'খুলনা', 'বরিশাল', 'রংপুর', 'ময়মনসিংহ'];

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onOpenTracking,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | undefined>(undefined);
  const [promoFeedback, setPromoFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState<OrderFormData>({
    customerName: '',
    phone: '',
    district: 'গাইবান্ধা',
    address: '',
    note: '',
    paymentMethod: 'cod',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const promoRule = appliedPromo ? PROMO_CODES[appliedPromo] : undefined;
  const discount = promoRule ? Math.round(subtotal * promoRule.discountRate) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const qualifiesForFreeShipping = afterDiscount >= FREE_SHIPPING_THRESHOLD || items.length === 0;
  const shippingFee = qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = afterDiscount + shippingFee;
  const amountRemainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoFeedback({
        type: 'success',
        text: `${code} প্রয়োগ হয়েছে (${PROMO_CODES[code].label})`,
      });
    } else {
      setPromoFeedback({
        type: 'error',
        text: 'সঠিক প্রোমো কোড দিন (যেমন: HASAN10)',
      });
    }
  };

  const normalizePhoneDigits = (raw: string) => {
    const bnToEn: Record<string, string> = {
      '০': '0',
      '১': '1',
      '২': '2',
      '৩': '3',
      '৪': '4',
      '৫': '5',
      '৬': '6',
      '৭': '7',
      '৮': '8',
      '৯': '9',
    };
    return raw
      .replace(/[০-৯]/g, (d) => bnToEn[d] ?? d)
      .replace(/[\s-]/g, '');
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (formData.customerName.trim().length < 2) {
      setFormError('অনুগ্রহ করে আপনার পুরো নাম লিখুন।');
      return;
    }
    const cleanPhone = normalizePhoneDigits(formData.phone);
    if (!/^01\d{9}$/.test(cleanPhone)) {
      setFormError('সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।');
      return;
    }
    if (formData.address.trim().length < 8) {
      setFormError('ডেলিভারির সম্পূর্ণ ঠিকানা (বাড়ি, রোড ও এলাকা) লিখুন।');
      return;
    }

    const created = onPlaceOrder(
      { ...formData, phone: cleanPhone },
      appliedPromo,
      discount,
      shippingFee
    );
    setConfirmedOrder(created);
    setAppliedPromo(undefined);
    setPromoInput('');
    setPromoFeedback(null);
    setStep('confirmed');
  };

  const handleResetAndClose = () => {
    setStep('cart');
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={handleResetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label="শপিং ব্যাগ ও চেকআউট"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#E6E4DE] bg-[#F8F7F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E6E4DE] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="ব্যাগে ফিরে যান"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#52524E] hover:bg-[#F2F0EA] hover:text-[#1C1B18]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display text-lg font-bold text-[#1C1B18]">
              {step === 'cart' && `শপিং ব্যাগ (${toBengaliDigits(items.reduce((s, i) => s + i.quantity, 0))})`}
              {step === 'checkout' && 'ডেলিভারি ও পেমেন্ট তথ্য'}
              {step === 'confirmed' && 'অর্ডার রসিদ'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="ড্রয়ার বন্ধ করুন"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E6E4DE] text-[#1C1B18] hover:bg-[#F2F0EA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Content */}
        {step === 'confirmed' && confirmedOrder ? (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6">
            <div className="space-y-6">
              <div className="rounded-xl border border-[#C6DFCF] bg-[#EDF5F0] p-5 text-[#1B4332]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" />
                  <div className="space-y-1">
                    <p className="text-base font-bold">
                      অর্ডার {confirmedOrder.id} নিশ্চিত হয়েছে
                    </p>
                    <p className="text-xs leading-relaxed text-[#2D5A43]">
                      আপনার অর্ডারটি ডেলিভারির জন্য প্রস্তুত হচ্ছে। শীঘ্রই আমাদের প্রতিনিধি{' '}
                      {confirmedOrder.customer.phone} নম্বরে যোগাযোগ করবেন।
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-[#E6E4DE] bg-white p-5 text-sm">
                <div className="flex justify-between text-xs text-[#52524E]">
                  <span>গ্রাহকের নাম</span>
                  <span className="font-medium text-[#1C1B18]">{confirmedOrder.customer.customerName}</span>
                </div>
                <div className="flex justify-between text-xs text-[#52524E]">
                  <span>ঠিকানা</span>
                  <span className="max-w-[200px] text-right font-medium text-[#1C1B18]">
                    {confirmedOrder.customer.address}, {confirmedOrder.customer.district}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-[#52524E]">
                  <span>পেমেন্ট মাধ্যম</span>
                  <span className="font-medium text-[#1C1B18]">
                    {confirmedOrder.customer.paymentMethod === 'cod'
                      ? 'ক্যাশ অন ডেলিভারি (COD)'
                      : 'বিকাশ / নগদ পেমেন্ট'}
                  </span>
                </div>
                <div className="border-t border-[#E6E4DE] pt-3">
                  <p className="mb-2 text-xs font-semibold text-[#1C1B18]">পণ্য তালিকা</p>
                  <div className="space-y-2">
                    {confirmedOrder.items.map((item) => (
                      <div key={item.key} className="flex justify-between text-xs text-[#52524E]">
                        <span>
                          {item.name} × {toBengaliDigits(item.quantity)}
                        </span>
                        <span className="tabular-nums font-medium text-[#1C1B18]">
                          {formatTaka(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between border-t border-[#E6E4DE] pt-3 font-semibold text-[#1C1B18]">
                  <span>সর্বমোট পরিশোধযোগ্য</span>
                  <span className="tabular-nums">{formatTaka(confirmedOrder.total)}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const id = confirmedOrder.id;
                  handleResetAndClose();
                  onOpenTracking(id);
                }}
                className="min-h-[44px] w-full cursor-pointer rounded-lg bg-[#1B4332] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143326]"
              >
                অর্ডার ট্র্যাক করুন
              </button>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="min-h-[44px] w-full cursor-pointer rounded-lg border border-[#D8D5CD] bg-white px-4 py-2.5 text-sm font-medium text-[#1C1B18] hover:bg-[#F2F0EA]"
              >
                কেনাকাটা চালিয়ে যান
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EAE7DF] text-[#52524E]">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.6} />
            </div>
            <div className="space-y-1">
              <p className="text-base font-semibold text-[#1C1B18]">আপনার শপিং ব্যাগ খালি</p>
              <p className="text-sm text-[#52524E]">
                পছন্দের পোশাক বা ঘর সাজানোর সামগ্রী ব্যাগে যোগ করুন।
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-2 min-h-[44px] cursor-pointer rounded-lg bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#143326]"
            >
              সংগ্রহ দেখুন
            </button>
          </div>
        ) : step === 'cart' ? (
          <>
            {/* Free Shipping Progress */}
            <div className="border-b border-[#E6E4DE] bg-[#F2F0EA] px-5 py-2.5 text-xs text-[#3D3C37]">
              {qualifiesForFreeShipping ? (
                <span className="font-medium text-[#1B4332]">
                  অভিনন্দন! আপনার অর্ডারে ফ্রি হোম ডেলিভারি প্রযোজ্য হয়েছে।
                </span>
              ) : (
                <span>
                  আরও{' '}
                  <strong className="tabular-nums text-[#1C1B18]">
                    {formatTaka(amountRemainingForFreeShipping)}
                  </strong>{' '}
                  যোগ করলে সারাদেশে ফ্রি ডেলিভারি পাবেন।
                </span>
              )}
            </div>

            {/* Cart Items List */}
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-4 rounded-xl border border-[#E6E4DE] bg-white p-3.5"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#EAE7DF]">
                    <ProductVisual
                      image={item.image}
                      svgType={item.svgType}
                      alt={item.name}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold leading-snug text-[#1C1B18]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#52524E]">
                          {item.variant}
                          {item.size ? ` · সাইজ: ${item.size}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`${item.name} সরান`}
                        className="cursor-pointer p-1 text-[#78766E] transition-colors hover:text-[#9B2C2C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-8 items-center rounded-md border border-[#E6E4DE] bg-[#F8F7F4]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label="পরিমাণ কমান"
                          className="flex h-full w-7 cursor-pointer items-center justify-center text-[#1C1B18] hover:bg-[#EAE7DF]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold tabular-nums">
                          {toBengaliDigits(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label="পরিমাণ বাড়ান"
                          className="flex h-full w-7 cursor-pointer items-center justify-center text-[#1C1B18] hover:bg-[#EAE7DF]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold tabular-nums text-[#1C1B18]">
                        {formatTaka(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="space-y-2 pt-2">
                <label htmlFor="promo-code" className="block text-xs font-medium text-[#52524E]">
                  প্রোমো কোড (যেমন: HASAN10)
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="কোড লিখুন"
                    className="h-10 flex-1 rounded-lg border border-[#D8D5CD] bg-white px-3 text-sm text-[#1C1B18] placeholder:text-[#8E8C84] focus:border-[#1B4332] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 cursor-pointer rounded-lg border border-[#D8D5CD] bg-white px-4 text-xs font-semibold text-[#1C1B18] hover:bg-[#EAE7DF]"
                  >
                    প্রয়োগ করুন
                  </button>
                </div>
                {promoFeedback && (
                  <p
                    className={`text-xs ${
                      promoFeedback.type === 'success' ? 'text-[#1B4332]' : 'text-[#9B2C2C]'
                    }`}
                  >
                    {promoFeedback.text}
                  </p>
                )}
              </form>
            </div>

            {/* Cart Summary Footer */}
            <div className="space-y-3 border-t border-[#E6E4DE] bg-white p-5">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#52524E]">
                  <span>মোট মূল্য</span>
                  <span className="tabular-nums text-[#1C1B18]">{formatTaka(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#1B4332]">
                    <span>প্রোমো ছাড় ({appliedPromo})</span>
                    <span className="tabular-nums">-{formatTaka(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#52524E]">
                  <span>ডেলিভারি চার্জ</span>
                  <span className="tabular-nums text-[#1C1B18]">
                    {shippingFee === 0 ? 'ফ্রি' : formatTaka(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E6E4DE] pt-2 text-base font-bold text-[#1C1B18]">
                  <span>সর্বমোট</span>
                  <span className="tabular-nums">{formatTaka(total)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="min-h-[44px] w-full cursor-pointer rounded-lg bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143326]"
              >
                অর্ডার সম্পন্ন করুন
              </button>
            </div>
          </>
        ) : (
          /* Checkout Form Step */
          <form onSubmit={handleSubmitOrder} className="flex flex-1 flex-col justify-between overflow-y-auto">
            <div className="space-y-4 p-5">
              {formError && (
                <div className="rounded-lg border border-[#E5B4B4] bg-[#FDF2F2] px-3.5 py-2.5 text-xs font-medium text-[#9B2C2C]">
                  {formError}
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="customer-name" className="block text-xs font-semibold text-[#1C1B18]">
                  আপনার নাম *
                </label>
                <input
                  id="customer-name"
                  type="text"
                  required
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  placeholder="যেমন: হাসান আহমেদ"
                  className="h-11 w-full rounded-lg border border-[#D8D5CD] bg-white px-3.5 text-sm text-[#1C1B18] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="customer-phone" className="block text-xs font-semibold text-[#1C1B18]">
                    মোবাইল নম্বর *
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="017XXXXXXXX"
                    className="h-11 w-full rounded-lg border border-[#D8D5CD] bg-white px-3.5 text-sm tabular-nums text-[#1C1B18] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="customer-district" className="block text-xs font-semibold text-[#1C1B18]">
                    জেলা / শহর *
                  </label>
                  <select
                    id="customer-district"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="h-11 w-full rounded-lg border border-[#D8D5CD] bg-white px-3 text-sm text-[#1C1B18] focus:border-[#1B4332] focus:outline-none"
                  >
                    {DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="customer-address" className="block text-xs font-semibold text-[#1C1B18]">
                  পূর্ণ ডেলিভারি ঠিকানা *
                </label>
                <textarea
                  id="customer-address"
                  rows={2}
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="বাসা/ফ্ল্যাট নং, রোড নং, এলাকা লিখুন (যেমন: স্টেশন রোড, গাইবান্ধা)"
                  className="w-full rounded-lg border border-[#D8D5CD] bg-white p-3 text-sm text-[#1C1B18] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="customer-note" className="block text-xs font-semibold text-[#1C1B18]">
                  মেসেজ / বিশেষ নির্দেশনা (ঐচ্ছিক)
                </label>
                <input
                  id="customer-note"
                  type="text"
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  placeholder="ডেলিভারি সময় বা সাইজ সংক্রান্ত কোনো মেসেজ থাকলে লিখুন"
                  className="h-10 w-full rounded-lg border border-[#D8D5CD] bg-white px-3.5 text-sm text-[#1C1B18] focus:border-[#1B4332] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold text-[#1C1B18]">পেমেন্ট পদ্ধতি</span>
                <div className="grid grid-cols-1 gap-2">
                  {(
                    [
                      {
                        value: 'cod',
                        title: 'ক্যাশ অন ডেলিভারি (COD)',
                        desc: 'পণ্য হাতে পেয়ে ডেলিভারিম্যানকে নগদ পরিশোধ করুন',
                      },
                      {
                        value: 'mfs',
                        title: 'বিকাশ / নগদ / কার্ড',
                        desc: 'অর্ডার কনফার্মেশনের পর পেমেন্ট লিংক পাঠানো হবে',
                      },
                    ] as { value: PaymentMethod; title: string; desc: string }[]
                  ).map((method) => (
                    <button
                      key={method.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentMethod: method.value })}
                      className={`flex cursor-pointer flex-col rounded-lg border p-3 text-left transition-colors ${
                        formData.paymentMethod === method.value
                          ? 'border-[#1B4332] bg-[#EDF5F0]'
                          : 'border-[#D8D5CD] bg-white hover:border-[#1C1B18]'
                      }`}
                    >
                      <span className="text-sm font-semibold text-[#1C1B18]">{method.title}</span>
                      <span className="text-xs text-[#52524E]">{method.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#E6E4DE] bg-white p-5">
              <div className="flex justify-between text-sm font-bold text-[#1C1B18]">
                <span>পরিশোধযোগ্য মোট ({toBengaliDigits(items.reduce((s, i) => s + i.quantity, 0))}টি পণ্য)</span>
                <span className="tabular-nums">{formatTaka(total)}</span>
              </div>
              <button
                type="submit"
                className="min-h-[44px] w-full cursor-pointer rounded-lg bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143326]"
              >
                অর্ডার নিশ্চিত করুন
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
