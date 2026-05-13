export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  categoryId: string;
  tags: string[];
  available: boolean;
  featured: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface StoreInfo {
  name: string;
  whatsappNumber: string;
  phone: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  workingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  socialMedia: {
    instagram?: string;
    facebook?: string;
  };
  deliveryAreas: string[];
  deliveryFee: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}
