'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Product } from '@/stores/productStore';

const products: Product[] = [
  {
    id: 'carousel-1',
    name: 'أفضل عرض اليوم',
    category: 'bots',
    price: 199,
    currency: 'SAR',
    description: 'بوت ديسكورد احترافي بسعر خاص',
    longDescription: '',
    image: 'https://images.unsplash.com/photo-1550439062-1d5142147f65?w=800',
    images: [],
    features: [],
    rating: 5,
    reviews: 100,
    inStock: true,
    discount: 30,
  },
  {
    id: 'carousel-2',
    name: 'اشتراك ذهبي',
    category: 'subscriptions',
    price: 149,
    currency: 'SAR',
    description: 'اشتراك ذهبي بمميزات حصرية',
    longDescription: '',
    image: 'https://images.unsplash.com/photo-1635350736475-c8cef4b21906?w=800',
    images: [],
    features: [],
    rating: 4.9,
    reviews: 150,
    inStock: true,
  },
  {
    id: 'carousel-3',
    name: 'بوت إحصائيات',
    category: 'bots',
    price: 99,
    currency: 'SAR',
    description: 'بوت متخصص في الإحصائيات المتقدمة',
    longDescription: '',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
    images: [],
    features: [],
    rating: 4.7,
    reviews: 80,
    inStock: true,
  },
];

export default function CarouselSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % products.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="container py-16">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">عروض مميزة</h2>
      
      <div className="relative overflow-hidden rounded-2xl border border-indigo-500/20">
        <div className="flex transition-transform duration-500 ease-out">
          {products.map((product, idx) => (
            <motion.div
              key={idx}
              animate={{ x: (idx - current) * 100 + '%' }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="w-full flex-shrink-0"
            >
              <div className="bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-lg p-8 flex flex-col md:flex-row items-center gap-8">
                <div className="w-full md:w-1/2">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                <div className="w-full md:w-1/2">
                  {product.discount && (
                    <div className="bg-red-600 text-white px-3 py-1 rounded-full w-fit mb-3">
                      خصم {product.discount}%
                    </div>
                  )}
                  <h3 className="text-3xl font-bold text-white mb-3">{product.name}</h3>
                  <p className="text-gray-300 mb-4">{product.description}</p>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-4xl font-bold text-indigo-400">
                      {product.price} {product.currency}
                    </div>
                    <div className="text-gray-400">⭐ {product.rating} ({product.reviews} تقييم)</div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-bold rounded-lg hover:opacity-90 transition w-full md:w-auto"
                  >
                    اشتر الآن
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex gap-2 justify-center mt-6">
          {products.map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => setCurrent(idx)}
              whileHover={{ scale: 1.2 }}
              className={`w-3 h-3 rounded-full transition ${
                idx === current ? 'bg-indigo-500' : 'bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
