"use client";
import Link from "next/link";
import products from "@/components/productsData";

export default function ProductsPage() {
  return (
    <div className="mt-20 p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-extrabold text-center text-amber-900 mb-12">
        All Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <Link 
            key={product.slug} 
            href={`/products/${product.slug}`} 
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition block"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover rounded-xl mb-4"
            />
            <h2 className="text-lg font-bold text-gray-800">{product.name}</h2>
            <p className="text-amber-600 font-semibold mb-2">
              {product.priceDisplay}
            </p>

            <span className="inline-block w-full text-center bg-amber-600 text-white py-2 rounded-lg hover:bg-amber-700 transition">
              View Details
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
