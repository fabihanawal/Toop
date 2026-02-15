
import React from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, q: number) => void;
  onRemove: (id: string) => void;
  total: number;
  settings: any;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove, total, settings }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slideIn">
        <div className="p-6 border-b flex justify-between items-center bg-emerald-900 text-white">
          <div className="flex items-center gap-2">
            <ShoppingBag size={24} />
            <h2 className="text-xl font-bold">আপনার ব্যাগ ({items.length})</h2>
          </div>
          <button onClick={onClose} className="hover:rotate-90 transition-transform"><X /></button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4">
              <ShoppingBag size={64} className="opacity-20" />
              <p className="text-lg">আপনার ব্যাগ খালি</p>
              <button onClick={onClose} className="text-emerald-700 font-bold underline">কেনাকাটা শুরু করুন</button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                <img src={item.imageUrl} alt={item.title} className="w-16 h-20 object-cover rounded-lg shadow-sm" />
                <div className="flex-grow">
                  <h4 className="font-bold text-slate-900 line-clamp-1">{item.title}</h4>
                  <p className="text-emerald-700 font-bold mb-2">৳{item.discountPrice || item.price}</p>
                  <div className="flex items-center gap-3 bg-white w-fit px-2 py-1 rounded-lg border border-slate-200">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1 hover:text-emerald-600"><Minus size={14}/></button>
                    <span className="font-bold text-sm">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1 hover:text-emerald-600"><Plus size={14}/></button>
                  </div>
                </div>
                <button onClick={() => onRemove(item.id)} className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t bg-slate-50 space-y-4">
            <div className="flex justify-between text-lg font-bold text-slate-900">
              <span>মোট (৳)</span>
              <span>৳{total}</span>
            </div>
            {total < settings.freeDeliveryThreshold ? (
              <p className="text-xs text-amber-700 bg-amber-50 p-2 rounded text-center">
                আর <strong>৳{settings.freeDeliveryThreshold - total}</strong> টাকার অর্ডার করলে ডেলিভারি ফ্রি!
              </p>
            ) : (
              <p className="text-xs text-emerald-700 bg-emerald-50 p-2 rounded text-center">
                অভিনন্দন! আপনি <strong>ফ্রি ডেলিভারি</strong> পাচ্ছেন।
              </p>
            )}
            <button 
              onClick={() => {
                onClose();
                document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full bg-emerald-800 text-white py-4 rounded-xl font-bold text-lg hover:bg-emerald-900 shadow-xl"
            >
              চেকআউট করুন
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;
