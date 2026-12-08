import { useState } from 'react';
import { Check, Copy, Sparkles, X } from 'lucide-react';
import { ProductCategory } from '../types/store';

interface PromoBannerProps {
  onSelectOfferCategory?: (category: ProductCategory) => void;
}

const SEASONAL_OFFERS: {
  id: string;
  text: string;
  code: string;
  category: ProductCategory;
  ctaLabel: string;
}[] = [
  {
    id: 'winter-wear',
    text: 'শীতকালীন বিশেষ অফার: নতুন শার্ট ও প্যান্ট সংগ্রহে ১০% ছাড় · ৳২,৫০০+ অর্ডারে ফ্রি ডেলিভারি',
    code: 'HASAN10',
    category: 'শার্ট',
    ctaLabel: 'শার্ট দেখুন',
  },
  {
    id: 'festive-handloom',
    text: 'উৎসবের মৌসুমি আয়োজন: দেশি হ্যান্ডলুম ও ঘর সাজানোর পণ্যে বিশেষ মূল্যছাড়',
    code: 'CHARU10',
    category: 'প্যান্ট',
    ctaLabel: 'প্যান্ট দেখুন',
  },
];

export function PromoBanner({ onSelectOfferCategory }: PromoBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  const [offerIndex, setOfferIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  if (dismissed) return null;

  const activeOffer = SEASONAL_OFFERS[offerIndex];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeOffer.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  const handleCycleOffer = () => {
    setOfferIndex((prev) => (prev + 1) % SEASONAL_OFFERS.length);
  };

  return (
    <div
      role="region"
      aria-label="মৌসুমি অফার"
      className="border-b border-[#2C2A25] bg-[#1C1B18] px-4 py-1.5 text-xs text-[#F8F7F4]"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 sm:px-2 lg:px-4">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            onClick={handleCycleOffer}
            title="পরবর্তী অফার দেখুন"
            className="hidden shrink-0 cursor-pointer items-center gap-1 text-[#D8D5CD] transition-colors hover:text-white sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#A3C9A8]" />
            <span className="font-semibold">মৌসুমি অফার</span>
          </button>

          <p className="truncate font-medium text-[#F8F7F4]">{activeOffer.text}</p>

          <button
            type="button"
            onClick={handleCopyCode}
            className="hidden shrink-0 cursor-pointer items-center gap-1 rounded border border-[#44413A] bg-[#2B2924] px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#E6E4DE] whitespace-nowrap transition-colors hover:border-[#A3C9A8] hover:text-white md:inline-flex"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#A3C9A8]" />
                <span>কপি হয়েছে</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>কোড: {activeOffer.code}</span>
              </>
            )}
          </button>

          {onSelectOfferCategory && (
            <button
              type="button"
              onClick={() => onSelectOfferCategory(activeOffer.category)}
              className="hidden shrink-0 cursor-pointer text-xs font-semibold text-[#A3C9A8] underline underline-offset-4 whitespace-nowrap transition-colors hover:text-white sm:inline-block"
            >
              {activeOffer.ctaLabel}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="প্রোমো ব্যানার বন্ধ করুন"
          className="shrink-0 cursor-pointer rounded p-1 text-[#C7C4BC] transition-colors hover:bg-[#2B2924] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
