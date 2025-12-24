import React, { useState, useEffect, Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useParams, Link } from 'react-router-dom';
import Header from './components/Header';
import MobileHeader from './components/MobileHeader';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import StoryBar from './components/StoryBar';
import Auth from './components/Auth';
import CustomerLayout from './components/CustomerLayout';
import { Product, CartItem, AppSettings } from './types';
import { api } from './services/api';
import { getIconByName } from './constants';
import { Loader2, AlertCircle, Menu, X } from 'lucide-react';
import { supabase } from './services/supabase';

// تحميل الصفحات الثقيلة "عند الحاجة فقط"
const ProductDetailsPage = lazy(() => import('./components/ProductDetailsPage'));
const CategoryView = lazy(() => import('./components/CategoryView'));
const CheckoutFlow = lazy(() => import('./components/CheckoutFlow'));
const OrderConfirmationPage = lazy(() => import('./components/OrderConfirmationPage'));
const MerchantDashboard = lazy(() => import('./components/MerchantDashboard'));
const MerchantLogin = lazy(() => import('./components/MerchantLogin'));
const StorePage = lazy(() => import('./components/StorePage'));
const CustomerProfile = lazy(() => import('./components/CustomerProfile'));
const MyOrders = lazy(() => import('./components/MyOrders'));
const AddressBook = lazy(() => import('./components/AddressBook'));
const Wishlist = lazy(() => import('./components/Wishlist'));
const TrackOrderPage = lazy(() => import('./components/TrackOrderPage'));

// الأدمن
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));
const AdminLogin = lazy(() => import('./components/AdminLogin'));

// مكونات الواجهة الرئيسية
import BestSellers from './components/BestSellers';
import DealOfTheDaySection from './components/DealOfTheDaySection';
import ReleasesBar from './components/ReleasesBar';
import CategoriesSection from './components/CategoriesSection';

const App: React.FC = () => {
  const [settings] = useState<AppSettings>({ language: 'ar', currency: 'USD', theme: 'light' });
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [heroBanners, setHeroBanners] = useState<any[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loadingContent, setLoadingContent] = useState(true);

  useEffect(() => {
    initApp();
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' || event === 'USER_UPDATED') {
        const currentUser = await api.getCurrentUser();
        setUser(currentUser);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const initApp = async () => {
    try {
      const currentUser = await api.getCurrentUser();
      setUser(currentUser);
      const [prods, cats, banners] = await Promise.all([
        api.getProducts(),
        api.getCategories(),
        api.getMarketingAssets('hero_banner')
      ]);
      setProducts(prods);
      setCategories(cats);
      setHeroBanners(banners);
    } catch (e) { console.error(e); } 
    finally { 
      setLoadingContent(false); 
      const loader = document.getElementById('initial-loader');
      if (loader) loader.classList.add('hidden');
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    initApp();
  };

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { product, quantity: 1, isWholesale: false }];
    });
  };

  const handleCheckoutComplete = () => setCartItems([]);

  const PageLoader = (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <Loader2 className="w-10 h-10 text-shami-gold animate-spin" />
      <p className="mt-4 font-black text-shami-olive text-sm animate-pulse">جاري تحضير الصفحة...</p>
    </div>
  );

  const isAdminPath = window.location.hash.startsWith('#/admin');

  return (
    <Router>
      <div className={`flex flex-col min-h-screen bg-white ${!isAdminPath ? 'pb-[65px] md:pb-0' : ''}`}>
        
        {/* هيدر الديسكتوب - يظهر فقط في الشاشات الكبيرة */}
        {!isAdminPath && (
          <div className="hidden md:block">
            <Header 
              settings={settings} activeCategories={categories}
              onCartClick={() => setIsCartOpen(true)} onLoginClick={() => setIsAuthOpen(true)}
              onControlPanelClick={() => {}} cartCount={cartItems.length} user={user}
              onCategoryNav={() => {}} onLogout={handleLogout}
            />
          </div>
        )}

        {/* هيدر الموبايل الجديد - يظهر فقط في الشاشات الصغيرة */}
        {!isAdminPath && (
          <MobileHeader 
            cartCount={cartItems.length} 
            onMenuClick={() => setIsMobileMenuOpen(true)} 
          />
        )}
        
        <div className={`flex-1 ${!isAdminPath ? 'md:mt-[112px]' : ''}`}>
          <Suspense fallback={PageLoader}>
            <Routes>
              <Route path="/" element={<Home products={products} categories={categories} heroBanners={heroBanners} onAddToCart={addToCart} settings={settings} loading={loadingContent} />} />
              <Route path="/browse/:catId" element={<CategoryView settings={settings} onAddToCart={addToCart} />} />
              <Route path="/browse/:catId/:subId" element={<CategoryView settings={settings} onAddToCart={addToCart} />} />
              <Route path="/browse/:catId/:subId/:childId" element={<CategoryView settings={settings} onAddToCart={addToCart} />} />
              <Route path="/product/:id" element={<ProductDetailsPageWrapper settings={settings} onAddToCart={addToCart} products={products} />} />
              <Route path="/store/:id" element={<StorePage settings={settings} onAddToCart={addToCart} />} />
              <Route path="/checkout" element={<CheckoutFlow cartItems={cartItems} settings={settings} user={user} onComplete={handleCheckoutComplete} onCancel={() => {}} />} />
              <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
              
              <Route path="/customer/profile" element={user ? <CustomerLayout user={user} onLogout={handleLogout}><CustomerProfile user={user} settings={settings} onUpdate={initApp} onLogout={handleLogout} /></CustomerLayout> : <HomeRedirect />} />
              <Route path="/customer/orders" element={user ? <CustomerLayout user={user} onLogout={handleLogout}><MyOrders /></CustomerLayout> : <HomeRedirect />} />
              <Route path="/customer/addresses" element={user ? <CustomerLayout user={user} onLogout={handleLogout}><AddressBook /></CustomerLayout> : <HomeRedirect />} />
              <Route path="/customer/wishlist" element={user ? <CustomerLayout user={user} onLogout={handleLogout}><Wishlist onAddToCart={addToCart} /></CustomerLayout> : <HomeRedirect />} />

              <Route path="/track-order" element={<TrackOrderPage />} />
              
              <Route path="/admin/login" element={<AdminLogin settings={settings} onLogin={initApp} />} />
              <Route path="/admin" element={user?.role === 'admin' ? <AdminDashboard onLogout={handleLogout} /> : <HomeRedirect />} />
              
              <Route path="/merchant/login" element={<MerchantLogin settings={settings} onLogin={initApp} />} />
              <Route path="/merchant/dashboard" element={<MerchantDashboard merchant={user} />} />
              <Route path="/merchant/orders" element={<MerchantDashboard merchant={user} />} />
              <Route path="/merchant/settings" element={<MerchantDashboard merchant={user} />} />
            </Routes>
          </Suspense>
        </div>
        
        {!isAdminPath && (
          <div className="hidden md:block">
            <Footer onJoinSeller={() => {}} />
          </div>
        )}

        {!isAdminPath && <AIAssistant />}

        {/* شريط التنقل السفلي للموبايل */}
        {!isAdminPath && (
          <MobileBottomNav 
            cartCount={cartItems.length} 
            onMenuClick={() => setIsMobileMenuOpen(true)} 
          />
        )}

        {isAuthOpen && <Auth onClose={() => setIsAuthOpen(false)} lang={settings.language} onLogin={initApp} />}
        
        {/* Drawer القائمة الموحد للموبايل */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-[500] animate-in fade-in duration-300">
             <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
             <div className="absolute right-0 top-0 bottom-0 w-[85%] bg-white animate-in slide-in-from-right duration-300 flex flex-col shadow-2xl" dir="rtl">
                <div className="bg-shami-olive p-6 text-white flex items-center justify-between oriental-pattern">
                   <div>
                     <h2 className="text-xl font-amiri font-black text-shami-gold">سوق الشام</h2>
                     <p className="text-[10px] font-bold text-shami-gold/60">القائمة الرئيسية</p>
                   </div>
                   <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-white/10 rounded-xl">
                     <X className="w-6 h-6" />
                   </button>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                   <div className="space-y-1">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">الأقسام الرئيسية</h4>
                      {categories.map((cat: any) => (
                        <Link 
                          key={cat.id} 
                          to={`/browse/${cat.id}`} 
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 font-bold text-xs"
                        >
                          {cat.name_ar}
                          <Menu className="w-4 h-4 text-slate-300" />
                        </Link>
                      ))}
                   </div>

                   <div className="space-y-1 border-t pt-6">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">الحساب</h4>
                      {!user ? (
                        <button onClick={() => { setIsAuthOpen(true); setIsMobileMenuOpen(false); }} className="w-full text-right p-4 font-black text-shami-olive">دخول / تسجيل</button>
                      ) : (
                        <Link to="/customer/profile" onClick={() => setIsMobileMenuOpen(false)} className="block p-4 font-black text-shami-olive">ملفي الشخصي</Link>
                      )}
                      <Link to="/track-order" onClick={() => setIsMobileMenuOpen(false)} className="block p-4 font-black text-shami-olive">تتبع الطلبات</Link>
                      <Link to="/merchant/login" onClick={() => setIsMobileMenuOpen(false)} className="block p-4 font-black text-shami-gold">بيع في سوق الشام</Link>
                   </div>
                </div>
             </div>
          </div>
        )}
      </div>
    </Router>
  );
};

const HomeRedirect = () => {
  const navigate = useNavigate();
  useEffect(() => { navigate('/'); }, []);
  return null;
};

const Home = ({ products, categories, heroBanners, onAddToCart, settings, loading }: any) => {
  const navigate = useNavigate();
  return (
    <main className="pb-10">
      <div className="main-container pt-2 md:pt-3">
        <StoryBar />
        
        {/* Banner Section - Optimized for Mobile Aspect Ratio */}
        {loading ? (
          <div className="h-48 md:h-[450px] rounded-3xl md:rounded-[3rem] bg-slate-100 animate-pulse mb-6 md:mb-10"></div>
        ) : (
          <div className="relative h-48 md:h-[450px] rounded-3xl md:rounded-[3rem] overflow-hidden shadow-sm mb-6 md:mb-10 group animate-in fade-in duration-700 bg-slate-50">
             <img src={heroBanners?.[0]?.image_url} className="absolute inset-0 w-full h-full object-cover" loading="eager" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent flex items-end p-6 md:p-20 text-white text-right">
                <div className="space-y-2 md:space-y-4 max-w-2xl">
                  <h2 className="text-xl md:text-7xl font-black font-amiri text-white drop-shadow-lg">{heroBanners?.[0]?.title_ar}</h2>
                  <button className="bg-yellow-500 text-slate-900 px-6 py-2 md:px-8 md:py-3 rounded-xl md:rounded-2xl font-black text-[10px] md:text-sm shadow-xl active:scale-95 transition-all">اكتشف الآن</button>
                </div>
             </div>
          </div>
        )}
        
        {/* Categories Horizontal Scroll on Mobile */}
        <CategoriesSection 
          categories={categories} 
          loading={loading} 
          onCategoryClick={(id) => navigate(`/browse/${id}`)} 
        />

         {!loading && (
           <div className="space-y-4 md:space-y-10">
             <ReleasesBar lang={settings.language} products={products} onAddToCart={onAddToCart} onProductClick={(id: any) => navigate(`/product/${id}`)} />
             <DealOfTheDaySection products={products} settings={settings} onAddToCart={onAddToCart} />
             <BestSellers products={products} settings={settings} onAddToCart={onAddToCart} onProductClick={(id: any) => navigate(`/product/${id}`)} />
           </div>
         )}
      </div>
    </main>
  );
};

const ProductDetailsPageWrapper = ({ settings, onAddToCart, products }: any) => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [fetching, setFetching] = useState(true);
  useEffect(() => {
    const fetchProduct = async () => {
      setFetching(true);
      const existing = products.find((p: any) => p.id === id);
      if (existing) { setProduct(existing); setFetching(false); } 
      else { const p = await api.getProductById(id!); setProduct(p); setFetching(false); }
    };
    if (id) fetchProduct();
  }, [id, products]);
  if (fetching) return <div className="main-container py-20 flex justify-center"><Loader2 className="animate-spin text-yellow-500 w-12 h-12" /></div>;
  if (!product) return <div className="p-20 text-center font-black text-slate-800"><AlertCircle className="w-20 h-20 text-red-400 mx-auto mb-4" />المنتج غير متوفر.</div>;
  return <ProductDetailsPage product={product} settings={settings} onAddToCart={onAddToCart} />;
};

export default App;