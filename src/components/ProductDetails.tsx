'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Product } from '@/stores/productStore';
import Link from 'next/link';

interface ProductDetailsProps {
  product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const images = product.images.length > 0 ? product.images : [product.image];

  return (
    <section className="container py-12">
      <Link href="/" className="text-indigo-400 hover:text-indigo-300 mb-6 inline-block">
        ← العودة للرئيسية
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="bg-slate-800/50 rounded-2xl overflow-hidden mb-6 border border-indigo-500/20">
            <img
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {images.map((img, idx) => (
              <motion.button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                whileHover={{ scale: 1.05 }}
                className={`rounded-lg overflow-hidden border-2 transition ${
                  selectedImage === idx
                    ? 'border-indigo-500'
                    : 'border-slate-700 hover:border-indigo-500/50'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} ${idx + 1}`}
                  className="w-full h-20 object-cover"
                />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Details Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="mb-4">
            <span className="text-sm bg-indigo-600/30 text-indigo-300 px-3 py-1 rounded-full">
              {product.category === 'bots' ? '🤖 بوت' : '💎 اشتراك'}
            </span>
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              <span className="text-yellow-400 text-2xl">⭐</span>
              <span className="text-2xl font-bold text-white">{product.rating}</span>
              <span className="text-gray-400 ml-2">({product.reviews} تقييم)</span>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-2xl p-6 border border-indigo-500/20 mb-6">
            <div className="flex items-end gap-3 mb-4">
              <div className="text-5xl font-bold text-indigo-400">{product.price}</div>
              <div className="text-gray-400 text-2xl mb-1">{product.currency}</div>
              {product.discount && (
                <div className="bg-red-600 text-white px-3 py-1 rounded-lg text-sm font-bold">
                  خصم {product.discount}%
                </div>
              )}
            </div>
            <div className={`text-sm ${
              product.inStock ? 'text-green-400' : 'text-red-400'
            }`}>
              {product.inStock ? '✓ متوفر' : '✗ غير متوفر'}
            </div>
          </div>

          <p className="text-gray-300 text-lg mb-6">{product.longDescription}</p>

          {product.features.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white mb-4">المميزات:</h3>
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="text-gray-300 flex items-center gap-3">
                    <span className="text-indigo-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!product.inStock}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-pink-600 text-white text-lg font-bold rounded-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {product.inStock ? 'اشتر الآن' : 'غير متوفر'}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
