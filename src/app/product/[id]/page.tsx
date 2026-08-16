'use client';

import { useParams } from 'next/navigation';
import { useProductStore } from '@/stores/productStore';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductDetails from '@/components/ProductDetails';

export default function ProductPage() {
  const params = useParams();
  const productId = params?.id as string;
  const product = useProductStore((state) => state.getProductById(productId));

  return (
    <main className="min-h-screen bg-gradient-to-br from-dark via-slate-900 to-dark">
      <Navbar />
      {product ? (
        <ProductDetails product={product} />
      ) : (
        <div className="container py-20 text-center">
          <h1 className="text-3xl font-bold text-white">المنتج غير موجود</h1>
        </div>
      )}
      <Footer />
    </main>
  );
}
