
import * as LucideIcons from 'lucide-react';
import { 
  Smartphone, Monitor, Laptop, Tv, Speaker, Camera, Watch, 
  Shirt, User, Baby, Footprints, ShoppingBag, 
  Home, Utensils, Sofa, Palette, Lightbulb,
  Sparkles, Scissors, Smile, Wind,
  ShoppingCart, Coffee, Candy, Leaf,
  Gamepad, Backpack, BookOpen,
  Car, Settings, Radio, Zap, Heart, Store, Trophy,
  Headphones, Cpu, Video, ShieldCheck, Layers,
  Refrigerator, WashingMachine, Thermometer, Microwave,
  ShoppingBasket, Flower2, Dumbbell, Music, Dog, Gift,
  PenTool, Armchair, Glasses, Briefcase, 
  Flame, Bath, Pipette, SprayCan, 
  Soup, Cookie, Wine, 
  Trash2, Bed, Lamp, Wrench, CarFront, Library, Music2, Bone, LayoutGrid,
  Stethoscope, HeartPulse, HardHat, Bike, Package
} from 'lucide-react';
import { CategoryType, Product, Story, CharityOrg, Currency } from './types';

export const getIconByName = (name: string) => {
  const Icon = (LucideIcons as any)[name] || Package;
  return Icon;
};

export const CURRENCY_MAP: Record<Currency, { symbol: string, rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  IQD: { symbol: 'د.ع', rate: 1310 },
  JOD: { symbol: 'د.أ', rate: 0.71 },
  SYP: { symbol: 'ل.س', rate: 13000 },
  LBP: { symbol: 'ل.ل', rate: 89500 }
};

// شجرة التصنيفات الكاملة (Amazon Architecture)
export const DETAILED_CATEGORIES = [
  {
    id: 'electronics',
    name_ar: 'الإلكترونيات',
    icon_name: 'Zap',
    children: [
      {
        id: 'computers',
        name_ar: 'الكمبيوتر واللابتوب',
        icon_name: 'Laptop',
        children: [
          { 
            id: 'pc-parts', 
            name_ar: 'قطع الكمبيوتر', 
            icon_name: 'Cpu',
            children: [
              { id: 'processors', name_ar: 'معالجات CPUs' },
              { id: 'gpu', name_ar: 'كروت شاشة GPU' },
              { id: 'ram', name_ar: 'ذاكرة RAM' }
            ]
          },
          { id: 'laptops-all', name_ar: 'أجهزة لابتوب كاملة', children: [] }
        ]
      },
      {
        id: 'mobiles',
        name_ar: 'الموبايلات',
        icon_name: 'Smartphone',
        children: [
          { id: 'smartphones', name_ar: 'هواتف ذكية', children: [] },
          { id: 'tablets', name_ar: 'أجهزة لوحية', children: [] }
        ]
      }
    ]
  },
  {
    id: 'fashion',
    name_ar: 'الأزياء والملابس',
    icon_name: 'Shirt',
    children: [
      { id: 'men', name_ar: 'رجالي', icon_name: 'User', children: [] },
      { id: 'women', name_ar: 'نسائي', icon_name: 'ShoppingBag', children: [] },
      { id: 'kids', name_ar: 'أطفال', icon_name: 'Baby', children: [] }
    ]
  },
  { id: 'home', name_ar: 'المنزل والمطبخ', icon_name: 'Home', children: [] },
  { id: 'grocery', name_ar: 'البقالة والسوبرماركت', icon_name: 'ShoppingBasket', children: [] },
  { id: 'beauty', name_ar: 'الجمال والعناية', icon_name: 'Sparkles', children: [] },
  { id: 'sports', name_ar: 'الرياضة والنشاط', icon_name: 'Dumbbell', children: [] },
  { id: 'toys', name_ar: 'الألعاب والهوايات', icon_name: 'Gamepad', children: [] },
  { id: 'automotive', name_ar: 'السيارات ومعداتها', icon_name: 'Car', children: [] },
  { id: 'books', name_ar: 'الكتب والمكتبة', icon_name: 'BookOpen', children: [] },
  { id: 'tools', name_ar: 'العدد والأدوات', icon_name: 'Wrench', children: [] },
  { id: 'pets', name_ar: 'مستلزمات الحيوانات', icon_name: 'Dog', children: [] },
  { id: 'handmade', name_ar: 'الصناعات اليدوية', icon_name: 'Palette', children: [] }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    kind: 'technical',
    name: { ar: 'آيفون 15 برو ماكس', en: 'iPhone 15 Pro Max' },
    description: { ar: 'أحدث هواتف آبل بأداء خارق.', en: 'Latest Apple iPhone' },
    price: 1199,
    image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800',
    category: CategoryType.ELECTRONICS,
    rating: 4.9,
    reviewsCount: 2450,
    sellerId: 's1',
    sellerName: 'تكنو دمشق',
    sellerTier: 'gold',
    isTrusted: true,
    // Fix: Added missing required property 'stock'
    stock: 50,
    country: 'سوريا',
    isB2B: false,
    isDeal: true,
    isSponsored: true,
    salesCount: 500
  }
];

export const MOCK_STORIES: Story[] = [
  { id: 's1', type: 'offer', title: 'خصم 50%', image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=800', icon: Zap, content: 'عروض حصرية!' }
];

export const MOCK_CHARITIES: CharityOrg[] = [
  { id: 'c1', name: 'بصمة خير', logo: 'https://i.ibb.co/C5RzM8GL/Gemini-Generated-Image-w4k0ntw4k0ntw4k0.png', description: 'دعم الأسر.' },
];
