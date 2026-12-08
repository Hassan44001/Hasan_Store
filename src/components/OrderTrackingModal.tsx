import { useEffect, useState } from 'react';
import { PackageCheck, Search, X } from 'lucide-react';
import { Order, OrderStatus } from '../types/store';
import { formatBengaliDate, formatTaka, toBengaliDigits } from '../utils/format';

interface OrderTrackingModalProps {
  isOpen: boolean;
  orders: Order[];
  initialOrderId?: string;
  onClose: () => void;
  onAdvanceStatus: (orderId: string) => void;
}

const STEPS: OrderStatus[] = [
  'অর্ডার গৃহীত',
  'প্যাকেজিং চলছে',
  'কুরিয়ারে হস্তান্তর',
  'ডেলিভারি সম্পন্ন',
];

export function OrderTrackingModal({
  isOpen,
  orders,
  initialOrderId,
  onClose,
  onAdvanceStatus,
}: OrderTrackingModalProps) {
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (initialOrderId) {
      setSearchQuery(initialOrderId);
    } else if (isOpen) {
      setSearchQuery('');
    }
  }, [initialOrderId, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredOrders = orders.filter((order) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      order.id.toLowerCase().includes(q) ||
      order.customer.phone.includes(q) ||
      order.customer.customerName.toLowerCase().includes(q)
    );
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tracking-title"
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#E6E4DE] bg-[#F8F7F4] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E6E4DE] bg-white px-6 py-4">
          <h2 id="tracking-title" className="font-display text-lg font-bold text-[#1C1B18]">
            অর্ডার ট্র্যাকিং ও ইতিহাস
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E6E4DE] text-[#1C1B18] hover:bg-[#F2F0EA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-[#E6E4DE] bg-white px-6 py-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#78766E]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="অর্ডার নম্বর (যেমন #CH-1042) বা মোবাইল নম্বর দিয়ে খুঁজুন"
              className="h-10 w-full rounded-lg border border-[#D8D5CD] bg-[#F8F7F4] pr-3 pl-9 text-sm text-[#1C1B18] focus:border-[#1B4332] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {filteredOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[#E6E4DE] bg-white py-12 text-center">
              <PackageCheck className="h-8 w-8 text-[#78766E]" strokeWidth={1.5} />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#1C1B18]">কোনো অর্ডার পাওয়া যায়নি</p>
                <p className="text-xs text-[#52524E]">
                  নতুন অর্ডার সম্পন্ন করলে এখানে লাইভ স্ট্যাটাস দেখা যাবে।
                </p>
              </div>
            </div>
          ) : (
            filteredOrders.map((order) => {
              const currentIdx = STEPS.indexOf(order.status);
              const canAdvance = currentIdx < STEPS.length - 1;

              return (
                <div
                  key={order.id}
                  className="space-y-4 rounded-xl border border-[#E6E4DE] bg-white p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#F0EEE8] pb-3">
                    <div>
                      <p className="text-sm font-bold text-[#1C1B18] tabular-nums">
                        অর্ডার {order.id}
                      </p>
                      <p className="text-xs text-[#52524E]">
                        {formatBengaliDate(order.createdAt)} · {order.customer.customerName} (
                        {order.customer.district})
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-sm font-bold tabular-nums text-[#1C1B18]">
                        {formatTaka(order.total)}
                      </span>
                      <span className="text-xs font-medium text-[#1B4332]">{order.status}</span>
                    </div>
                  </div>

                  {/* Step Indicator */}
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {STEPS.map((stage, idx) => {
                      const active = idx <= currentIdx;
                      return (
                        <div
                          key={stage}
                          className={`rounded-lg border px-2.5 py-2 text-xs ${
                            active
                              ? 'border-[#1B4332] bg-[#EDF5F0] font-semibold text-[#1B4332]'
                              : 'border-[#E6E4DE] bg-[#F8F7F4] text-[#78766E]'
                          }`}
                        >
                          {toBengaliDigits(idx + 1)}. {stage}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#52524E]">
                    <span>
                      পণ্য: {order.items.map((i) => `${i.name} (${toBengaliDigits(i.quantity)})`).join(', ')}
                    </span>
                    {canAdvance && (
                      <button
                        type="button"
                        onClick={() => onAdvanceStatus(order.id)}
                        className="cursor-pointer font-semibold text-[#1B4332] underline underline-offset-4 hover:text-[#143326]"
                      >
                        পরবর্তী ধাপ আপডেট করুন
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
