// s'use client';
// src/app/category/[slug]/page.tsx
import { use } from 'react';
import Link from 'next/link';
import products from '@/components/productsData';



interface CategoryPageProps {
  params: { slug: string };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const slug = params.slug; // ✅ directly access
const slugify = (str: string) =>
  str.toLowerCase().replace(/\s+/g, '-').replace(/'/g, '');

const categoryProducts = products.filter((p) =>
  p.categories?.some((c) => slugify(c) === slug)
);
  if (categoryProducts.length === 0)
    return (
      <p className="p-10 text-red-600 text-center">
        No products in this category
      </p>
    );

  return (
    <div className="py-16 px-6 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {categoryProducts.map((item) => (
        <Link
          href={`/products/${item.slug}`}
          key={item.slug}
          className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-48 object-cover rounded-lg mb-2"
          />
          <h3 className="text-lg font-bold">{item.name}</h3>
          <p className="text-orange-700 font-semibold">{item.priceDisplay}</p>
        </Link>
      ))}
    </div>
  );
}
