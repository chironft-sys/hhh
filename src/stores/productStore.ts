import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  category: 'bots' | 'subscriptions';
  price: number;
  currency: string;
  description: string;
  longDescription: string;
  image: string;
  images: string[];
  features: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  discount?: number;
}

interface ProductStore {
  products: Product[];
  filteredProducts: Product[];
  selectedCategory: 'all' | 'bots' | 'subscriptions';
  setProducts: (products: Product[]) => void;
  filterByCategory: (category: 'all' | 'bots' | 'subscriptions') => void;
  getProductById: (id: string) => Product | undefined;
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  filteredProducts: [],
  selectedCategory: 'all',
  
  setProducts: (products) => {
    set({ products });
    const { selectedCategory } = get();
    if (selectedCategory === 'all') {
      set({ filteredProducts: products });
    } else {
      set({ filteredProducts: products.filter(p => p.category === selectedCategory) });
    }
  },
  
  filterByCategory: (category) => {
    const { products } = get();
    set({ selectedCategory: category });
    if (category === 'all') {
      set({ filteredProducts: products });
    } else {
      set({ filteredProducts: products.filter(p => p.category === category) });
    }
  },
  
  getProductById: (id) => {
    const { products } = get();
    return products.find(p => p.id === id);
  },
}));
