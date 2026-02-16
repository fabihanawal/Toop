
import React, { useState, useRef } from 'react';
import { Book, Order, CMSData, OrderStatus, AdType, AdPosition, Ad } from '../../types';
import { 
  LayoutDashboard, 
  BookOpen, 
  ShoppingBag, 
  Settings as SettingsIcon, 
  LogOut, 
  Plus, 
  Edit2, 
  Trash2, 
  CheckCircle,
  Clock,
  DollarSign,
  X,
  Upload,
  Image as ImageIcon,
  MessageSquare,
  HelpCircle,
  User as UserIcon,
  ChevronRight,
  Save,
  Trash,
  Truck,
  MonitorPlay,
  PlayCircle,
  ExternalLink,
  Code,
  Link as LinkIcon
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface AdminDashboardProps {
  books: Book[];
  orders: Order[];
  cms: CMSData;
  onClose: () => void;
  onUpdateBooks: (books: Book[]) => void;
  onUpdateOrders: (orders: Order[]) => void;
  onUpdateCMS: (cms: CMSData) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  books, orders, cms, onClose, onUpdateBooks, onUpdateOrders, onUpdateCMS, onLogout 
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'books' | 'orders' | 'cms' | 'ads'>('overview');
  const [cmsTab, setCmsTab] = useState<'hero' | 'author' | 'faq' | 'testimonials' | 'settings'>('hero');
  const [showBookModal, setShowBookModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  
  // Ad Management State
  const [showAdModal, setShowAdModal] = useState(false);
  const [editingAd, setEditingAd] = useState<Ad | null>(null);
  const [adForm, setAdForm] = useState<Partial<Ad>>({
    title: '',
    type: AdType.IMAGE,
    content: '',
    link: '',
    position: AdPosition.TOP,
    isActive: true
  });

  // Book Form State
  const [bookForm, setBookForm] = useState<Partial<Book>>({
    title: '',
    author: 'মাসুদা সুলতানা রুমি',
    description: '',
    price: 0,
    discountPrice: 0,
    stock: 0,
    imageUrl: '',
    category: 'ইসলামিক জীবন',
    isFeatured: false
  });

  const bookFileInputRef = useRef<HTMLInputElement>(null);
  const adFileInputRef = useRef<HTMLInputElement>(null);

  // Stats
  const totalRevenue = orders.filter(o => o.status === OrderStatus.DELIVERED).reduce((acc, o) => acc + o.totalAmount, 0);
  const pendingOrders = orders.filter(o => o.status === OrderStatus.PENDING).length;
  
  const chartData = orders.slice(0, 10).map(o => ({
    name: o.customerName.split(' ')[0],
    amount: o.totalAmount
  }));

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    onUpdateOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  };

  const deleteBook = (id: string) => {
    if (confirm('আপনি কি নিশ্চিত যে এই বইটি ডিলিট করতে চান?')) {
      onUpdateBooks(books.filter(b => b.id !== id));
    }
  };

  // EDIT BOOK HANDLER
  const handleEditClick = (book: Book) => {
    setEditingBook(book);
    setBookForm({
      title: book.title,
      author: book.author,
      description: book.description,
      price: book.price,
      discountPrice: book.discountPrice,
      stock: book.stock,
      imageUrl: book.imageUrl,
      category: book.category,
      isFeatured: book.isFeatured
    });
    setShowBookModal(true);
  };

  const handleAddClick = () => {
    setEditingBook(null);
    setBookForm({
      title: '',
      author: 'মাসুদা সুলতানা রুমি',
      description: '',
      price: 0,
      discountPrice: 0,
      stock: 0,
      imageUrl: '',
      category: 'ইসলামিক জীবন',
      isFeatured: false
    });
    setShowBookModal(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        alert('ছবির সাইজ ২ মেগাবাইটের বেশি হতে পারবে না।');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setBookForm(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookForm.title || !bookForm.price || !bookForm.imageUrl) {
      alert('দয়া করে বইয়ের নাম, মূল্য এবং ছবি প্রদান করুন।');
      return;
    }

    if (editingBook) {
      const updatedBooks = books.map(b => 
        b.id === editingBook.id ? { ...b, ...bookForm } as Book : b
      );
      onUpdateBooks(updatedBooks);
    } else {
      const newBook: Book = {
        ...bookForm,
        id: Math.random().toString(36).substr(2, 9),
      } as Book;
      onUpdateBooks([...books, newBook]);
    }
    setShowBookModal(false);
  };

  // Ad Handlers
  const handleAddAdClick = () => {
    setEditingAd(null);
    setAdForm({
      title: '',
      type: AdType.IMAGE,
      content: '',
      link: '',
      position: AdPosition.TOP,
      isActive: true
    });
    setShowAdModal(true);
  };

  const handleEditAdClick = (ad: Ad) => {
    setEditingAd(ad);
    setAdForm(ad);
    setShowAdModal(true);
  };

  const deleteAd = (id: string) => {
    if (confirm('এই বিজ্ঞাপনটি মুছে ফেলতে চান?')) {
      onUpdateCMS({ ...cms, ads: cms.ads.filter(a => a.id !== id) });
    }
  };

  const handleSaveAd = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAd) {
      const updated = cms.ads.map(a => a.id === editingAd.id ? { ...a, ...adForm } as Ad : a);
      onUpdateCMS({ ...cms, ads: updated });
    } else {
      const newAd: Ad = {
        ...adForm,
        id: Math.random().toString(36).substr(2, 9),
      } as Ad;
      onUpdateCMS({ ...cms, ads: [...cms.ads, newAd] });
    }
    setShowAdModal(false);
  };

  const labelClass = "block text-[10px] font-black uppercase text-slate-500 mb-2 tracking-widest ml-1";
  const inputClass = "w-full px-6 py-4 bg-white border-2 border-slate-200 rounded-2xl outline-none focus:border-emerald-600 transition-all font-bold text-slate-900 placeholder:text-slate-300";

  return (
    <div className="flex h-screen bg-slate-100 font-sans relative overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-emerald-950 text-emerald-100 flex flex-col shadow-2xl z-20">
        <div className="p-10 border-b border-emerald-900/50 text-center">
            <div className="bg-amber-500 p-3 rounded-2xl text-white inline-block mb-3">
               <BookOpen size={28} />
            </div>
            <h2 className="text-xl font-black text-white tracking-tight">অ্যাডমিন প্যানেল</h2>
            <p className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-bold mt-1">Version 3.0</p>
        </div>
        
        <nav className="flex-grow p-6 space-y-2">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl transition-all font-bold ${activeTab === 'overview' ? 'bg-emerald-800 text-white shadow-xl' : 'hover:bg-emerald-900/40 text-emerald-400'}`}
          >
            <LayoutDashboard size={20} /> ড্যাশবোর্ড
          </button>
          <button 
            onClick={() => setActiveTab('books')}
            className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl transition-all font-bold ${activeTab === 'books' ? 'bg-emerald-800 text-white shadow-xl' : 'hover:bg-emerald-900/40 text-emerald-400'}`}
          >
            <BookOpen size={20} /> বই ব্যবস্থাপনা
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl transition-all font-bold ${activeTab === 'orders' ? 'bg-emerald-800 text-white shadow-xl' : 'hover:bg-emerald-900/40 text-emerald-400'}`}
          >
            <ShoppingBag size={20} /> অর্ডার লিস্ট
            {pendingOrders > 0 && <span className="bg-amber-500 text-white text-[10px] min-w-[20px] h-5 rounded-full flex items-center justify-center ml-auto font-black px-1.5">{pendingOrders}</span>}
          </button>
          <button 
            onClick={() => setActiveTab('ads')}
            className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl transition-all font-bold ${activeTab === 'ads' ? 'bg-emerald-800 text-white shadow-xl' : 'hover:bg-emerald-900/40 text-emerald-400'}`}
          >
            <MonitorPlay size={20} /> অ্যাড ব্যবস্থাপনা
          </button>
          <button 
            onClick={() => setActiveTab('cms')}
            className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl transition-all font-bold ${activeTab === 'cms' ? 'bg-emerald-800 text-white shadow-xl' : 'hover:bg-emerald-900/40 text-emerald-400'}`}
          >
            <SettingsIcon size={20} /> ওয়েবসাইট এডিটর
          </button>
        </nav>

        <div className="p-6 border-t border-emerald-900/50">
          <button onClick={onLogout} className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-red-900/40 text-red-300 transition-all font-black text-sm">
            <LogOut size={20} /> লগ আউট
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow overflow-y-auto p-12">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight capitalize">
              {activeTab === 'overview' && 'ড্যাশবোর্ড ওভারভিউ'}
              {activeTab === 'books' && 'ইনভেন্টরি ম্যানেজমেন্ট'}
              {activeTab === 'orders' && 'সাম্প্রতিক অর্ডারসমূহ'}
              {activeTab === 'ads' && 'বিজ্ঞাপন নিয়ন্ত্রণ'}
              {activeTab === 'cms' && 'ওয়েবসাইট এডিটর'}
            </h1>
            <p className="text-slate-500 font-medium mt-2">আপনার ই-কমার্স স্টোরটি এখান থেকে নিয়ন্ত্রণ করুন।</p>
          </div>
          {activeTab === 'books' && (
            <button onClick={handleAddClick} className="bg-emerald-800 hover:bg-emerald-950 text-white px-8 py-4 rounded-[2rem] font-black flex items-center gap-3 shadow-2xl transition-all active:scale-95">
              <Plus size={24}/> নতুন বই যোগ করুন
            </button>
          )}
          {activeTab === 'ads' && (
            <button onClick={handleAddAdClick} className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-[2rem] font-black flex items-center gap-3 shadow-2xl transition-all active:scale-95">
              <Plus size={24}/> নতুন অ্যাড যোগ করুন
            </button>
          )}
        </header>

        {/* Inventory Tab */}
        {activeTab === 'books' && (
          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-200 overflow-hidden animate-fadeIn">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                    <tr>
                      <th className="p-8">বইয়ের বিবরণ</th>
                      <th className="p-8">ক্যাটাগরি</th>
                      <th className="p-8">মূল্য</th>
                      <th className="p-8">স্টক</th>
                      <th className="p-8 text-right">ম্যানেজ করুন</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {books.map(book => (
                      <tr key={book.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="p-8">
                          <div className="flex items-center gap-6">
                            <div className="w-16 h-22 bg-slate-100 rounded-xl overflow-hidden shadow-sm border border-slate-200">
                              <img src={book.imageUrl} className="w-full h-full object-cover" alt={book.title} />
                            </div>
                            <div>
                                <div className="font-black text-slate-900 text-lg group-hover:text-emerald-700 transition-colors">{book.title}</div>
                                <div className="text-xs text-slate-400 font-bold">লেখিকা: {book.author}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-8">
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">{book.category}</span>
                        </td>
                        <td className="p-8">
                          <div className="font-black text-emerald-800 text-xl">৳{book.discountPrice || book.price}</div>
                          {book.discountPrice && <div className="text-[10px] line-through text-slate-300 font-bold">৳{book.price}</div>}
                        </td>
                        <td className="p-8">
                          <div className={`text-lg font-black ${book.stock < 10 ? 'text-red-500' : 'text-slate-900'}`}>
                            {book.stock} টি
                          </div>
                        </td>
                        <td className="p-8 text-right">
                          <div className="flex justify-end gap-3">
                              <button 
                                onClick={() => handleEditClick(book)} 
                                className="p-4 bg-blue-50 text-blue-600 rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                                title="তথ্য পরিবর্তন"
                              >
                                <Edit2 size={20}/>
                              </button>
                              <button 
                                onClick={() => deleteBook(book.id)} 
                                className="p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-600 hover:text-white transition-all shadow-sm"
                                title="ডিলিট"
                              >
                                <Trash2 size={20}/>
                              </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            {books.length === 0 && (
              <div className="p-20 text-center text-slate-400 font-bold italic">ইনভেন্টরি এখন খালি। নতুন বই যোগ করুন।</div>
            )}
          </div>
        )}

        {/* Existing Tabs (Overview, Orders, Ads, CMS) - Condensed for focus on Books Update */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-fadeIn">
            {/* Stats blocks (same as before) */}
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 flex items-center gap-6">
                <div className="bg-emerald-100 p-5 rounded-3xl text-emerald-700"><DollarSign size={28} /></div>
                <div><p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">মোট আয়</p><p className="text-3xl font-black text-slate-900">৳{totalRevenue}</p></div>
            </div>
            {/* ... other stats ... */}
          </div>
        )}

        {activeTab === 'orders' && (
           <div className="bg-white rounded-[3rem] shadow-sm border border-slate-200 overflow-hidden animate-fadeIn">
             <table className="w-full text-left">
               <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                  <tr>
                    <th className="p-8">অর্ডার ID</th>
                    <th className="p-8">কাস্টমার</th>
                    <th className="p-8">পেমেন্ট</th>
                    <th className="p-8 text-right">স্ট্যাটাস</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                  {orders.map(order => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-8 font-mono text-xs font-black text-emerald-800">#{order.id}</td>
                      <td className="p-8">
                        <div className="font-black text-slate-900">{order.customerName}</div>
                        <div className="text-xs text-slate-400">{order.phone}</div>
                      </td>
                      <td className="p-8 font-black text-slate-900">৳{order.totalAmount}</td>
                      <td className="p-8 text-right">
                        <select 
                          value={order.status} 
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                          className="bg-white border-2 border-slate-100 text-xs font-black rounded-xl px-4 py-2 outline-none focus:border-emerald-500"
                        >
                          <option value={OrderStatus.PENDING}>পেন্ডিং</option>
                          <option value={OrderStatus.CONFIRMED}>কনফার্মড</option>
                          <option value={OrderStatus.SHIPPED}>শিপড</option>
                          <option value={OrderStatus.DELIVERED}>ডেলিভার্ড</option>
                          <option value={OrderStatus.CANCELLED}>ক্যান্সেল</option>
                        </select>
                      </td>
                    </tr>
                  ))}
               </tbody>
            </table>
          </div>
        )}

        {/* ... other tabs ... */}
      </main>

      {/* BOOK MODAL (ADD / EDIT) - WITH FILE UPLOAD AND PREVIEW */}
      {showBookModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-md" onClick={() => setShowBookModal(false)} />
          <form 
            onSubmit={handleSaveBook} 
            className="relative bg-white w-full max-w-5xl max-h-[95vh] overflow-y-auto rounded-[4rem] shadow-2xl animate-modalUp flex flex-col lg:flex-row overflow-hidden border border-white/50"
          >
            {/* Image Upload Area */}
            <div className="lg:w-1/3 bg-slate-50 p-12 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-200">
              <div 
                className="w-full aspect-[3/4] rounded-[3rem] bg-white border-4 border-dashed border-slate-200 overflow-hidden relative group cursor-pointer shadow-inner hover:border-emerald-500 transition-all flex flex-col items-center justify-center p-4 text-center"
                onClick={() => bookFileInputRef.current?.click()}
              >
                {bookForm.imageUrl ? (
                  <>
                    <img src={bookForm.imageUrl} className="w-full h-full object-cover rounded-2xl" alt="Preview" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white/20 backdrop-blur-md text-white p-4 rounded-full border border-white/30">
                         <Upload size={32} />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-slate-300 flex flex-col items-center gap-4">
                    <div className="p-6 bg-slate-50 rounded-full">
                      <ImageIcon size={64} />
                    </div>
                    <span className="text-xs font-black uppercase tracking-[0.2em]">কভার ফটো আপলোড করুন</span>
                    <p className="text-[10px] text-slate-400 font-bold px-4">JPG, PNG (Max 2MB)</p>
                  </div>
                )}
              </div>
              <input 
                type="file" 
                hidden 
                ref={bookFileInputRef} 
                accept="image/*" 
                onChange={handleImageUpload} 
              />
              <div className="w-full mt-10">
                <label className={labelClass}>অথবা ছবির লিঙ্ক (URL)</label>
                <input 
                  type="url" 
                  className={`${inputClass} !py-3 !text-xs !bg-slate-100 focus:!bg-white`} 
                  placeholder="https://example.com/image.jpg"
                  value={bookForm.imageUrl?.startsWith('data:') ? '' : bookForm.imageUrl}
                  onChange={e => setBookForm({...bookForm, imageUrl: e.target.value})}
                />
              </div>
            </div>

            {/* Form Fields Area */}
            <div className="lg:w-2/3 p-12 lg:p-16 space-y-8">
              <div className="flex justify-between items-center mb-4">
                <div className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {editingBook ? 'বইয়ের তথ্য পরিবর্তন' : 'নতুন বই যোগ'}
                </div>
                <button type="button" onClick={() => setShowBookModal(false)} className="text-slate-400 hover:text-slate-900 transition-colors">
                  <X size={28} />
                </button>
              </div>

              <div className="grid gap-8">
                <div>
                  <label className={labelClass}>বইয়ের নাম (টাইটেল) *</label>
                  <input 
                    required
                    type="text" 
                    className={`${inputClass} text-2xl !py-6`}
                    placeholder="যেমন: বাতিঘর"
                    value={bookForm.title}
                    onChange={e => setBookForm({...bookForm, title: e.target.value})}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className={labelClass}>ক্যাটাগরি</label>
                    <select 
                      className={inputClass} 
                      value={bookForm.category} 
                      onChange={e => setBookForm({...bookForm, category: e.target.value})}
                    >
                      <option value="ইসলামিক জীবন">ইসলামিক জীবন</option>
                      <option value="পরিবার ও সমাজ">পরিবার ও সমাজ</option>
                      <option value="নারী বিষয়ক">নারী বিষয়ক</option>
                      <option value="জীবনী">জীবনী</option>
                      <option value="আধ্যাত্মিকতা">আধ্যাত্মিকতা</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>স্টক পরিমাণ (টি)</label>
                    <input 
                      type="number" 
                      className={inputClass} 
                      value={bookForm.stock} 
                      onChange={e => setBookForm({...bookForm, stock: Number(e.target.value)})} 
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className={labelClass}>আসল মূল্য (৳) *</label>
                    <input 
                      required 
                      type="number" 
                      className={inputClass} 
                      value={bookForm.price} 
                      onChange={e => setBookForm({...bookForm, price: Number(e.target.value)})} 
                    />
                  </div>
                  <div>
                    <label className={labelClass}>ছাড়ের মূল্য (৳)</label>
                    <input 
                      type="number" 
                      className={`${inputClass} text-emerald-700 bg-emerald-50 focus:bg-white`} 
                      placeholder="যেমন: ২৫০"
                      value={bookForm.discountPrice || ''} 
                      onChange={e => setBookForm({...bookForm, discountPrice: Number(e.target.value)})} 
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>সংক্ষিপ্ত বর্ণনা (Description)</label>
                  <textarea 
                    rows={4}
                    className={`${inputClass} resize-none h-32 leading-relaxed`}
                    placeholder="বইটি সম্পর্কে পাঠকদের কিছু বলুন..."
                    value={bookForm.description}
                    onChange={e => setBookForm({...bookForm, description: e.target.value})}
                  />
                </div>

                <div className="flex items-center gap-4 bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl border border-white/10">
                   <input 
                    type="checkbox" 
                    id="feat-book" 
                    className="w-6 h-6 accent-emerald-500 cursor-pointer" 
                    checked={bookForm.isFeatured} 
                    onChange={e => setBookForm({...bookForm, isFeatured: e.target.checked})} 
                  />
                   <label htmlFor="feat-book" className="font-black text-white text-sm select-none cursor-pointer">বইটিকে 'পপুলার কালেকশনে' প্রদর্শন করুন</label>
                </div>
              </div>

              <div className="flex gap-4 pt-10 border-t border-slate-100">
                 <button 
                  type="submit" 
                  className="flex-grow bg-emerald-800 hover:bg-emerald-950 text-white py-6 rounded-[2rem] font-black text-xl shadow-2xl transition-all flex items-center justify-center gap-3"
                >
                   <Save size={24} /> {editingBook ? 'তথ্য আপডেট করুন' : 'বইটি যোগ করুন'}
                 </button>
                 <button 
                  type="button" 
                  onClick={() => setShowBookModal(false)} 
                  className="px-10 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-[2rem] font-black transition-all"
                 >
                   বাতিল
                 </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Styles for animations */}
      <style>{`
        @keyframes modalUp {
          from { opacity: 0; transform: translateY(40px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-modalUp {
          animation: modalUp 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: transparent;
        }
        ::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>
    </div>
  );
};

export default AdminDashboard;
