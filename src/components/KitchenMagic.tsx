import React from "react";
import Image from "next/image";
import Link from "next/link";

const products = [
  {
    name: "Non-Stick Frying Pan",
    price: "Rs. 1800",
    image: "/images/kitchen1.png",
    slug: "non-stick-frying-pan",
  },
  {
    name: "Chef Knife Set",
    price: "Rs. 2500",
    image: "/images/kitchen2.png",
    slug: "chef-knife-set",
  },
  {
    name: "Silicone Baking Mat",
    price: "Rs. 800",
    image: "/images/kitchen3.png",
    slug: "silicone-baking-mat",
  },
  {
    name: "Spice Organizer",
    price: "Rs. 1200",
    image: "/images/kitchen4.png",
    slug: "spice-organizer",
  },
];

const KitchenMagic = () => {
  return (
    <section className="py-12 px-6 max-w-7xl mx-auto">
      {/* Category Header */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-orange-600 mb-2">Kitchen Magic</h1>
        <p className="text-gray-600 text-lg">
          Essential tools and accessories to make your cooking experience magical and easy.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.slug}
            className="bg-white p-6 rounded-2xl shadow-lg border border-orange-100 hover:shadow-2xl hover:scale-105 transition transform duration-300"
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
                <p className="text-orange-700 font-semibold text-center">{product.price}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KitchenMagic;
