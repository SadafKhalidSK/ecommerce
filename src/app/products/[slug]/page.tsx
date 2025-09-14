"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import products from "@/components/productsData";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

const ProductPage = () => {
  const params = useParams();
  const slug = params?.slug as string;

  const product = products.find((item) => item.slug === slug);

  const [size, setSize] = useState("");
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="p-10 text-center text-red-600 font-semibold">
        Product not found!
      </div>
    );
  }

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !size) {
      toast.error("⚠️ Please select a size before adding to cart.");
      return;
    }

    addToCart({
      id: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size || null,
      quantity: 1,
    });

    toast.success("✅ Product added to cart!");
  };

  return (
    <div className="mt-20 p-8 max-w-6xl mx-auto bg-white rounded-2xl shadow-lg grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Left: Image */}
      <div className="flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-80 h-80 md:w-[400px] md:h-[400px] object-cover rounded-xl shadow-md"
        />
      </div>

      {/* Right: Details */}
      <div className="flex flex-col justify-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-amber-900 mb-4">
          {product.name}
        </h1>
        <p className="text-xl md:text-2xl font-semibold text-orange-700 mb-6">
          {product.priceDisplay}
        </p>

        {/* Size Dropdown */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="mb-6">
            <label className="block mb-2 text-amber-700 font-medium">
              Select Size
            </label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full rounded-xl border-2 border-amber-300 
                         p-3 bg-gradient-to-r from-amber-50 to-orange-50 
                         shadow-sm focus:ring-2 focus:ring-amber-500 
                         hover:border-orange-400 transition text-amber-900"
            >
              <option value="" disabled>
                🍂 Choose a size
              </option>
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="flex-1 inline-block text-center px-8 py-3 
                       bg-amber-600 text-white text-lg font-semibold 
                       rounded-xl shadow-md hover:bg-amber-700 
                       transition duration-300"
          >
            Add to Cart
          </button>

          {/* Buy Now (WhatsApp) */}
          {product.whatsapp && (
            <a
              href={`${product.whatsapp}${size ? " (Size: " + size + ")" : ""}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-block text-center px-8 py-3 
                         bg-green-600 text-white text-lg font-semibold 
                         rounded-xl shadow-md hover:bg-green-700 
                         transition duration-300"
            >
              Buy Now
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
