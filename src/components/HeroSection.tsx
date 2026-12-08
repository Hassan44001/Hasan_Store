import { useState } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

interface HeroSectionProps {
  onExploreClick: () => void;
  onViewClothing: () => void;
}

export function HeroSection({ onExploreClick, onViewClothing }: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section id="top">
      {/* Balanced 2-Column Editorial Hero */}
      <div className="mx-auto max-w-[1200px] px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-4">
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-wide text-[#52524E]">
                হাসান স্টোর · হাতে তৈরি কারুশিল্প ও আধুনিক জীবনধারা
              </p>

              <h1 className="font-display text-balance text-[clamp(2rem,3.6vw,3.35rem)] font-bold leading-[1.18] tracking-tight text-[#1C1B18]">
                দৈনন্দিন ব্যবহারে নিখুঁত কারুশিল্প ও দেশীয় আভিজাত্য
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#52524E]">
                তাঁতে বোনা শার্ট, চিনো ও ডেনিম প্যান্ট, জামদানি-মসলিন পোশাক এবং ঘর সাজানোর
                ছিমছাম সংগ্রহ—সরাসরি কারিগরদের কাছ থেকে আপনার ঘরে।
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#143326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  <span>সংগ্রহ দেখুন</span>
                  <ArrowDownRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onViewClothing}
                  className="inline-flex min-h-[44px] cursor-pointer items-center px-2 text-sm font-medium text-[#1C1B18] underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors hover:text-[#1B4332]"
                >
                  শার্ট ও পোশাক দেখুন
                </button>
              </div>

              {/* Clean unboxed trust metadata */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E6E4DE] pt-5 text-xs text-[#52524E]">
                <span>ঢাকায় ৪৮ ঘণ্টায় ডেলিভারি</span>
                <span aria-hidden="true">·</span>
                <span>ক্যাশ অন ডেলিভারি সুবিধা</span>
                <span aria-hidden="true">·</span>
                <span>৭ দিনের সহজ পরিবর্তন</span>
              </div>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E6E4DE] bg-[#EAE7DF] lg:h-full lg:aspect-auto">
              {!heroImgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="হাসান স্টোরের হাতে বোনা কটন টেক্সটাইল, পিতলের পাত্র ও সিরামিক সংগ্রহ"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-[#EAE7DF] p-8 text-center">
                  <p className="font-display text-2xl font-semibold text-[#1C1B18]">হাসান স্টোর</p>
                  <p className="mt-2 text-sm text-[#52524E]">হাতে বোনা পোশাক ও ঘর সাজানোর সংগ্রহ</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
