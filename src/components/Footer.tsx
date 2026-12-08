import { ProductCategory } from '../types/store';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  onOpenTracking: () => void;
  onOpenMessage: () => void;
}

export function Footer({ onSelectCategory, onOpenTracking, onOpenMessage }: FooterProps) {
  const handleCategoryClick = (cat: ProductCategory) => {
    onSelectCategory(cat);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E6E4DE] bg-[#F8F7F4] text-[#52524E]">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <p className="font-display text-lg font-bold text-[#1C1B18]">
              হাসান স্টোর (Hasan Store)
            </p>
            <p className="max-w-sm text-sm leading-relaxed">
              শার্ট, প্যান্ট, হাতে বোনা পোশাক ও ঘর সাজানোর সামগ্রীর বিশ্বস্ত বাংলা অনলাইন শপিং
              প্ল্যাটফর্ম।
            </p>
            <p className="text-xs text-[#78766E]">
              প্রতিষ্ঠাতা ও পরিচালনায়: হাসান · গাইবান্ধা ও ঢাকা, বাংলাদেশ
            </p>
          </div>

          <div className="space-y-2.5 md:col-span-3">
            <h3 className="text-xs font-semibold text-[#1C1B18]">ক্যাটাগরি</h3>
            <ul className="space-y-2 text-sm">
              {(['শার্ট', 'প্যান্ট', 'পোশাক', 'ঘর সাজানো', 'রূপচর্চা'] as ProductCategory[]).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(cat)}
                    className="cursor-pointer transition-colors hover:text-[#1C1B18]"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 md:col-span-4">
            <h3 className="text-xs font-semibold text-[#1C1B18]">গ্রাহক সেবা ও যোগাযোগ</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onOpenTracking}
                  className="cursor-pointer transition-colors hover:text-[#1C1B18]"
                >
                  অর্ডার ট্র্যাকিং
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenMessage}
                  className="cursor-pointer font-medium text-[#1B4332] transition-colors hover:underline underline-offset-4"
                >
                  মেসেজ পাঠান (গাইবান্ধা ও সারাদেশ)
                </button>
              </li>
              <li>সকাল ১০টা – রাত ৯টা (শনিবার–বৃহস্পতিবার)</li>
              <li>সাপোর্ট: support@hasanstore.bd</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E4DE] pt-6 text-xs text-[#78766E]">
          <p>© ২০২৬ হাসান স্টোর · সর্বস্বত্ব সংরক্ষিত</p>
          <p>ক্যাশ অন ডেলিভারি · বিকাশ · নগদ</p>
        </div>
      </div>
    </footer>
  );
}
