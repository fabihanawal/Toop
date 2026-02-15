
import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  data: {
    title: string;
    subtitle: string;
    imageUrl: string;
    offerText: string;
  };
  onAction: () => void;
}

const Hero: React.FC<HeroProps> = ({ data, onAction }) => {
  return (
    <div className="relative overflow-hidden bg-slate-50 min-h-[600px] flex items-center">
      {/* Abstract Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-900 skew-x-[-15deg] translate-x-1/4 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 py-12 w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fadeIn">
          <div className="inline-block bg-amber-100 text-amber-800 px-4 py-1 rounded-full text-sm font-bold border border-amber-200">
            ✨ {data.offerText}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
            {data.title.split(' ').map((word, i) => (
              <span key={i} className={i === 2 ? 'text-emerald-800' : ''}>{word} </span>
            ))}
          </h1>
          <p className="text-xl text-slate-600 max-w-md leading-relaxed">
            {data.subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onAction}
              className="bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-emerald-900/20 active:scale-95"
            >
              বইগুলো দেখুন
            </button>
            <a 
              href="#order-form"
              className="bg-white hover:bg-slate-100 text-emerald-800 border-2 border-emerald-800 px-8 py-4 rounded-xl font-bold text-lg transition-all"
            >
              দ্রুত অর্ডার
            </a>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-amber-400 rounded-3xl rotate-3 scale-105 opacity-20 blur-2xl group-hover:rotate-6 transition-transform" />
          <img 
            src={data.imageUrl} 
            alt="Hero" 
            className="relative rounded-3xl shadow-2xl border-4 border-white w-full object-cover aspect-[4/3]"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-[200px] hidden md:block">
            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-1">পাঠকের পছন্দ</p>
            <p className="text-emerald-900 font-bold">১০,০০০+ কপি বিক্রিত</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
