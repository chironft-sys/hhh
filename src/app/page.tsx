'use client';

import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CarouselSection from '@/components/CarouselSection';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';
import { useProductStore } from '@/stores/productStore';

const mockProducts = [
  {
    id: '1',
    name: 'ديسكورد بوت برو',
    category: 'bots' as const,
    price: 99,
    currency: 'SAR',
    description: 'بوت ديسكورد متقدم للإدارة',
    longDescription: 'بوت ديسكورد احترافي مع ميزات إدارة متقدمة وتحكم شامل',
    image: 'https://images.unsplash.com/photo-1550439062-1d5142147f65?w=500',
    images: [
      'https://images.unsplash.com/photo-1550439062-1d5142147f65?w=500',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500',
    ],
    features: ['إدارة الأعضاء', 'تصفية الرسائل', 'سجلات مفصلة', 'دعم فني 24/7'],
    rating: 4.8,
    reviews: 234,
    inStock: true,
  },
  {
    id: '2',
    name: 'تيليجرام بوت ذكي',
    category: 'bots' as const,
    price: 149,
    currency: 'SAR',
    description: 'بوت تيليجرام ذكي متعدد الوظائف',
    longDescription: 'بوت تيليجرام قوي مع تقنيات AI متقدمة',
    image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=500',
    images: [
      'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=500',
      'https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=500',
    ],
    features: ['ذكاء اصطناعي', 'أتمتة الرسائل', 'إحصائيات شاملة'],
    rating: 4.9,
    reviews: 456,
    inStock: true,
    discount: 15,
  },
  {
    id: '3',
    name: 'اشتراك ذهبي',
    category: 'subscriptions' as const,
    price: 199,
    currency: 'SAR',
    description: 'اشتراك ذهبي مميز بميزات إضافية',
    longDescription: 'اشتراك سنوي يشمل جميع الخدمات المتقدمة',
    image: 'https://images.unsplash.com/photo-1635350736475-c8cef4b21906?w=500',
    images: [
      'https://images.unsplash.com/photo-1635350736475-c8cef4b21906?w=500',
      'https://images.unsplash.com/photo-1639524343540-b0f3e83ee00e?w=500',
    ],
    features: ['دعم ممتاز', 'تحديثات مجانية', 'مميزات حصرية'],
    rating: 4.7,
    reviews: 189,
    inStock: true,
  },
  {
    id: '4',
    name: 'اشتراك بلاتيني',
    category: 'subscriptions' as const,
    price: 349,
    currency: 'SAR',
    description: 'اشتراك بلاتيني بمميزات فاخرة',
    longDescription: 'أفضل اشتراك مع دعم أولوية عالية',
    image: 'https://images.unsplash.com/photo-1639524343540-b0f3e83ee00e?w=500',
    images: [
      'https://images.unsplash.com/photo-1639524343540-b0f3e83ee00e?w=500',
      'https://images.unsplash.com/photo-1635350736475-c8cef4b21906?w=500',
    ],
    features: ['دعم VIP', 'أولوية عالية', 'ميزات حصرية جداً'],
    rating: 5.0,
    reviews: 87,
    inStock: true,
    discount: 20,
  },
  {
    id: '5',
    name: 'بوت إحصائيات متقدم',
    category: 'bots' as const,
    price: 129,
    currency: 'SAR',
    description: 'بوت متخصص في الإحصائيات',
    longDescription: 'متابعة شاملة للإحصائيات والتقارير',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500',
    images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500',
    ],
    features: ['رسوم بيانية', 'تقارير يومية', 'تحليل البيانات'],
    rating: 4.6,
    reviews: 142,
    inStock: true,
  },
  {
    id: '6',
    name: 'اشتراك فضي',
    category: 'subscriptions' as const,
    price: 99,
    currency: 'SAR',
    description: 'اشتراك فضي أساسي',
    longDescription: 'اشتراك شامل للمبتدئين',
    image: 'https://images.unsplash.com/photo-1635350736475-c8cef4b21906?w=500',
    images: [
      'https://images.unsplash.com/photo-1635350736475-c8cef4b21906?w=500',
    ],
    features: ['دعم أساسي', 'تحديثات شهرية'],
    rating: 4.5,
    reviews: 95,
    inStock: true,
  },
];

export default function Home() {
  const setProducts = useProductStore((state) => state.setProducts);

  useEffect(() => {
    setProducts(mockProducts);
  }, [setProducts]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-black">
      <Navbar />
      <Hero />
      <CarouselSection />
      <ProductGrid />
      <Footer />
    </main>
  );
}
