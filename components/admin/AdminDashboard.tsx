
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

  const fileInputRef = useRef<HTMLInputElement>(null);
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

  const handleEditClick = (book: Book) => {
    setEditingBook(book);
    setBookForm(book);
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

  const handleAdMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAdForm(prev => ({ ...prev, content: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'book' | 'cms-author') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (target === 'book') {
          setBookForm(prev => ({ ...prev, imageUrl: reader.result as string }));
        } else {
          onUpdateCMS({ ...cms, authorBio: { ...cms.authorBio, imageUrl: reader.result as string } });
        }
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
      onUpdateBooks(books.map(b => b.id === editingBook.id ? { ...b, ...bookForm } as Book : b));
    } else {
      const newBook: Book = {
        ...bookForm,
        id: Math.random().toString(36).substr(2, 9),
      } as Book;
      onUpdateBooks([...books, newBook]);
    }
    setShowBookModal(false);
  };

  const labelClass = "block text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest ml-1";
  const inputClass = "w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white transition-all font-bold text-slate-900";

  return (
    <div className="flex h-screen bg-slate-100 font-sans relative overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-emerald-950 text-emerald-100 flex flex-col shadow-2xl z-20">
        <div className="p-10 border-b border-emerald-900/50">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-amber-500 p-2 rounded-xl text-white">
               <BookOpen size={24} />
            </div>
            <h2 className="text-xl font-black text-white tracking-tight">অ্যাডমিন প্যানেল</h2>
          </div>
          <p className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-bold">Rumi Shop v2.5</p>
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
              {activeTab === 'overview' && 'সামারি ওভারভিউ'}
              {activeTab === 'books' && 'বই ইনভেন্টরি'}
              {activeTab === 'orders' && 'অর্ডার লিস্ট'}
              {activeTab === 'ads' && 'বিজ্ঞাপন ব্যবস্থাপনা'}
              {activeTab === 'cms' && 'ওয়েবসাইট এডিটর'}
            </h1>
            <p className="text-slate-500 font-medium mt-2">আপনার ব্যবসার সকল কার্যক্রম এখান থেকে নিয়ন্ত্রণ করুন।</p>
          </div>
          {activeTab === 'books' && (
            <button onClick={handleAddClick} className="bg-emerald-800 hover:bg-emerald-950 text-white px-8 py-4 rounded-[2rem] font-black flex items-center gap-3 shadow-2xl transition-all active:scale-95">
              <Plus size={24}/> নতুন বই
            </button>
          )}
          {activeTab === 'ads' && (
            <button onClick={handleAddAdClick} className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-[2rem] font-black flex items-center gap-3 shadow-2xl transition-all active:scale-95">
              <Plus size={24}/> নতুন অ্যাড
            </button>
          )}
        </header>

        {/* Overview content... (keep existing stats and chart) */}
        {activeTab === 'overview' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 flex items-center gap-6">
                <div className="bg-emerald-100 p-5 rounded-3xl text-emerald-700"><DollarSign size={28} /></div>
                <div><p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">মোট আয়</p><p className="text-3xl font-black text-slate-900">৳{totalRevenue}</p></div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 flex items-center gap-6">
                <div className="bg-amber-100 p-5 rounded-3xl text-amber-700"><Clock size={28} /></div>
                <div><p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">পেন্ডিং</p><p className="text-3xl font-black text-slate-900">{pendingOrders}</p></div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 flex items-center gap-6">
                <div className="bg-blue-100 p-5 rounded-3xl text-blue-700"><ShoppingBag size={28} /></div>
                <div><p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">অর্ডার</p><p className="text-3xl font-black text-slate-900">{orders.length}</p></div>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-200 flex items-center gap-6">
                <div className="bg-purple-100 p-5 rounded-3xl text-purple-700"><BookOpen size={28} /></div>
                <div><p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">বই</p><p className="text-3xl font-black text-slate-900">{books.length}</p></div>
              </div>
            </div>
            
            <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-200 h-[400px]">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'}} />
                    <Bar dataKey="amount" fill="#059669" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Ads Management Tab */}
        {activeTab === 'ads' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cms.ads.map(ad => (
                <div key={ad.id} className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200 overflow-hidden group hover:shadow-2xl transition-all">
                  <div className="h-40 bg-slate-900 relative">
                     {ad.type === AdType.IMAGE && <img src={ad.content} className="w-full h-full object-cover opacity-60" />}
                     {ad.type === AdType.VIDEO && <div className="w-full h-full flex items-center justify-center"><PlayCircle className="text-white/50" size={48} /></div>}
                     {ad.type === AdType.CODE && <div className="w-full h-full flex items-center justify-center"><Code className="text-white/50" size={48} /></div>}
                     
                     <div className="absolute top-4 left-4">
                        <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${ad.isActive ? 'bg-emerald-500 text-white' : 'bg-slate-500 text-white'}`}>
                          {ad.isActive ? 'Active' : 'Disabled'}
                        </span>
                     </div>
                     <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-[9px] font-black text-white uppercase tracking-widest">
                        {ad.position}
                     </div>
                  </div>
                  <div className="p-8">
                    <h4 className="text-xl font-black text-slate-900 mb-2">{ad.title}</h4>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-6">Type: {ad.type}</p>
                    <div className="flex gap-3">
                       <button onClick={() => handleEditAdClick(ad)} className="flex-grow bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-600 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
                          <Edit2 size={16} /> এডিট
                       </button>
                       <button onClick={() => deleteAd(ad.id)} className="bg-red-50 hover:bg-red-600 text-red-500 hover:text-white p-3 rounded-xl transition-all">
                          <Trash2 size={18} />
                       </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Existing Tabs Content... */}
        {activeTab === 'books' && (
          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-200 overflow-hidden">
            {/* Table Rendering */}
            <table className="w-full text-left">
               <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <tr>
                    <th className="p-8">বইয়ের বিবরণ</th>
                    <th className="p-8">মূল্য</th>
                    <th className="p-8 text-right">ম্যানেজ</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                  {books.map(book => (
                    <tr key={book.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="p-8">
                        <div className="flex items-center gap-6">
                           <img src={book.imageUrl} className="w-12 h-18 object-cover rounded-lg shadow-md" />
                           <div>
                              <div className="font-black text-slate-900 text-lg">{book.title}</div>
                              <div className="text-xs text-slate-400 font-bold">লেখিকা: {book.author}</div>
                           </div>
                        </div>
                      </td>
                      <td className="p-8 font-black text-emerald-800 text-xl">৳{book.discountPrice || book.price}</td>
                      <td className="p-8 text-right">
                         <div className="flex justify-end gap-2">
                            <button onClick={() => handleEditClick(book)} className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><Edit2 size={16}/></button>
                            <button onClick={() => deleteBook(book.id)} className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"><Trash2 size={16}/></button>
                         </div>
                      </td>
                    </tr>
                  ))}
               </tbody>
            </table>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-200 overflow-hidden">
             <table className="w-full text-left">
               <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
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
      </main>

      {/* Book Add/Edit Modal */}
      {showBookModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setShowBookModal(false)} />
          <form onSubmit={handleSaveBook} className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[3.5rem] shadow-2xl animate-modalUp p-12">
            <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-100">
               <h3 className="text-3xl font-black text-slate-900">{editingBook ? 'বই আপডেট করুন' : 'নতুন বই যোগ করুন'}</h3>
               <button type="button" onClick={() => setShowBookModal(false)} className="p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"><X size={24}/></button>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="md:col-span-2">
                <label className={labelClass}>বইয়ের নাম *</label>
                <input 
                  required
                  type="text" 
                  className={inputClass}
                  placeholder="বইয়ের টাইটেল লিখুন"
                  value={bookForm.title}
                  onChange={e => setBookForm({...bookForm, title: e.target.value})}
                />
              </div>
              <div>
                <label className={labelClass}>ক্যাটাগরি</label>
                <select className={inputClass} value={bookForm.category} onChange={e => setBookForm({...bookForm, category: e.target.value})}>
                  <option>ইসলামিক জীবন</option>
                  <option>পরিবার ও সমাজ</option>
                  <option>নারী বিষয়ক</option>
                  <option>জীবনী</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>স্টক</label>
                <input type="number" className={inputClass} value={bookForm.stock} onChange={e => setBookForm({...bookForm, stock: Number(e.target.value)})} />
              </div>
              <div>
                <label className={labelClass}>আসল মূল্য (৳) *</label>
                <input required type="number" className={inputClass} value={bookForm.price} onChange={e => setBookForm({...bookForm, price: Number(e.target.value)})} />
              </div>
              <div>
                <label className={labelClass}>ছাড়ের মূল্য (৳)</label>
                <input type="number" className={inputClass} value={bookForm.discountPrice || ''} onChange={e => setBookForm({...bookForm, discountPrice: Number(e.target.value)})} />
              </div>
              <div className="md:col-span-2">
                <label className={labelClass}>ছবি URL *</label>
                <div className="relative">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input required type="url" className={`${inputClass} pl-12`} value={bookForm.imageUrl} onChange={e => setBookForm({...bookForm, imageUrl: e.target.value})} />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full mt-10 bg-emerald-800 hover:bg-emerald-950 text-white py-6 rounded-[2rem] font-black text-xl shadow-2xl transition-all">
               সেভ করুন
            </button>
          </form>
        </div>
      )}

      {/* Ad Management Modal */}
      {showAdModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-amber-950/40 backdrop-blur-md" onClick={() => setShowAdModal(false)} />
          <form onSubmit={handleSaveAd} className="relative bg-white w-full max-w-2xl max-h-[95vh] overflow-y-auto rounded-[3.5rem] shadow-2xl animate-modalUp p-10 space-y-8">
            <div className="flex justify-between items-center border-b border-slate-100 pb-6">
               <h3 className="text-2xl font-black text-slate-900">{editingAd ? 'বিজ্ঞাপন পরিবর্তন' : 'নতুন বিজ্ঞাপন যোগ'}</h3>
               <button type="button" onClick={() => setShowAdModal(false)} className="p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"><X /></button>
            </div>

            <div className="grid gap-6">
              <div>
                <label className={labelClass}>বিজ্ঞাপনের নাম / টাইটেল *</label>
                <input required type="text" className={inputClass} value={adForm.title} onChange={e => setAdForm({...adForm, title: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>বিজ্ঞাপনের ধরণ</label>
                  <select className={inputClass} value={adForm.type} onChange={e => setAdForm({...adForm, type: e.target.value as AdType})}>
                    <option value={AdType.IMAGE}>ছবি (Image)</option>
                    <option value={AdType.VIDEO}>শর্ট ভিডিও (Video)</option>
                    <option value={AdType.CODE}>কোড (HTML/AdSense)</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>অবস্থান (Position)</label>
                  <select className={inputClass} value={adForm.position} onChange={e => setAdForm({...adForm, position: e.target.value as AdPosition})}>
                    <option value={AdPosition.TOP}>উপরে (Top)</option>
                    <option value={AdPosition.MIDDLE}>মাঝখানে (Middle)</option>
                    <option value={AdPosition.BOTTOM}>নিচে (Bottom)</option>
                  </select>
                </div>
              </div>

              {adForm.type === AdType.CODE ? (
                <div>
                  <label className={labelClass}>এডসেন্স কোড বা HTML স্ক্রিপ্ট *</label>
                  <textarea rows={6} className={`${inputClass} h-40 font-mono text-xs bg-slate-900 text-emerald-400 focus:bg-slate-900 p-6`} placeholder="Paste your AdSense code here..." value={adForm.content} onChange={e => setAdForm({...adForm, content: e.target.value})} />
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className={labelClass}>মিডিয়া ফাইল URL *</label>
                    <div className="relative">
                      <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <input required type="url" className={`${inputClass} pl-12`} placeholder="https://..." value={adForm.content} onChange={e => setAdForm({...adForm, content: e.target.value})} />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>টার্গেট লিঙ্ক (ডিপ লিঙ্ক) - অপশনাল</label>
                    <div className="relative">
                      <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <input type="url" className={`${inputClass} pl-12 text-emerald-700`} placeholder="https://..." value={adForm.link} onChange={e => setAdForm({...adForm, link: e.target.value})} />
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-3xl border-2 border-slate-100">
                 <input type="checkbox" id="ad-active" className="w-6 h-6 accent-emerald-600" checked={adForm.isActive} onChange={e => setAdForm({...adForm, isActive: e.target.checked})} />
                 <label htmlFor="ad-active" className="font-black text-slate-700 select-none">বিজ্ঞাপনটি লাইভ থাকবে (Active)</label>
              </div>
            </div>

            <button type="submit" className="w-full bg-slate-900 hover:bg-black text-white py-6 rounded-[2rem] font-black text-xl shadow-2xl transition-all">
               বিজ্ঞাপনটি সেভ করুন
            </button>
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
      `}</style>
    </div>
  );
};

export default AdminDashboard;
