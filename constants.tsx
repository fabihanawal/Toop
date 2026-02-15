
import React from 'react';
import { Book, CMSData, OrderStatus, AdType, AdPosition } from './types';

export const INITIAL_BOOKS: Book[] = [
  {
    id: '1',
    title: 'বাতিঘর',
    author: 'মাসুদা সুলতানা রুমি',
    description: 'জীবনের অন্ধকার দূর করে আলোর পথ দেখানোর এক অনন্য সংকলন।',
    price: 350,
    discountPrice: 280,
    stock: 45,
    imageUrl: 'https://picsum.photos/seed/batighar/400/600',
    isFeatured: true,
    category: 'ইসলামিক জীবন'
  },
  {
    id: '2',
    title: 'আলোর সন্ধানে',
    author: 'মাসুদা সুলতানা রুমি',
    description: 'আত্মিক প্রশান্তি ও সত্যের সন্ধানে পথচলার গল্প।',
    price: 300,
    discountPrice: 240,
    stock: 30,
    imageUrl: 'https://picsum.photos/seed/alo/400/600',
    isFeatured: true,
    category: 'আধ্যাত্মিকতা'
  },
  {
    id: '3',
    title: 'স্বপ্নের বাড়ি',
    author: 'মাসুদা সুলতানা রুমি',
    description: 'একটি আদর্শ মুসলিম পরিবার ও শান্তির নীড় গঠনের গাইডলাইন।',
    price: 420,
    discountPrice: 350,
    stock: 20,
    imageUrl: 'https://picsum.photos/seed/bari/400/600',
    isFeatured: true,
    category: 'পরিবার'
  }
];

export const INITIAL_CMS: CMSData = {
  hero: {
    title: 'মাসুদা সুলতানা রুমি-র বইঘর',
    subtitle: 'জ্ঞানের আলো ছড়িয়ে দিন আপনার অন্তরে। সংগ্রহ করুন সেরা ইসলামিক বইসমূহ।',
    imageUrl: 'https://picsum.photos/seed/hero/1200/600',
    offerText: 'নতুন বইয়ের কালেকশনে বিশেষ ছাড়!'
  },
  authorBio: {
    name: 'মাসুদা সুলতানা রুমি',
    description: 'মাসুদা সুলতানা রুমী একজন বাংলাদেশি ইসলামী সাহিত্যিক, যিনি বাংলা ভাষাভাষী পাঠকদের জন্য নৈতিকতা, পারিবারিক জীবন, নারী-পুরুষ সম্পর্ক এবং ইসলামি জীবনদর্শনভিত্তিক প্রায় ৬৫টি বই লিখে পরিচিতি অর্জন করেছেন।',
    imageUrl: 'https://picsum.photos/seed/author/400/400'
  },
  settings: {
    siteName: 'রুমি বুক শপ',
    whatsappNumber: '01712345678',
    deliveryChargeInside: 60,
    deliveryChargeOutside: 120,
    freeDeliveryThreshold: 1000,
    bkashNumber: '01887654321',
    footerText: '© ২০২৪ মাসুদা সুলতানা রুমি বুক শপ। সর্বস্বত্ব সংরক্ষিত।'
  },
  faqs: [
    { question: 'বইগুলো কি সারা বাংলাদেশে ডেলিভারি দেয়া হয়?', answer: 'হ্যাঁ, আমরা সারা বাংলাদেশে সুন্দরবন বা এসএ পরিবহনের মাধ্যমে ডেলিভারি দেই।' },
    { question: 'পেমেন্ট কিভাবে করতে পারি?', answer: 'আপনি ক্যাশ অন ডেলিভারি অথবা বিকাশের মাধ্যমে পেমেন্ট করতে পারেন।' }
  ],
  testimonials: [
    { name: 'আব্দুল্লাহ মামুন', text: 'লেখিকার শব্দ চয়ন অসাধারণ। প্রতিটি মুসলিম পরিবারের জন্য এই বইগুলো জরুরি।', rating: 5, avatar: 'https://i.pravatar.cc/150?u=1' }
  ],
  ads: [
    {
      id: 'ad-1',
      title: 'AdSense Sample',
      type: AdType.CODE,
      content: '<div style="background:#f1f5f9; padding:20px; text-align:center; border:2px dashed #cbd5e1; border-radius:12px; font-weight:bold; color:#64748b;">Google AdSense Placement Holder</div>',
      position: AdPosition.TOP,
      isActive: true
    }
  ]
};

export const COLORS = {
  primary: '#065f46', // Emerald 800
  secondary: '#d97706', // Amber 600
  accent: '#fef3c7', // Amber 100
  white: '#ffffff',
  slate: '#f8fafc'
};
