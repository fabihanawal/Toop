
import React from 'react';
import { Star, Quote } from 'lucide-react';

interface TestimonialsProps {
  items: { name: string; text: string; rating: number; avatar: string }[];
}

const Testimonials: React.FC<TestimonialsProps> = ({ items }) => {
  return (
    <section className="py-20 px-4 bg-emerald-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-emerald-900 mb-4">পাঠক ও পাঠিকাদের মতামত</h2>
          <div className="flex justify-center gap-1 text-amber-500">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" size={20} />)}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-lg border border-emerald-100 relative group">
              <div className="absolute top-6 right-8 text-emerald-100 group-hover:text-emerald-200 transition-colors">
                <Quote size={60} />
              </div>
              <div className="relative z-10 space-y-4">
                <p className="text-lg text-slate-700 italic leading-relaxed">"{item.text}"</p>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-50">
                  <img src={item.avatar} alt={item.name} className="w-12 h-12 rounded-full border-2 border-emerald-100" />
                  <div>
                    <h4 className="font-bold text-slate-900">{item.name}</h4>
                    <p className="text-xs text-slate-500">ভেরিফাইড পাঠক</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
