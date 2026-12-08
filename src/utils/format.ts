const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)] ?? digit);
}

export function formatTaka(amount: number): string {
  const formatted = Math.round(amount).toLocaleString('en-IN');
  return `৳${toBengaliDigits(formatted)}`;
}

export function formatBengaliDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    const months = [
      'জানুয়ারি',
      'ফেব্রুয়ারি',
      'মার্চ',
      'এপ্রিল',
      'মে',
      'জুন',
      'জুলাই',
      'আগস্ট',
      'সেপ্টেম্বর',
      'অক্টোবর',
      'নভেম্বর',
      'ডিসেম্বর',
    ];
    const day = toBengaliDigits(date.getDate());
    const month = months[date.getMonth()];
    const year = toBengaliDigits(date.getFullYear());
    return `${day} ${month}, ${year}`;
  } catch {
    return toBengaliDigits(isoString);
  }
}

export const FREE_SHIPPING_THRESHOLD = 2500;
export const STANDARD_SHIPPING_FEE = 80;
export const PROMO_CODES: Record<string, { discountRate: number; label: string }> = {
  HASAN10: { discountRate: 0.1, label: '১০% বিশেষ ছাড়' },
  CHARU10: { discountRate: 0.1, label: '১০% স্বাগত ছাড়' },
};
