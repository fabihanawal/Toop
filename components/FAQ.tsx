
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQProps {
  items: { question: string; answer: string }[];
}

const FAQ: React.FC<FAQProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-emerald-900 mb-12">সাধারণ জিজ্ঞাসাসমূহ (FAQ)</h2>
      <div className="space-y-4">
        {items.map((item, i) => (
          <div key={i} className="bg-white rounded-2xl shadow-sm border border-emerald-100 overflow-hidden">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-emerald-50 transition-colors"
            >
              <span className="font-bold text-emerald-900">{item.question}</span>
              {openIndex === i ? <ChevronUp className="text-emerald-600" /> : <ChevronDown className="text-slate-400" />}
            </button>
            {openIndex === i && (
              <div className="px-6 py-5 text-slate-600 border-t border-emerald-50 bg-emerald-50/20">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
