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
  selectedCategory: string;
  setProducts: (products: Product[]) => void;
  filterByCategory: (category: string) => void;
  getProductById: (id: string) => Product | undefined;
  filteredProducts: Product[];
}

export const useProductStore = create<ProductStore>((set, get) => ({
  products: [],
  selectedCategory: 'all',
  setProducts: (products) => set({ products }),
  filterByCategory: (category) => set({ selectedCategory: category }),
  getProductById: (id) => get().products.find((p) => p.id === id),
  get filteredProducts() {
    const { products, selectedCategory } = get();
    if (selectedCategory === 'all') return products;
    return products.filter((p) => p.category === selectedCategory);
  },
}));
