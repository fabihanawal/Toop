
import React, { useState } from 'react';
import { 
  User, 
  BookOpen, 
  Heart, 
  Award, 
  ChevronRight, 
  Facebook, 
  Twitter, 
  Instagram, 
  MapPin, 
  Home, 
  Target, 
  ShieldCheck,
  Star
} from 'lucide-react';

interface AuthorBioProps {
  data: {
    name: string;
    description: string;
    imageUrl: string;
  };
}

const AuthorBio: React.FC<AuthorBioProps> = ({ data }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const stats = [
    { icon: <BookOpen size={20} />, label: 'প্রকাশিত গ্রন্থ', value: '৬৫+' },
    { icon: <Award size={20} />, label: 'গবেষণা বছর', value: '১৫+' },
    { icon: <Heart size={20} />, label: 'পাঠক সংখ্যা', value: '১লাখ+' },
  ];

  const quickFacts = [
    { icon: <MapPin size={18} className="text-amber-600" />, label: 'জন্মস্থান', value: 'যশোর জেলা, বাংলাদেশ' },
    { icon: <Home size={18} className="text-amber-600" />, label: 'বর্তমান বসবাস', value: 'বদলগাছী, নওগাঁ (বিয়ের পর থেকে)' },
    { icon: <Star size={18} className="text-amber-600" />, label: 'সাহিত্যধারা', value: 'ইসলামি জীবনবোধ, সমাজ ও আত্মউন্নয়ন' },
  ];

  const goals = [
    'ইসলামি আদর্শভিত্তিক জীবন গঠন',
    'পরিবারে শান্তি ও নৈতিকতা প্রতিষ্ঠা',
    'নারীকে সচেতন ও নেতৃত্বগুণসম্পন্ন হিসেবে গড়ে তোলা',
    'সমাজে জাহেলিয়াত ও বিভ্রান্তির মোকাবিলা'
  ];

  const highlights = [
    'বাতিঘর', 'স্বপ্নের বাড়ি', 'কুরআনের পাতায় নিজেকে খুঁজি', 'আমার সিয়াম কবুল হবে কি?', 
    'নারী ও পুরুষ পরস্পরের বন্ধু ও অভিভাবক', 'ভালোবাসা কি দিবস নির্ভর?', 
    'কিশোরী আয়িশা (রা.)', 'মহিমান্বিত তিনটি রাত'
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-white rounded-[3rem] lg:rounded-[5rem] shadow-2xl border border-emerald-50 overflow-hidden flex flex-col lg:flex-row">
          
          {/* Decorative Pattern Layer */}
          <div className="absolute top-0 right-0 w-full h-40 bg-emerald-900/5 -skew-y-3 origin-top-right pointer-events-none" />
          
          {/* Image Section */}
          <div className="lg:w-2/5 relative group min-h-[450px] lg:h-auto overflow-hidden">
            <img 
              src={data.imageUrl} 
              alt={data.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-900/20 to-transparent opacity-80" />
            
            {/* Quick Facts Overlay (Floating) */}
            <div className="absolute bottom-8 left-6 right-6 p-6 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 text-white space-y-3">
              {quickFacts.map((fact, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="p-2 bg-amber-500 rounded-lg text-white">
                    {fact.icon}
                  </div>
                  <div>
                    <p className="text-[10px] uppercase opacity-70 font-bold tracking-tighter">{fact.label}</p>
                    <p className="text-xs font-medium">{fact.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Content Section */}
          <div className="lg:w-3/5 p-8 lg:p-16 relative z-10 flex flex-col">
            <div className="flex items-center gap-3 text-emerald-700 font-bold mb-6">
              <div className="w-12 h-[2px] bg-emerald-700" />
              <span className="uppercase tracking-widest text-xs">লেখিকা পরিচিতি</span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-black text-slate-900 mb-4 leading-tight">
              {data.name}
            </h2>
            
            <p className="text-xl text-emerald-800 font-medium italic mb-8">
              "একটি নৈতিক ও আলোকিত সমাজ গঠনের স্বপ্ন নিয়ে পথচলা।"
            </p>

            <div className="prose prose-slate max-w-none mb-8">
              <p className="text-lg text-slate-600 leading-relaxed">
                মাসুদা সুলতানা রুমী একজন বাংলাদেশি ইসলামী সাহিত্যিক, যিনি বাংলা ভাষাভাষী পাঠকদের জন্য নৈতিকতা, পারিবারিক জীবন, নারী-পুরুষ সম্পর্ক এবং ইসলামি জীবনদর্শনভিত্তিক বই লিখে বিশেষ পরিচিতি অর্জন করেছেন।
              </p>
            </div>

            <div className={`transition-all duration-700 overflow-hidden ${!isExpanded ? 'max-h-0 opacity-0' : 'max-h-[2000px] opacity-100 mb-8'}`}>
              <div className="space-y-8">
                {/* Vision Block */}
                <div className="bg-emerald-50/50 p-6 rounded-3xl border border-emerald-100">
                  <h4 className="font-bold text-emerald-900 mb-3 flex items-center gap-2">
                    <Target className="text-amber-500" size={20} /> চিন্তা ও দর্শন
                  </h4>
                  <p className="text-slate-700 leading-relaxed">
                    তিনি ইসলামী সাহিত্যকে সমাজের অপসংস্কৃতি ও কুসংস্কার দূর করার একটি মাধ্যম হিসেবে দেখেন এবং একটি নৈতিক ও আলোকিত সমাজ গঠনের স্বপ্ন নিয়ে লিখে যাচ্ছেন। তিনি বিশ্বাস করেন জ্ঞান, নৈতিকতা ও ইনসাফের সমন্বয়েই একটি আদর্শ সমাজ গড়ে উঠতে পারে।
                  </p>
                </div>

                {/* Goals Grid */}
                <div>
                  <h4 className="font-bold text-emerald-900 mb-4 flex items-center gap-2">
                    <ShieldCheck className="text-amber-500" size={20} /> লেখালেখির লক্ষ্য
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {goals.map((goal, i) => (
                      <div key={i} className="flex gap-3 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-emerald-200 transition-colors">
                        <div className="text-emerald-600 mt-1">✓</div>
                        <p className="text-sm text-slate-700 font-medium">{goal}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div>
                  <h4 className="font-bold text-emerald-900 mb-4 flex items-center gap-2">
                    <BookOpen className="text-amber-500" size={20} /> উল্লেখযোগ্য সাহিত্যকর্ম
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {highlights.map((book, idx) => (
                      <span key={idx} className="px-4 py-2 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-bold border border-emerald-100 hover:bg-amber-500 hover:text-white transition-all cursor-default">
                        {book}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-full font-bold w-fit hover:bg-emerald-800 transition-all shadow-xl active:scale-95 mb-12"
            >
              {isExpanded ? 'সংক্ষিপ্ত করুন' : 'বিস্তারিত প্রোফাইল দেখুন'}
              <ChevronRight size={18} className={`transform transition-transform ${isExpanded ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
            </button>

            {/* Stats Footer */}
            <div className="mt-auto grid grid-cols-3 gap-4 border-t border-slate-100 pt-10">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl lg:text-3xl font-black text-emerald-900 mb-1">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold whitespace-nowrap">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthorBio;
