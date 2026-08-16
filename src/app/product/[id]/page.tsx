import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetails from '@/components/ProductDetails';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const mockProducts = [
  {
    id: '1',
    name: 'ديسكورد بوت برو',
    category: 'bots' as const,
    price: 99,
    currency: 'SAR',
    description: 'بوت ديسكورد متقدم للإدارة',
    longDescription: 'بوت ديسكورد احترافي مع ميزات إدارة متقدمة وتحكم شامل للسيرفرات',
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
];

export const metadata: Metadata = {
  title: 'تفاصيل المنتج - متجرنا',
  description: 'معلومات تفصيلية عن المنتج',
};

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = mockProducts.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-black">
      <Navbar />
      <ProductDetails product={product} />
      <Footer />
    </main>
  );
}
