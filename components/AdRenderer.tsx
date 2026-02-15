
import React from 'react';
import { Ad, AdType } from '../types';

interface AdRendererProps {
  ad: Ad | undefined;
}

const AdRenderer: React.FC<AdRendererProps> = ({ ad }) => {
  if (!ad || !ad.isActive) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 animate-fadeIn">
      <div className="relative group overflow-hidden rounded-[2rem] bg-white shadow-sm border border-slate-200">
        <span className="absolute top-2 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-[0.2em] z-10">
          ADVERTISEMENT
        </span>
        
        <div className="flex items-center justify-center min-h-[100px] w-full">
          {ad.type === AdType.CODE && (
            <div 
              className="w-full h-full overflow-hidden p-4"
              dangerouslySetInnerHTML={{ __html: ad.content }}
            />
          )}

          {ad.type === AdType.IMAGE && (
            <a href={ad.link} target="_blank" rel="noopener noreferrer" className="block w-full h-full transition-transform duration-500 hover:scale-[1.01]">
              <img src={ad.content} alt={ad.title} className="w-full h-auto object-cover max-h-[300px]" />
            </a>
          )}

          {ad.type === AdType.VIDEO && (
            <div className="w-full h-full bg-black relative aspect-video md:aspect-[21/9] max-h-[400px]">
              <video 
                src={ad.content} 
                autoPlay 
                muted 
                loop 
                playsInline 
                className="w-full h-full object-cover"
              />
              {ad.link && (
                <a 
                  href={ad.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md text-slate-900 px-6 py-2 rounded-full font-black text-sm hover:bg-emerald-600 hover:text-white transition-all shadow-xl"
                >
                  বিস্তারিত দেখুন
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdRenderer;
