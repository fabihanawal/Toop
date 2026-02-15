
import React, { useState } from 'react';
import { CartItem, PaymentMethod } from '../types';
import { Trash2, Plus, Minus, CheckCircle, User, Phone, MapPin, MessageSquare } from 'lucide-react';

interface OrderFormProps {
  cartItems: CartItem[];
  settings: any;
  onCheckout: (info: any) => void;
  onUpdateQuantity: (id: string, q: number) => void;
  onRemove: (id: string) => void;
}

const OrderForm: React.FC<OrderFormProps> = ({ cartItems, settings, onCheckout, onUpdateQuantity, onRemove }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    method: PaymentMethod.COD,
    notes: ''
  });

  const subtotal = cartItems.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);
  const deliveryCharge = subtotal > settings.freeDeliveryThreshold ? 0 : settings.deliveryChargeInside;
  const total = subtotal + deliveryCharge;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return alert('দয়া করে কার্টে বই যোগ করুন');
    if (!formData.name || !formData.phone || !formData.address) return alert('দয়া করে সব তথ্য পূরণ করুন');
    onCheckout(formData);
  };

  const inputClass = "w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-2 border-slate-200 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 outline-none transition-all font-bold text-slate-900 placeholder:text-slate-400";
  const labelClass = "block text-xs font-black uppercase text-slate-500 mb-2 tracking-widest ml-1";

  return (
    <section className="py-24 px-4 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4">অর্ডার কনফার্ম করুন</h2>
          <p className="text-slate-500 font-medium">মাত্র কয়েক সেকেন্ডে আপনার পছন্দের বইটি অর্ডার করুন।</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Order Summary */}
          <div className="bg-white p-8 lg:p-12 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3 text-emerald-900">
              <CheckCircle size={28} className="text-emerald-600" /> আপনার ব্যাগ
            </h3>
            
            <div className="space-y-4 mb-10">
              {cartItems.length === 0 ? (
                <div className="text-center py-12 text-slate-400 border-2 border-dashed border-slate-100 rounded-3xl">
                  কার্টে কোনো বই নেই।
                </div>
              ) : (
                cartItems.map(item => (
                  <div key={item.id} className="flex items-center gap-5 p-4 bg-slate-50 rounded-2xl border border-slate-100 group">
                    <img src={item.imageUrl} alt={item.title} className="w-16 h-22 object-cover rounded-xl shadow-md" />
                    <div className="flex-grow">
                      <h4 className="font-bold text-slate-900 line-clamp-1">{item.title}</h4>
                      <p className="text-emerald-700 font-black">৳{item.discountPrice || item.price}</p>
                    </div>
                    <div className="flex items-center gap-3 bg-white p-1 rounded-xl shadow-sm border border-slate-100">
                      <button type="button" onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1 hover:text-emerald-600"><Minus size={14}/></button>
                      <span className="font-black w-6 text-center text-sm">{item.quantity}</span>
                      <button type="button" onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1 hover:text-emerald-600"><Plus size={14}/></button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-4 pt-8 border-t-2 border-dashed border-slate-100">
              <div className="flex justify-between text-slate-500 font-bold uppercase text-[10px] tracking-widest">
                <span>সাবটোটাল</span>
                <span className="text-slate-900 text-sm">৳{subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-500 font-bold uppercase text-[10px] tracking-widest">
                <span>ডেলিভারি চার্জ</span>
                <span className="text-slate-900 text-sm">৳{deliveryCharge}</span>
              </div>
              <div className="flex justify-between text-3xl font-black text-emerald-900 pt-6 mt-4 border-t border-slate-100">
                <span>মোট</span>
                <span>৳{total}</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white p-8 lg:p-12 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className={labelClass}>আপনার সম্পূর্ণ নাম *</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    required
                    type="text" 
                    placeholder="যেমন: আব্দুল্লাহ মাহমুদ" 
                    className={inputClass}
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>ফোন নম্বর *</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input 
                    required
                    type="tel" 
                    placeholder="017XXXXXXXX" 
                    className={inputClass}
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>পেমেন্ট মেথড</label>
                <div className="grid grid-cols-2 gap-3 h-full">
                   <button 
                    type="button"
                    onClick={() => setFormData({...formData, method: PaymentMethod.COD})}
                    className={`flex items-center justify-center rounded-2xl border-2 font-black text-xs transition-all ${formData.method === PaymentMethod.COD ? 'border-emerald-600 bg-emerald-50 text-emerald-800 shadow-md' : 'border-slate-100 bg-slate-50 text-slate-500'}`}
                  >
                    ক্যাশ অন ডেলিভারি
                  </button>
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, method: PaymentMethod.BKASH})}
                    className={`flex items-center justify-center rounded-2xl border-2 font-black text-xs transition-all ${formData.method === PaymentMethod.BKASH ? 'border-emerald-600 bg-emerald-50 text-emerald-800 shadow-md' : 'border-slate-100 bg-slate-50 text-slate-500'}`}
                  >
                    বিকাশ
                  </button>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>ডেলিভারি ঠিকানা (বিস্তারিত) *</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-4 text-slate-400" size={20} />
                  <textarea 
                    required
                    rows={3}
                    placeholder="গ্রাম/রাস্তা, পোস্ট অফিস, উপজেলা, জেলা..." 
                    className={`${inputClass} pl-12 h-32 pt-4 resize-none`}
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  ></textarea>
                </div>
              </div>

              {formData.method === PaymentMethod.BKASH && (
                <div className="md:col-span-2 bg-amber-50 p-6 rounded-[2rem] border-2 border-amber-200 animate-fadeIn">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-white font-black">!</div>
                    <p className="text-sm text-amber-900 font-black">বিকাশ পেমেন্ট নির্দেশিকা</p>
                  </div>
                  <p className="text-xs text-amber-800 leading-relaxed font-bold">আমাদের পার্সোনাল বিকাশ নম্বরে <span className="underline">{settings.bkashNumber}</span> পেমেন্ট (Send Money) করে ট্রানজাকশন আইডিটি নিচের বক্সে লিখুন।</p>
                  <input 
                    type="text" 
                    placeholder="বিকাশ ট্রানজাকশন আইডি (যেমন: 8N7S6D5F)" 
                    className="w-full mt-4 px-6 py-3 bg-white border-2 border-amber-100 rounded-xl outline-none focus:border-amber-500 font-black text-amber-900 uppercase"
                  />
                </div>
              )}
            </div>

            <button 
              type="submit"
              className="w-full bg-slate-900 hover:bg-black text-white py-6 rounded-[2rem] font-black text-xl shadow-2xl shadow-slate-900/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 mt-6"
            >
              <CheckCircle size={24} /> অর্ডার কনফার্ম করুন
            </button>
            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-4">নিরাপদ পেমেন্ট এবং দ্রুত ডেলিভারির নিশ্চয়তা।</p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
