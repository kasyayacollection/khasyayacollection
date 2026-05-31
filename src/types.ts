export interface Product {
  id: string;
  name: string;
  category: 'Gamis' | 'Dress' | 'Tunik' | 'Set Outfit' | 'Hijab' | 'Aksesoris';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  description: string;
  material: string;
  details: string[];
  isNew?: boolean;
  isPopular?: boolean;
  reviews: Review[];
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  date: string;
  comment: string;
}

export interface CartItem {
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  author: string;
  image: string;
  readTime: string;
}

export interface Voucher {
  code: string;
  discountType: 'percentage' | 'fixed';
  value: number;
  minPurchase: number;
  description: string;
}

export interface CheckoutForm {
  name: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  courier: string;
  paymentMethod: string;
}
