import React from "react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-amber-50 via-white to-yellow-50 py-20 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-extrabold text-amber-800 drop-shadow-sm">
          Discover Everyday Treasures 🛍️
        </h1>
        <p className="mt-4 text-xl text-gray-700">
          From handmade bracelets to daily-use essentials – shop what you love, all in one place.
        </p>

        <Link href="/products">
          <button className="mt-8 px-8 py-3 bg-amber-600 text-white font-semibold rounded-full hover:bg-amber-700 transition duration-300 shadow-lg">
            Start Shopping
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;


