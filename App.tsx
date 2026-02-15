
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Book, Order, CMSData, CartItem, OrderStatus, PaymentMethod, AdPosition } from './types';
import { INITIAL_BOOKS, INITIAL_CMS } from './constants';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import BookCard from './components/BookCard';
import AuthorBio from './components/AuthorBio';
import OrderForm from './components/OrderForm';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import CartSidebar from './components/CartSidebar';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminLogin from './components/admin/AdminLogin';
import AdRenderer from './components/AdRenderer';
import { ShoppingCart, LayoutDashboard, X, MessageCircle } from 'lucide-react';

const App: React.FC = () => {
  // State Management
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem('rumi_books');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('rumi_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [cms, setCms] = useState<CMSData>(() => {
    const saved = localStorage.getItem('rumi_cms');
    return saved ? JSON.parse(saved) : INITIAL_CMS;
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return sessionStorage.getItem('rumi_admin_auth') === 'true';
  });
  
  const [view, setView] = useState<'home' | 'success'>('home');
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  // Persist Data
  useEffect(() => {
    localStorage.setItem('rumi_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('rumi_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('rumi_cms', JSON.stringify(cms));
  }, [cms]);

  // Cart Functions
  const addToCart = (book: Book) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === book.id);
      if (existing) {
        return prev.map(item => item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...book, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, q: number) => {
    if (q < 1) return removeFromCart(id);
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: q } : item));
  };

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);
  }, [cart]);

  // Ads Filter
  const topAd = useMemo(() => cms.ads.find(a => a.position === AdPosition.TOP && a.isActive), [cms.ads]);
  const middleAd = useMemo(() => cms.ads.find(a => a.position === AdPosition.MIDDLE && a.isActive), [cms.ads]);
  const bottomAd = useMemo(() => cms.ads.find(a => a.position === AdPosition.BOTTOM && a.isActive), [cms.ads]);

  // Order Submission
  const handleCheckout = (customerInfo: { name: string, phone: string, address: string, method: PaymentMethod, notes: string }) => {
    const delivery = cartTotal > cms.settings.freeDeliveryThreshold ? 0 : cms.settings.deliveryChargeInside;
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      customerName: customerInfo.name,
      phone: customerInfo.phone,
      address: customerInfo.address,
      items: [...cart],
      totalAmount: cartTotal + delivery,
      deliveryCharge: delivery,
      status: OrderStatus.PENDING,
      paymentMethod: customerInfo.method,
      notes: customerInfo.notes,
      createdAt: new Date().toISOString(),
    };

    setOrders([newOrder, ...orders]);
    setLastOrder(newOrder);
    setCart([]);
    setView('success');
    setIsCartOpen(false);
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('rumi_admin_auth');
    setIsAdminOpen(false);
  };

  const handleAdminLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    sessionStorage.setItem('rumi_admin_auth', 'true');
  };

  // Render Logic
  if (isAdminOpen) {
    if (!isAdminAuthenticated) {
      return <AdminLogin onLoginSuccess={handleAdminLoginSuccess} onCancel={() => setIsAdminOpen(false)} />;
    }
    return (
      <AdminDashboard 
        books={books} 
        orders={orders} 
        cms={cms}
        onClose={() => setIsAdminOpen(false)}
        onUpdateBooks={setBooks}
        onUpdateOrders={setOrders}
        onUpdateCMS={setCms}
        onLogout={handleAdminLogout}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar onCartOpen={() => setIsCartOpen(true)} onAdminOpen={() => setIsAdminOpen(true)} cartCount={cart.length} />
      
      {view === 'home' ? (
        <main className="flex-grow">
          <Hero data={cms.hero} onAction={() => {
            const el = document.getElementById('books');
            el?.scrollIntoView({ behavior: 'smooth' });
          }} />

          {/* Top Ad Placement */}
          <AdRenderer ad={topAd} />

          {/* Featured Books */}
          <section id="books" className="py-16 px-4 max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-emerald-900 border-b-2 border-amber-500 w-fit mx-auto pb-2">আমাদের জনপ্রিয় বইসমূহ</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {books.map(book => (
                <BookCard key={book.id} book={book} onAddToCart={() => addToCart(book)} />
              ))}
            </div>
          </section>

          {/* Middle Ad Placement */}
          <AdRenderer ad={middleAd} />

          <section className="bg-emerald-900 text-white py-16 px-4">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-6">
                <h2 className="text-4xl font-bold italic">কেন এই বইগুলো পড়বেন?</h2>
                <ul className="space-y-4 text-lg text-emerald-100">
                  <li className="flex items-center gap-3">
                    <div className="bg-amber-500 rounded-full p-1 text-white">✓</div>
                    আধ্যাত্মিক ও মানসিক প্রশান্তি লাভ।
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="bg-amber-500 rounded-full p-1 text-white">✓</div>
                    সহজ ও সাবলীল জীবন বিধান।
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="bg-amber-500 rounded-full p-1 text-white">✓</div>
                    পরিবার ও সমাজের মেলবন্ধন।
                  </li>
                </ul>
              </div>
              <div className="flex-1 bg-white/10 p-8 rounded-2xl backdrop-blur-md">
                <h3 className="text-2xl font-bold mb-4">কম্বো অফার!</h3>
                <p className="mb-6 opacity-90">একসাথে ৩টি বই অর্ডার করলে ফ্রি হোম ডেলিভারি এবং বিশেষ উপহার।</p>
                <button 
                  onClick={() => {
                    const el = document.getElementById('order-form');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg"
                >
                  অফারটি নিন
                </button>
              </div>
            </div>
          </section>

          <AuthorBio data={cms.authorBio} />

          {/* Bottom Ad Placement */}
          <AdRenderer ad={bottomAd} />

          <Testimonials items={cms.testimonials} />
          
          <div id="order-form">
            <OrderForm 
              cartItems={cart} 
              onCheckout={handleCheckout} 
              settings={cms.settings}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          </div>

          <FAQ items={cms.faqs} />
        </main>
      ) : (
        <main className="flex-grow flex items-center justify-center p-4">
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full text-center space-y-6 border-t-8 border-emerald-600">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <ShoppingCart size={40} />
            </div>
            <h2 className="text-3xl font-bold text-emerald-900">অর্ডার সফল হয়েছে!</h2>
            <p className="text-slate-600">আমাদের কল সেন্টার থেকে শীঘ্রই আপনার সাথে যোগাযোগ করা হবে।</p>
            <div className="bg-slate-50 p-4 rounded-lg text-left">
              <p className="text-sm text-slate-500">অর্ডার আইডি: <span className="font-bold text-slate-800">#{lastOrder?.id}</span></p>
              <p className="text-sm text-slate-500">মোট টাকা: <span className="font-bold text-slate-800">৳{lastOrder?.totalAmount}</span></p>
            </div>
            <button 
              onClick={() => setView('home')}
              className="w-full bg-emerald-800 text-white py-3 rounded-xl font-bold hover:bg-emerald-900 transition-colors"
            >
              হোম পেজে ফিরে যান
            </button>
          </div>
        </main>
      )}

      <Footer settings={cms.settings} />

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        <a 
          href={`https://wa.me/${cms.settings.whatsappNumber}`} 
          target="_blank" 
          rel="noreferrer"
          className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
        >
          <MessageCircle size={24} />
          <span className="hidden group-hover:block font-bold">হোয়াটসঅ্যাপ অর্ডার</span>
        </a>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="bg-emerald-800 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform relative"
        >
          <ShoppingCart size={24} />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
              {cart.length}
            </span>
          )}
        </button>
      </div>

      {/* Sidebars */}
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        total={cartTotal}
        settings={cms.settings}
      />
    </div>
  );
};

export default App;
