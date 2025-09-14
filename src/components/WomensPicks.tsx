import React from "react";
import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "Stylish Handbag",
    price: "Rs. 2200",
    image: "/images/women1.png",
    slug: "stylish-handbag",
  },
  {
    name: "Elegant Scarf",
    price: "Rs. 900",
    image: "/images/women2.png",
    slug: "elegant-scarf",
  },
  {
    name: "Fashion Sunglasses",
    price: "Rs. 1500",
    image: "/images/women3.png",
    slug: "fashion-sunglasses",
  },
  {
    name: "Statement Necklace",
    price: "Rs. 1800",
    image: "/images/women4.png",
    slug: "statement-necklace",
  },
];

const WomensPicks = () => {
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto">
      {/* Category Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-purple-600 mb-2">Women's Picks</h1>
        <p className="text-gray-600 text-lg">
          Stylish and trendy accessories curated for women who love fashion and elegance.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.slug}
            className="bg-white p-6 rounded-2xl shadow-lg border border-purple-100 hover:shadow-2xl hover:scale-105 transition transform duration-300"
          >
            <Link href={`/product/${product.slug}`}>
              <div className="cursor-pointer">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={250}
                  height={250}
                  className="mx-auto mb-4 object-contain"
                />
                <h2 className="text-lg font-bold text-gray-800 mb-2 text-center">{product.name}</h2>
                <p className="text-purple-700 font-semibold text-center">{product.price}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WomensPicks;
