import { useState } from 'react';
import { Check, Heart, Plus } from 'lucide-react';
import { Product } from '../types/store';
import { formatTaka } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenDetail: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenDetail,
  onQuickAdd,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E6E4DE] bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md">
      {/* Studio Product Visual (4:3 uniform aspect ratio) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE7DF]">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          aria-label={`${product.name} বিস্তারিত দেখুন`}
          className="block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1B4332]"
        >
          <ProductVisual
            image={product.image}
            svgType={product.svgType}
            alt={product.name}
            className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </button>

        {/* Wishlist toggle button (functional affordance) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isWishlisted ? 'পছন্দের তালিকা থেকে সরান' : 'পছন্দের তালিকায় যোগ করুন'}
          aria-pressed={isWishlisted}
          className="absolute top-3 right-3 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E6E4DE] bg-white/95 text-[#1C1B18] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isWishlisted ? 'fill-[#9B2C2C] text-[#9B2C2C]' : 'text-[#52524E]'
            }`}
            strokeWidth={1.8}
          />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2">
          {/* Unboxed clean metadata line (Zero-Pill Discipline) */}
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

          <button
            type="button"
            onClick={() => onOpenDetail(product)}
            className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
          >
            <h3 className="text-base font-semibold leading-snug text-[#1C1B18] transition-colors group-hover:text-[#1B4332]">
              {product.name}
            </h3>
          </button>

          <p className="line-clamp-1 text-sm text-[#52524E]">{product.subtitle}</p>
        </div>

        {/* Price & Action Baseline */}
        <div className="flex items-center justify-between gap-3 border-t border-[#F0EEE8] pt-4">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-base font-semibold text-[#1C1B18]">
              {formatTaka(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#78766E] line-through">
                {formatTaka(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!product.inStock}
            className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
              justAdded
                ? 'bg-[#2D6A4F] text-white'
                : 'bg-[#F2F0EA] text-[#1C1B18] hover:bg-[#1B4332] hover:text-white'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>ব্যাগে যুক্ত</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>ব্যাগে যোগ করুন</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
