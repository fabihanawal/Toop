
import React from 'react';
import { ShoppingCart, User, Search, BookOpen } from 'lucide-react';

interface NavbarProps {
  onCartOpen: () => void;
  onAdminOpen: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onCartOpen, onAdminOpen, cartCount }) => {
  return (
    <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-emerald-100 py-3 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-800 p-2 rounded-lg text-white">
            <BookOpen size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-emerald-900 leading-tight">রুমি বুক শপ</h1>
            <p className="text-[10px] text-emerald-600 tracking-widest uppercase">Islamic Literature</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-slate-600 font-medium">
          <a href="#" className="hover:text-emerald-700 transition-colors">হোম</a>
          <a href="#books" className="hover:text-emerald-700 transition-colors">বইসমূহ</a>
          <a href="#order-form" className="hover:text-emerald-700 transition-colors">অর্ডার ফর্ম</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onAdminOpen}
            className="p-2 text-slate-500 hover:text-emerald-800 transition-colors"
            title="Admin Dashboard"
          >
            <User size={20} />
          </button>
          
          <button 
            onClick={onCartOpen}
            className="flex items-center gap-2 bg-emerald-50 text-emerald-800 px-4 py-2 rounded-full font-bold hover:bg-emerald-100 transition-colors relative"
          >
            <ShoppingCart size={20} />
            <span className="hidden sm:inline">ব্যাগ</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
