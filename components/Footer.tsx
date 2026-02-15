
import React from 'react';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  settings: any;
}

const Footer: React.FC<FooterProps> = ({ settings }) => {
  return (
    <footer className="bg-emerald-950 text-emerald-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white">রুমি বুক শপ</h2>
          <p className="text-sm opacity-80 leading-relaxed">
            মাসুদা সুলতানা রুমি'র চমৎকার সব বইয়ের অফিশিয়াল শপ। আমরা বিশ্বাসের সাথে সারা দেশে বই পৌঁছে দিচ্ছি।
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all"><Facebook size={20} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all"><Instagram size={20} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white mb-6">লিঙ্কসমূহ</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-amber-400 transition-colors">হোম</a></li>
            <li><a href="#books" className="hover:text-amber-400 transition-colors">বইসমূহ</a></li>
            <li><a href="#order-form" className="hover:text-amber-400 transition-colors">অর্ডার করুন</a></li>
            <li><a href="#" className="hover:text-amber-400 transition-colors">প্রাইভেসি পলিসি</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white mb-6">যোগাযোগ</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3"><Phone size={18} className="text-amber-500" /> {settings.whatsappNumber}</li>
            <li className="flex items-center gap-3"><Mail size={18} className="text-amber-500" /> info@rumibooks.com</li>
            <li className="flex items-center gap-3"><MapPin size={18} className="text-amber-500" /> ঢাকা, বাংলাদেশ</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold text-white mb-6">পেমেন্ট মেথড</h3>
          <div className="grid grid-cols-2 gap-2 opacity-80">
            <div className="bg-white/5 p-2 rounded flex items-center justify-center text-[10px] font-bold">BKASH</div>
            <div className="bg-white/5 p-2 rounded flex items-center justify-center text-[10px] font-bold">COD</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 border-t border-emerald-900/50 pt-8 text-center">
        <p className="text-xs opacity-50 tracking-widest">{settings.footerText}</p>
      </div>
    </footer>
  );
};

export default Footer;
