/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MessageModal, StoreMessage } from './components/MessageModal';
import { Navbar } from './components/Navbar';
import { OrderTrackingModal } from './components/OrderTrackingModal';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { PromoBanner } from './components/PromoBanner';
import { StorySection } from './components/StorySection';
import { CATEGORIES, PRODUCTS } from './data/products';
import {
  CartItem,
  Order,
  OrderFormData,
  OrderStatus,
  Product,
  ProductCategory,
  SortOption,
} from './types/store';
import { toBengaliDigits } from './utils/format';

const STORAGE_KEYS = {
  cart: 'hasan_store_cart_v1',
  wishlist: 'hasan_store_wishlist_v1',
  orders: 'hasan_store_orders_v1',
  messages: 'hasan_store_messages_v1',
};

const ORDER_SEQUENCE: OrderStatus[] = [
  'অর্ডার গৃহীত',
  'প্যাকেজিং চলছে',
  'কুরিয়ারে হস্তান্তর',
  'ডেলিভারি সম্পন্ন',
];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<Order[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [messages, setMessages] = useState<StoreMessage[]>(() =>
    readStorage(STORAGE_KEYS.messages, [])
  );

  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('সবগুলো');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [trackingOrderId, setTrackingOrderId] = useState<string | undefined>(undefined);
  const [messageOpen, setMessageOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.messages, JSON.stringify(messages));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'সবগুলো' && product.category !== selectedCategory) {
        return false;
      }
      if (showWishlistOnly && !wishlist.includes(product.id)) {
        return false;
      }
      if (query) {
        const haystack =
          `${product.name} ${product.subtitle} ${product.category} ${product.material}`.toLowerCase();
        return haystack.includes(query);
      }
      return true;
    });

    if (sortOption === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOption === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => a.featuredRank - b.featuredRank);
  }, [selectedCategory, searchQuery, sortOption, showWishlistOnly, wishlist]);

  const totalCartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToCart = (
    product: Product,
    variant: string,
    size: string | undefined,
    quantity: number
  ) => {
    const key = `${product.id}__${variant}__${size ?? 'std'}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.image,
          svgType: product.svgType,
          variant,
          size,
          quantity,
        },
      ];
    });
  };

  const handleQuickAdd = (product: Product) => {
    const defaultVariant = product.variants[0] ?? 'স্ট্যান্ডার্ড';
    const defaultSize = product.sizes ? product.sizes[0] : undefined;
    handleAddToCart(product, defaultVariant, defaultSize, 1);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (
    customer: OrderFormData,
    promoCode: string | undefined,
    discount: number,
    shippingFee: number
  ): Order => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const total = Math.max(0, subtotal - discount) + shippingFee;
    const orderNumber = 1042 + orders.length;
    const newOrder: Order = {
      id: `#CH-${orderNumber}`,
      createdAt: new Date().toISOString(),
      items: [...cart],
      subtotal,
      discount,
      promoCode,
      shippingFee,
      total,
      customer,
      status: 'অর্ডার গৃহীত',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order;
        const idx = ORDER_SEQUENCE.indexOf(order.status);
        const nextStatus =
          idx >= 0 && idx < ORDER_SEQUENCE.length - 1
            ? ORDER_SEQUENCE[idx + 1]
            : order.status;
        return { ...order, status: nextStatus };
      })
    );
  };

  const handleOpenTracking = (orderId?: string) => {
    setTrackingOrderId(orderId);
    setTrackingOpen(true);
  };

  const handleToggleWishlistFilter = () => {
    setShowWishlistOnly((prev) => !prev);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSelectedCategory('সবগুলো');
    setSearchQuery('');
    setShowWishlistOnly(false);
    setSortOption('featured');
  };

  const handleSendMessage = (msg: Omit<StoreMessage, 'id' | 'createdAt'>) => {
    const entry: StoreMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [entry, ...prev]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F7F4] text-[#1C1B18]">
      <PromoBanner
        onSelectOfferCategory={(category) => {
          setSelectedCategory(category);
          setShowWishlistOnly(false);
          document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenTracking={() => handleOpenTracking()}
        onToggleWishlistFilter={handleToggleWishlistFilter}
        showWishlistOnly={showWishlistOnly}
      />

      <main className="flex-1">
        <HeroSection
          onExploreClick={() =>
            document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })
          }
          onViewClothing={() => {
            setSelectedCategory('শার্ট');
            setShowWishlistOnly(false);
            document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Featured Product Collection & Filter Toolbar */}
        <section id="collection" className="border-t border-[#E6E4DE] bg-[#F8F7F4] py-12 sm:py-16">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 border-b border-[#E6E4DE] pb-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold text-[#1C1B18] sm:text-3xl">
                    নির্বাচিত সংগ্রহ
                  </h2>
                  <p className="text-sm text-[#52524E]">
                    মোট {toBengaliDigits(filteredProducts.length)}টি পণ্য প্রদর্শিত হচ্ছে
                    {showWishlistOnly ? ' · পছন্দের তালিকা' : ''}
                  </p>
                </div>

                {/* Search & Sort Controls */}
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#78766E]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="পণ্য খুঁজুন (যেমন: শার্ট, প্যান্ট, শাড়ি)..."
                      aria-label="পণ্য অনুসন্ধান করুন"
                      className="h-10 w-full rounded-lg border border-[#D8D5CD] bg-white pr-8 pl-9 text-sm text-[#1C1B18] placeholder:text-[#8E8C84] focus:border-[#1B4332] focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="খোঁজা মুছুন"
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-[#78766E] hover:text-[#1C1B18]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#52524E]" />
                    <select
                      value={sortOption}
                      onChange={(e) => setSortOption(e.target.value as SortOption)}
                      aria-label="পণ্য সাজানোর ক্রম"
                      className="h-10 cursor-pointer rounded-lg border border-[#D8D5CD] bg-white px-3 text-sm text-[#1C1B18] focus:border-[#1B4332] focus:outline-none"
                    >
                      <option value="featured">জনপ্রিয় সংগ্রহ</option>
                      <option value="price-asc">দাম: কম থেকে বেশি</option>
                      <option value="price-desc">দাম: বেশি থেকে কম</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Category Filter Segmented Control */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="পণ্য ক্যাটাগরি"
                  className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EAE7DF] p-1"
                >
                  {CATEGORIES.map((category) => {
                    const active = selectedCategory === category.label;
                    return (
                      <button
                        key={category.label}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(category.label)}
                        className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          active
                            ? 'bg-white text-[#1C1B18] shadow-xs'
                            : 'text-[#52524E] hover:text-[#1C1B18]'
                        }`}
                      >
                        {category.label} ({toBengaliDigits(category.count)})
                      </button>
                    );
                  })}
                </div>

                {showWishlistOnly && (
                  <button
                    type="button"
                    onClick={() => setShowWishlistOnly(false)}
                    className="cursor-pointer text-xs font-semibold text-[#1B4332] underline underline-offset-4"
                  >
                    সব পণ্য দেখুন
                  </button>
                )}
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-xl border border-[#E6E4DE] bg-white px-6 py-14 text-center">
                <p className="text-base font-semibold text-[#1C1B18]">
                  এই মুহূর্তে কোনো পণ্য পাওয়া যায়নি
                </p>
                <p className="max-w-md text-sm text-[#52524E]">
                  {showWishlistOnly
                    ? 'আপনার পছন্দের তালিকায় এখনো কোনো পণ্য যোগ করা হয়নি।'
                    : 'অন্য কীওয়ার্ড বা ক্যাটাগরি দিয়ে আবার চেষ্টা করুন।'}
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-2 min-h-[40px] cursor-pointer rounded-lg bg-[#1B4332] px-5 py-2 text-xs font-semibold text-white hover:bg-[#143326]"
                >
                  ফিল্টার রিসেট করুন
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onOpenDetail={setActiveProduct}
                    onQuickAdd={handleQuickAdd}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <StorySection onOpenMessage={() => setMessageOpen(true)} />
      </main>

      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setShowWishlistOnly(false);
        }}
        onOpenTracking={() => handleOpenTracking()}
        onOpenMessage={() => setMessageOpen(true)}
      />

      <ProductModal
        product={activeProduct}
        isWishlisted={activeProduct ? wishlist.includes(activeProduct.id) : false}
        onClose={() => setActiveProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onOpenTracking={handleOpenTracking}
      />

      <OrderTrackingModal
        isOpen={trackingOpen}
        orders={orders}
        initialOrderId={trackingOrderId}
        onClose={() => setTrackingOpen(false)}
        onAdvanceStatus={handleAdvanceOrderStatus}
      />

      <MessageModal
        isOpen={messageOpen}
        messages={messages}
        onClose={() => setMessageOpen(false)}
        onSendMessage={handleSendMessage}
      />
    </div>
  );
}
