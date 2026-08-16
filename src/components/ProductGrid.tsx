'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useProductStore } from '@/stores/productStore';
import { useRouter } from 'next/navigation';

export default function ProductGrid() {
  const { filteredProducts, filterByCategory, selectedCategory } = useProductStore();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const category = new URLSearchParams(window.location.search).get('category');
    if (category === 'bots' || category === 'subscriptions') {
      filterByCategory(category);
    }
  }, [filterByCategory]);

  if (!mounted) return null;

  return (
    <section className="container py-16">
      <h2 className="text-3xl font-bold text-white mb-8 text-center">جميع المنتجات</h2>

      <div className="flex gap-4 justify-center mb-12 flex-wrap">
        {[
          { label: 'الكل', value: 'all' },
          { label: 'البوتات', value: 'bots' },
          { label: 'الاشتراكات', value: 'subscriptions' },
        ].map((cat) => (
          <motion.button
            key={cat.value}
            onClick={() => filterByCategory(cat.value as any)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-6 py-2 rounded-lg font-bold transition ${
              selectedCategory === cat.value
                ? 'bg-gradient-to-r from-indigo-600 to-pink-600 text-white'
                : 'bg-slate-800/50 text-gray-300 hover:text-indigo-400'
            }`}
          >
            {cat.label}
          </motion.button>
        ))}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredProducts.map((product, idx) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ translateY: -10 }}
            onClick={() => router.push(`/product/${product.id}`)}
            className="bg-slate-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-indigo-500/20 hover:border-indigo-500/50 transition cursor-pointer"
          >
            <div className="relative overflow-hidden h-48">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-110 transition duration-300"
              />
              {product.discount && (
                <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                  -{product.discount}%
                </div>
              )}
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs bg-indigo-600/30 text-indigo-300 px-2 py-1 rounded">
                  {product.category === 'bots' ? '🤖 بوت' : '💎 اشتراك'}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                {product.name}
              </h3>
              
              <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-2xl font-bold text-indigo-400">
                    {product.price}
                    <span className="text-sm text-gray-400 ml-1">{product.currency}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400">⭐</span>
                    <span className="text-white font-bold">{product.rating}</span>
                  </div>
                  <span className="text-xs text-gray-400">({product.reviews})</span>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-2 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-bold rounded-lg hover:opacity-90 transition"
              >
                عرض التفاصيل
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-xl">لا توجد منتجات في هذه الفئة</p>
        </div>
      )}
    </section>
  );
}
