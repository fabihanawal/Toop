
import React from 'react';
import { Book } from '../types';
import { ShoppingCart, Star } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onAddToCart: () => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onAddToCart }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all border border-slate-100 group">
      <div className="relative overflow-hidden aspect-[3/4]">
        <img 
          src={book.imageUrl} 
          alt={book.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {book.discountPrice && (
          <div className="absolute top-4 left-4 bg-amber-500 text-white px-3 py-1 rounded-lg text-xs font-bold shadow-lg">
            {Math.round(((book.price - book.discountPrice) / book.price) * 100)}% ছাড়
          </div>
        )}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
           <div className="bg-white/80 backdrop-blur-md text-emerald-800 px-2 py-1 rounded-md text-[10px] font-bold">
            {book.category}
           </div>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-1 line-clamp-1 group-hover:text-emerald-800 transition-colors">{book.title}</h3>
          <p className="text-sm text-slate-500">{book.author}</p>
        </div>

        <div className="flex items-center gap-2">
          {book.discountPrice ? (
            <>
              <span className="text-2xl font-bold text-emerald-800">৳{book.discountPrice}</span>
              <span className="text-sm text-slate-400 line-through">৳{book.price}</span>
            </>
          ) : (
            <span className="text-2xl font-bold text-emerald-800">৳{book.price}</span>
          )}
        </div>

        <button 
          onClick={onAddToCart}
          className="w-full flex items-center justify-center gap-2 bg-emerald-800 text-white py-3 rounded-xl font-bold hover:bg-emerald-900 transition-all shadow-lg active:scale-95"
        >
          <ShoppingCart size={18} />
          কার্টে যোগ করুন
        </button>
      </div>
    </div>
  );
};

export default BookCard;
