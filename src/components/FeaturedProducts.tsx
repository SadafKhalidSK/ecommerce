"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import products from "@/components/productsData";
import { useCart } from "@/context/CartContext"; // ✅ import cart

const FeaturedProducts = () => {
  const [selectedSizes, setSelectedSizes] = useState<{ [key: string]: string }>({});
  const { addToCart } = useCart(); // ✅ cart hook

  const handleSizeChange = (slug: string, value: string) => {
    setSelectedSizes((prev) => ({ ...prev, [slug]: value }));
  };

  const featured = products.filter((item) => item.isFeatured);

  return (
    <div className="py-16 px-6 bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 rounded-lg shadow-lg">
      <h2 className="text-3xl font-extrabold text-center mb-10 text-amber-800">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {featured.map((item) => (
          <div
            key={item.slug}
            className="bg-gradient-to-br from-amber-100 to-orange-100 shadow-md rounded-xl overflow-hidden transform transition-transform hover:scale-105 duration-300 cursor-pointer hover:shadow-lg hover:shadow-amber-200/50"
          >
            <Link href={`/products/${item.slug}`}>
              <Image
                src={item.image}
                alt={item.name}
                width={250}
                height={250}
                className="object-cover w-full h-40 sm:h-40 md:h-48 lg:h-52"
              />
            </Link>

            <div className="p-4 text-center">
              <h3 className="text-lg md:text-xl font-semibold text-amber-900 mb-1">
                {item.name}
              </h3>
              <p className="text-orange-700 font-bold text-md md:text-lg">{item.priceDisplay}</p>

              {/* Size Dropdown
              {item.sizes && item.sizes.length > 1 && (
              //   <select
              //     value={selectedSizes[item.slug] || ""}
              //     onChange={(e) => handleSizeChange(item.slug, e.target.value)}
              //     className="mt-3 w-full rounded-xl border-2 border-amber-300 bg-gradient-to-r from-amber-50 to-orange-100 
              //                p-2 text-amber-900 font-medium shadow-sm 
              //                focus:outline-none focus:ring-2 focus:ring-amber-500 
              //                hover:border-orange-400 transition"
              //   >
              //     <option value="" disabled>🍂 Select Size</option>
              //     {item.sizes.map((s) => (
              //       <option key={s} value={s} className="text-amber-900 bg-white">{s}</option>
              //     ))}
              //   </select>
              // )} */}

              {/* WhatsApp Button */}
              <a
                href={`${item.whatsapp ?? ""}${selectedSizes[item.slug] ? " (Size: " + selectedSizes[item.slug] + ")" : ""}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block px-4 py-2 bg-amber-600 text-white rounded-full shadow hover:bg-amber-700 transition w-full"
              >
                Order via WhatsApp
              </a>

              {/* ✅ Add to Cart Button */}
             
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;
