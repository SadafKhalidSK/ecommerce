"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import products from "@/components/productsData"; // poora products array

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query")?.toLowerCase() || "";

  // ✅ Filter poora products array
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      (p.categories && p.categories.some(cat => cat.toLowerCase().includes(query)))
  );

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-amber-800 mb-8">
        Search Results for "{query}"
      </h1>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="border p-4 rounded shadow hover:shadow-lg transition"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-48 object-cover mb-4"
              />
              <h2 className="text-lg font-semibold">{p.name}</h2>
              <p className="text-amber-700 font-bold">{p.priceDisplay}</p>
            </Link>
          ))}
        </div>
      ) : (
        <p>No products found.</p>
      )}
    </div>
  );
}

