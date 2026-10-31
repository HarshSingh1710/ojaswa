export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  tag: string;
  size: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  keyIngredients: {
    name: string;
    sanskritName?: string;
    role: string;
  }[];
  howToUse: {
    step: string;
    instruction: string;
  }[];
  labCert: {
    batchNo: string;
    heavyMetals: string;
    microbialPurity: string;
    ayushRef: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: 'cod' | 'upi';
}
