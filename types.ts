
export enum OrderStatus {
  PENDING = 'Pending',
  CONFIRMED = 'Confirmed',
  SHIPPED = 'Shipped',
  DELIVERED = 'Delivered',
  CANCELLED = 'Cancelled'
}

export enum PaymentMethod {
  COD = 'Cash on Delivery',
  BKASH = 'bKash (Manual)'
}

export enum AdType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  CODE = 'CODE'
}

export enum AdPosition {
  TOP = 'TOP',
  MIDDLE = 'MIDDLE',
  BOTTOM = 'BOTTOM'
}

export interface Ad {
  id: string;
  title: string;
  type: AdType;
  content: string; // URL for image/video or raw HTML for code
  link?: string;   // Redirect link for image/video
  position: AdPosition;
  isActive: boolean;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  discountPrice?: number;
  stock: number;
  imageUrl: string;
  isFeatured: boolean;
  category: string;
}

export interface CartItem extends Book {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  items: CartItem[];
  totalAmount: number;
  deliveryCharge: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentNumber?: string;
  notes?: string;
  createdAt: string;
}

export interface CMSData {
  hero: {
    title: string;
    subtitle: string;
    imageUrl: string;
    offerText: string;
  };
  authorBio: {
    name: string;
    description: string;
    imageUrl: string;
  };
  settings: {
    siteName: string;
    whatsappNumber: string;
    deliveryChargeInside: number;
    deliveryChargeOutside: number;
    freeDeliveryThreshold: number;
    bkashNumber: string;
    footerText: string;
  };
  faqs: { question: string; answer: string }[];
  testimonials: { name: string; text: string; rating: number; avatar: string }[];
  ads: Ad[];
}
