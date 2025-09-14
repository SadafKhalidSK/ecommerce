import React from "react";
import Link from "next/link";
import { FaTshirt, FaShoppingBag
, FaBaby, FaUtensils, FaPalette } from "react-icons/fa";


const categories = [
  { 
    name: "Daddy's Finds", 
    slug: "daddys-finds", 
    icon: <FaTshirt size={40} className="mx-auto mb-2 text-amber-600" /> 
  },
  { 
    name: "Women's Picks", 
    slug: "womens-picks",  // ✅ corrected slug
    icon: <FaShoppingBag size={40} className="mx-auto mb-2 text-pink-600" /> 
  },
  { 
    name: "Kids Treasures", 
    slug: "kids-treasures", 
    icon: <FaBaby size={40} className="mx-auto mb-2 text-blue-500" /> 
  },
  { 
    name: "Kitchen Magic", 
    slug: "kitchen-magic", 
    icon: <FaUtensils size={40} className="mx-auto mb-2 text-orange-500" /> 
  },
  { 
    name: "Crafty Corner", 
    slug: "crafty-corner", 
    icon: <FaPalette size={40} className="mx-auto mb-2 text-purple-500" /> 
  },
];

const Categories = () => {
  return (
    <section className="py-16 px-6 bg-gradient-to-r from-amber-50 via-white to-yellow-50">
      <h2 className="text-3xl font-extrabold text-center mb-12 text-amber-800">
        Shop by Category
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
        {categories.map((cat, idx) => (
          <Link
            key={idx}
            href={`/category/${cat.slug}`}
            className="bg-white p-8 rounded-2xl shadow-lg text-center font-semibold text-gray-800 border border-amber-100 hover:scale-105 hover:shadow-2xl hover:shadow-amber-300/40 transition transform duration-300 block"
          >
            {cat.icon} {/* SVG Icon */}
            <p className="text-lg md:text-xl font-bold">{cat.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;
