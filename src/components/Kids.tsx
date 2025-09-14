import React from "react";
import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "Soft Kids Onesie",
    price: "Rs. 900",
    image: "/images/baby1.png",
    slug: "soft-kids-onesie",
  },
  {
    name: "Kids Rattle Set",
    price: "Rs. 500",
    image: "/images/baby2.png",
    slug: "kids-rattle-set",
  },
  {
    name: "Cute Kids Cap",
    price: "Rs. 400",
    image: "/images/baby3.png",
    slug: "cute-kids-cap",
  },
  {
    name: "Kids Booties",
    price: "Rs. 600",
    image: "/images/baby4.png",
    slug: "kids-booties",
  },
];

const KidsTreasures = () => {
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto">
      {/* Category Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-pink-600 mb-2">Kids Treasures</h1>
        <p className="text-gray-600 text-lg">
          Adorable and comfy essentials for your little ones, selected for quality and cuteness.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.slug}
            className="bg-white p-6 rounded-2xl shadow-lg border border-pink-100 hover:shadow-2xl hover:scale-105 transition transform duration-300"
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
                <p className="text-pink-700 font-semibold text-center">{product.price}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KidsTreasures;
