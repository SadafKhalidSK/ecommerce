"use client";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  whatsapp?: string;
};

export default function Card({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
      {/* Product Image */}
      <Image
        src={product.image}
        alt={product.name}
        width={200}
        height={200}
        className="rounded-md"
      />

      {/* Product Info */}
      <h2 className="text-lg font-bold mt-2">{product.name}</h2>
      <p className="text-gray-600">Rs. {product.price}</p>

      {/* Buttons */}
      <div className="flex gap-2 mt-3">
        {product.whatsapp && (
          <a
            href={product.whatsapp}
            target="_blank"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Buy Now
          </a>
        )}

        <button
          onClick={() =>
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              quantity: 1,
            })
          }
          className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
