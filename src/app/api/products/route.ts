import { NextRequest, NextResponse } from 'next/server';

const products = [
  {
    id: '1',
    name: 'ديسكورد بوت برو',
    category: 'bots',
    price: 99,
    currency: 'SAR',
  },
  {
    id: '2',
    name: 'تيليجرام بوت ذكي',
    category: 'bots',
    price: 149,
    currency: 'SAR',
  },
  {
    id: '3',
    name: 'اشتراك ذهبي',
    category: 'subscriptions',
    price: 199,
    currency: 'SAR',
  },
];

export async function GET(request: NextRequest) {
  try {
    const category = request.nextUrl.searchParams.get('category');

    let filteredProducts = products;
    if (category && category !== 'all') {
      filteredProducts = products.filter(p => p.category === category);
    }

    return NextResponse.json({
      products: filteredProducts,
      total: filteredProducts.length,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'خطأ في الخادم' },
      { status: 500 }
    );
  }
}
