
import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff, BookOpen, ChevronLeft, AlertCircle } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onCancel }) => {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate a small delay for better UX
    setTimeout(() => {
      if (userId === 'admin' && password === 'admin123') {
        onLoginSuccess();
      } else {
        setError('ভুল ইউজার আইডি অথবা পাসওয়ার্ড! আবার চেষ্টা করুন।');
        setLoading(false);
        setTimeout(() => setError(''), 4000);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-emerald-100 rounded-full blur-[120px] opacity-40 animate-pulse" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-100 rounded-full blur-[100px] opacity-40" />

      <div className="w-full max-w-md relative z-10">
        <div className="bg-white rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border border-emerald-50 overflow-hidden transform transition-all duration-500 hover:shadow-2xl">
          
          {/* Header Section */}
          <div className="bg-emerald-900 p-12 text-center text-white relative">
            <button 
              onClick={onCancel}
              className="absolute top-8 left-8 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all text-emerald-100 group"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6 backdrop-blur-xl border border-white/20 shadow-inner">
              <BookOpen size={40} className="text-amber-400" />
            </div>
            <h1 className="text-3xl font-black tracking-tight">অ্যাডমিন কন্ট্রোল</h1>
            <p className="text-xs text-emerald-300 uppercase tracking-[0.2em] mt-2 font-bold opacity-80">Rumi Book Shop Central</p>
          </div>

          {/* Form Section */}
          <div className="p-10 space-y-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-[10px] font-black uppercase text-slate-400 ml-1 tracking-widest">ইউজার আইডি</label>
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors">
                    <User size={18} />
                  </span>
                  <input 
                    required
                    type="text" 
                    placeholder="admin" 
                    autoFocus
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 outline-none font-bold transition-all placeholder:text-slate-300"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-black uppercase text-slate-400 ml-1 tracking-widest">পাসওয়ার্ড</label>
                <div className="relative group">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors">
                    <Lock size={18} />
                  </span>
                  <input 
                    required
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    className="w-full pl-12 pr-12 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 outline-none font-bold transition-all placeholder:text-slate-300"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600 transition-colors p-1"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 text-red-600 text-xs font-bold p-4 rounded-2xl flex items-center gap-3 border border-red-100 animate-shake shadow-sm">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <button 
                type="submit"
                disabled={loading}
                className={`w-full bg-emerald-800 hover:bg-emerald-950 text-white py-5 rounded-[1.5rem] font-black text-lg shadow-xl shadow-emerald-900/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    যাচাই করা হচ্ছে...
                  </>
                ) : (
                  'লগইন করুন'
                )}
              </button>
            </form>

            <div className="pt-4 text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed">
                অনুমোদিত ব্যক্তিবর্গ ব্যতীত প্রবেশ নিষেধ।<br/>আপনার সকল কার্যকলাপ সার্ভারে রেকর্ড করা হচ্ছে।
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center mt-12 gap-8 grayscale opacity-50">
          <div className="w-8 h-8 bg-emerald-200 rounded-lg" />
          <div className="w-8 h-8 bg-amber-200 rounded-lg" />
          <div className="w-8 h-8 bg-slate-200 rounded-lg" />
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-4px); }
          40% { transform: translateX(4px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;
