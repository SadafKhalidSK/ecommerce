import React from "react";
import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "Classic Dad T-Shirt",
    price: "Rs. 1200",
    image: "/images/daddy1.png",
    slug: "classic-dad-tshirt",
  },
  {
    name: "Leather Wallet",
    price: "Rs. 1500",
    image: "/images/daddy2.png",
    slug: "leather-wallet",
  },
  {
    name: "Stylish Cap",
    price: "Rs. 800",
    image: "/images/daddy3.png",
    slug: "stylish-cap",
  },
  {
    name: "Sunglasses",
    price: "Rs. 1800",
    image: "/images/daddy4.png",
    slug: "sunglasses",
  },
];

const DaddyFinds = () => {
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto">
      {/* Category Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-amber-800 mb-2">Daddy's Finds</h1>
        <p className="text-gray-600 text-lg">
          Stylish accessories and essentials for dads, handpicked for quality and style.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.slug}
            className="bg-white p-6 rounded-2xl shadow-lg border border-amber-100 hover:shadow-2xl hover:scale-105 transition transform duration-300"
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
                <p className="text-amber-700 font-semibold text-center">{product.price}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DaddyFinds;
