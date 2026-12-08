import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { toBengaliDigits } from '../utils/format';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenTracking: () => void;
  onToggleWishlistFilter: () => void;
  showWishlistOnly: boolean;
}

export function Navbar({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenTracking,
  onToggleWishlistFilter,
  showWishlistOnly,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E6E4DE] bg-[#F8F7F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark (single line, no subtitle/badge) */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-tight text-[#1C1B18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
        >
          হাসান স্টোর
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52524E]"
        >
          <a
            href="#collection"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1C1B18] hover:underline underline-offset-4"
          >
            সংগ্রহ
          </a>
          <a
            href="#story"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1C1B18] hover:underline underline-offset-4"
          >
            আমাদের গল্প
          </a>
          <button
            type="button"
            onClick={onToggleWishlistFilter}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-[#1C1B18] hover:underline underline-offset-4 ${
              showWishlistOnly ? 'text-[#1B4332] underline font-semibold' : ''
            }`}
          >
            পছন্দ ({toBengaliDigits(wishlistCount)})
          </button>
          <button
            type="button"
            onClick={onOpenTracking}
            className="whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:text-[#1C1B18] hover:underline underline-offset-4"
          >
            অর্ডার ট্র্যাক
          </button>
        </nav>

        {/* Zone 3: 1 primary action + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-[#1B4332] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.8} />
            <span className="tabular-nums">ব্যাগ ({toBengaliDigits(cartCount)})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E6E4DE] bg-white text-[#1C1B18] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#E6E4DE] bg-[#F8F7F4] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1 text-sm font-medium text-[#1C1B18]">
            <button
              type="button"
              onClick={() => handleScrollTo('collection')}
              className="flex min-h-[44px] items-center text-left hover:text-[#1B4332]"
            >
              সংগ্রহ
            </button>
            <button
              type="button"
              onClick={() => handleScrollTo('story')}
              className="flex min-h-[44px] items-center text-left hover:text-[#1B4332]"
            >
              আমাদের গল্প
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onToggleWishlistFilter();
                handleScrollTo('collection');
              }}
              className="flex min-h-[44px] items-center text-left hover:text-[#1B4332]"
            >
              পছন্দের তালিকা ({toBengaliDigits(wishlistCount)})
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTracking();
              }}
              className="flex min-h-[44px] items-center text-left hover:text-[#1B4332]"
            >
              অর্ডার ট্র্যাক
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
