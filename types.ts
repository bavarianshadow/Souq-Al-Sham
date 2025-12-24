
export enum CategoryType {
  ELECTRONICS = 'الإلكترونيات',
  HOME_APPLIANCES = 'الأجهزة المنزلية',
  FASHION = 'الأزياء',
  BEAUTY = 'الجمال والعناية الشخصية',
  HOME_KITCHEN = 'المنزل والمطبخ',
  SUPERMARKET = 'السوبر ماركت',
  TOYS = 'الألعاب والهوايات',
  SPORTS = 'الرياضة واللياقة',
  AUTOMOTIVE = 'السيارات والإكسسوارات',
  BOOKS = 'الكتب والموسيقى',
  OFFICE = 'المستلزمات المكتبية',
  PETS = 'الحيوانات الأليفة',
  HANDICRAFTS = 'الصناعات اليدوية والتراثية',
  CHARITY = 'الأعمال الخيرية'
}

export type ProductKind = 'technical' | 'fashion' | 'consumable' | 'handmade' | 'digital' | 'general';
export type LanguageType = 'ar' | 'en';
export type CustomerTier = 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
export type Currency = 'USD' | 'IQD' | 'JOD' | 'SYP' | 'LBP';

export interface Language {
  ar: string;
  en: string;
}

export interface Product {
  id: string;
  kind: ProductKind;
  name: Language;
  description: Language;
  price: number; 
  originalPrice?: number;
  discountPercentage?: number;
  image: string; 
  category: string;
  category_id?: string;
  store_id?: string;
  sellerName: string;
  sellerId: string;
  sellerTier: 'gold' | 'silver' | 'bronze';
  isTrusted: boolean;
  stock: number;
  created_at?: string;
  status?: 'active' | 'inactive' | 'draft';
  rating: number;
  reviewsCount: number;
  country: string;
  isB2B?: boolean;
  isDeal?: boolean;
  isSponsored?: boolean;
  salesCount?: number;
  isPremiumExclusive?: boolean;
  isNewRelease?: boolean;
  images?: string[];
  specs?: Record<string, string>;
}

export interface Story {
  id: string;
  type: 'offer' | 'new' | 'general';
  title: string;
  image: string;
  icon: any;
  content: string;
}

export interface CharityOrg {
  id: string;
  name: string;
  logo: string;
  description: string;
}

export type OrderStatus = 'received' | 'confirmed' | 'preparing' | 'dispatched' | 'delivered' | 'cancelled';

export interface OrderHistory {
  status: OrderStatus;
  timestamp: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  total: number;
  status: OrderStatus;
  history?: OrderHistory[];
  address: string;
  city: string;
  paymentMethod: string;
  trackingNumber?: string;
  shippingCarrier?: string;
  items: any[];
  createdAt: string;
}

export interface MerchantMetrics {
  totalSales: number;
  ordersCount: number;
  activeProducts: number;
  averageRating: number;
  balance: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  isMerchant?: boolean;
  isPremium?: boolean;
  tier: CustomerTier;
  walletBalance: number;
  loyaltyPoints: number;
  storeInfo?: {
    id: string;
    store_name: string;
    logo_url?: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
  isWholesale?: boolean;
}

export interface AppSettings {
  language: LanguageType;
  currency: Currency;
  theme: 'light' | 'dark';
}
