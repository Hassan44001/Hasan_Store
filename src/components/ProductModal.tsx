import { useEffect, useState } from 'react';
import { Heart, Minus, Plus, Truck, X } from 'lucide-react';
import { Product } from '../types/store';
import { formatTaka, toBengaliDigits } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, variant: string, size: string | undefined, quantity: number) => void;
}

export function ProductModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState('');
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? '');
      setSelectedSize(product.sizes ? product.sizes[0] : undefined);
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const handleConfirm = () => {
    onAddToCart(product, selectedVariant, selectedSize, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[#E6E4DE] bg-[#F8F7F4] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="বন্ধ করুন"
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E6E4DE] bg-white text-[#1C1B18] transition-colors hover:bg-[#EAE7DF]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left Sticky Gallery */}
          <div className="bg-[#EAE7DF] md:col-span-6">
            <div className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[420px]">
              <ProductVisual
                image={product.image}
                svgType={product.svgType}
                alt={product.name}
              />
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:col-span-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#52524E]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.inStock ? 'স্টকে আছে' : 'স্টক শেষ'}</span>
                {product.tag && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#1B4332]">{product.tag}</span>
                  </>
                )}
              </div>

              <h2
                id="pdp-title"
                className="font-display text-2xl font-bold leading-snug text-[#1C1B18]"
              >
                {product.name}
              </h2>

              <div className="flex items-baseline gap-3 tabular-nums">
                <span className="text-2xl font-bold text-[#1C1B18]">
                  {formatTaka(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#78766E] line-through">
                    {formatTaka(product.originalPrice)}
                  </span>
                )}
              </div>

              <p className="text-sm leading-relaxed text-[#52524E]">{product.description}</p>

              {/* Variant Selector */}
              {product.variants.length > 0 && (
                <div className="space-y-2 pt-1">
                  <span className="block text-xs font-semibold text-[#1C1B18]">
                    রং / সংস্করণ: <span className="font-normal text-[#52524E]">{selectedVariant}</span>
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`min-h-[40px] cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                          selectedVariant === variant
                            ? 'border-[#1B4332] bg-[#1B4332] text-white'
                            : 'border-[#D8D5CD] bg-white text-[#1C1B18] hover:border-[#1C1B18]'
                        }`}
                      >
                        {variant}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-2 pt-1">
                  <span className="block text-xs font-semibold text-[#1C1B18]">
                    সাইজ নির্বাচন করুন:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-h-[40px] min-w-[44px] cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          selectedSize === size
                            ? 'border-[#1B4332] bg-[#1B4332] text-white'
                            : 'border-[#D8D5CD] bg-white text-[#1C1B18] hover:border-[#1C1B18]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Material & Delivery Metadata */}
              <div className="space-y-1.5 border-t border-[#E6E4DE] pt-4 text-xs text-[#52524E]">
                <p>
                  <strong className="font-semibold text-[#1C1B18]">উপাদান:</strong> {product.material}
                </p>
                <p className="flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-[#1B4332]" />
                  <span>{product.deliveryEstimate}</span>
                </p>
              </div>
            </div>

            {/* Quantity Stepper + Primary CTA */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#E6E4DE] pt-5">
              <div className="inline-flex h-11 items-center rounded-lg border border-[#D8D5CD] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="পরিমাণ কমান"
                  className="flex h-full w-10 cursor-pointer items-center justify-center text-[#1C1B18] hover:bg-[#F2F0EA]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-semibold tabular-nums text-[#1C1B18]">
                  {toBengaliDigits(quantity)}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="পরিমাণ বাড়ান"
                  className="flex h-full w-10 cursor-pointer items-center justify-center text-[#1C1B18] hover:bg-[#F2F0EA]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 min-h-[44px] cursor-pointer rounded-lg bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#143326]"
              >
                ব্যাগে যোগ করুন · {formatTaka(product.price * quantity)}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'পছন্দের তালিকা থেকে সরান' : 'পছন্দের তালিকায় যোগ করুন'}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#D8D5CD] bg-white text-[#1C1B18] hover:bg-[#F2F0EA]"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isWishlisted ? 'fill-[#9B2C2C] text-[#9B2C2C]' : 'text-[#52524E]'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
