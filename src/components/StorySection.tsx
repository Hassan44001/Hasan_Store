import { MessageSquare } from 'lucide-react';

interface StorySectionProps {
  onOpenMessage: () => void;
}

export function StorySection({ onOpenMessage }: StorySectionProps) {
  const guarantees = [
    {
      number: '০১',
      title: 'গাইবান্ধা ও ঢাকায় দ্রুত ডেলিভারি',
      detail: 'গাইবান্ধা ও ঢাকা শহরে ২৪–৪৮ ঘণ্টায় এবং সারাদেশের ৬৪ জেলায় ৭২ ঘণ্টার মধ্যে হোম ডেলিভারি।',
    },
    {
      number: '০২',
      title: '৭ দিনের সহজ রিটার্ন ও বদল',
      detail: 'শার্ট, প্যান্ট বা পোশাকের সাইজ কিংবা রঙের ক্ষেত্রে সমস্যা হলে ৭ দিনের মধ্যে পরিবর্তন সুবিধা।',
    },
    {
      number: '০৩',
      title: 'সরাসরি কারিগরদের তৈরি মান',
      detail: 'রূপগঞ্জ, টাঙ্গাইল ও ঢাকার স্থানীয় কারুশিল্পীদের থেকে সংগৃহীত প্রতিটি পণ্য যাচাইকৃত।',
    },
  ];

  const testimonials = [
    {
      quote:
        'জামদানি পাঞ্জাবি ও অক্সফোর্ড শার্টের কাপড়ের বুনন ও সেলাই অত্যন্ত নিখুঁত। ৪৮ ঘণ্টার মধ্যেই হাতে পেয়েছি এবং সাইজ একদম ঠিক ছিল।',
      author: 'রাফিউজ্জামান চৌধুরী',
      role: 'স্থপতি, ধানমন্ডি, ঢাকা',
    },
    {
      quote:
        'গাইবান্ধা শহরেই পরদিন চিনো প্যান্ট ও লিনেন শার্ট ডেলিভারি পেয়েছি। ফ্যাব্রিক ও ফিটিং দুটোই অসাধারণ মানের।',
      author: 'নুসরাত জাহান মীম',
      role: 'ইন্টেরিয়র ডিজাইনার, গাইবান্ধা',
    },
  ];

  return (
    <section id="story" className="border-t border-[#E6E4DE] bg-[#F2F0EA]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#1B4332]">
              আমাদের মান ও প্রতিশ্রুতি
            </p>
            <h2 className="font-display text-balance text-2xl font-bold leading-snug text-[#1C1B18] sm:text-3xl">
              হাসান স্টোর কেন তৈরি হয়েছে
            </h2>
            <p className="text-sm leading-relaxed text-[#52524E]">
              দেশীয় তাঁত, মানসম্মত শার্ট-প্যান্ট, সিরামিক ও প্রাকৃতিক উপাদানের আধুনিক ব্যবহার
              নিশ্চিত করাই আমাদের লক্ষ্য। গাইবান্ধা থেকে শুরু করে সারাদেশে আমরা বিশ্বস্ততার সাথে
              খাঁটি পণ্য পৌঁছে দিই।
            </p>
            <button
              type="button"
              onClick={onOpenMessage}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-[#D8D5CD] bg-white px-4 py-2 text-xs font-semibold text-[#1C1B18] transition-colors hover:border-[#1B4332] hover:text-[#1B4332]"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>সরাসরি মেসেজ পাঠান</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
            {guarantees.map((item) => (
              <div
                key={item.number}
                className="flex flex-col justify-between gap-3 rounded-xl border border-[#E6E4DE] bg-white p-5"
              >
                <span className="text-xs font-semibold tabular-nums text-[#1B4332]">
                  {item.number}
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#1C1B18]">{item.title}</h3>
                  <p className="text-xs leading-relaxed text-[#52524E]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attributable Customer Testimonials adjacent to claims */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#DFDDD4] pt-10 md:grid-cols-2">
          {testimonials.map((item) => (
            <blockquote
              key={item.author}
              className="flex flex-col justify-between gap-4 rounded-xl border border-[#E6E4DE] bg-white p-6"
            >
              <p className="text-sm leading-relaxed text-[#1C1B18]">“{item.quote}”</p>
              <footer className="text-xs text-[#52524E]">
                <strong className="font-semibold text-[#1C1B18]">{item.author}</strong> · {item.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
