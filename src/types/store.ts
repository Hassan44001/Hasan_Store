export type ProductCategory =
  | 'সবগুলো'
  | 'শার্ট'
  | 'প্যান্ট'
  | 'পোশাক'
  | 'ঘর সাজানো'
  | 'রূপচর্চা'
  | 'অনুষঙ্গ';

export type ProductSvgType =
  | 'leather-tote'
  | 'shirt-maroon'
  | 'shirt-blockprint'
  | 'shirt-sage'
  | 'pant-black-chino'
  | 'pant-stone-pleated'
  | 'pant-slate-jogger'
  | 'pant-espresso-corduroy';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type PaymentMethod = 'cod' | 'mfs';

export type OrderStatus =
  | 'অর্ডার গৃহীত'
  | 'প্যাকেজিং চলছে'
  | 'কুরিয়ারে হস্তান্তর'
  | 'ডেলিভারি সম্পন্ন';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ProductCategory, 'সবগুলো'>;
  price: number;
  originalPrice?: number;
  image?: string;
  svgType?: ProductSvgType;
  description: string;
  material: string;
  deliveryEstimate: string;
  variants: string[];
  sizes?: string[];
  inStock: boolean;
  tag?: string;
  featuredRank: number;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: string;
  price: number;
  image?: string;
  svgType?: ProductSvgType;
  variant: string;
  size?: string;
  quantity: number;
}

export interface OrderFormData {
  customerName: string;
  phone: string;
  district: string;
  address: string;
  note: string;
  paymentMethod: PaymentMethod;
}

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  shippingFee: number;
  total: number;
  customer: OrderFormData;
  status: OrderStatus;
}
