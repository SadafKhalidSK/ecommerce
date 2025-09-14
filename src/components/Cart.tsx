"use client";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

export default function Cart() {
  const { cart, removeFromCart, clearCart, increaseQuantity } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const whatsappNumber = "https://wa.me/923001234567"; // apna number dal dein
  const orderMessage = encodeURIComponent(
    `🛒 New Order\n\n${cart
      .map(
        (item) =>
          `• ${item.name} (${item.size ?? "No Size"}) x ${item.quantity} = Rs. ${
            item.price * item.quantity
          }`
      )
      .join("\n")}\n\nTotal = Rs. ${total}`
  );

  return (
    <div className="p-6 bg-white shadow-lg rounded-lg max-w-3xl mx-auto mt-20">
      <h2 className="text-2xl font-bold mb-6 text-amber-800">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-600">Cart is empty</p>
      ) : (
        <>
          <ul className="space-y-4">
            {cart.map((item) => (
              <li
                key={`${item.id}-${item.size ?? "nosize"}`}
                className="flex justify-between items-center border-b pb-3"
              >
                {/* Thumbnail + Details */}
                <div className="flex items-center gap-4">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded-md shadow-sm"
                    />
                  ) : (
                    <div className="w-14 h-14 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 text-sm">
                      No Img
                    </div>
                  )}

                  <div>
                    <p className="font-semibold text-amber-900">{item.name}</p>
                    {item.size && (
                      <p className="text-sm text-gray-500">Size: {item.size}</p>
                    )}
                    <p className="text-sm text-gray-600">
                      Rs. {item.price} × {item.quantity}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  {/* decrement one */}
                  <button
                    onClick={() => {
                      removeFromCart(item.id, {
                        size: item.size,
                        removeAll: false,
                      });
                      toast("➖ Removed 1 item");
                    }}
                    className="bg-yellow-400 text-black px-3 py-1 rounded-lg hover:brightness-95"
                  >
                    -1
                  </button>

                  <span className="font-semibold">{item.quantity}</span>

                  {/* increment one */}
                  <button
                    onClick={() => {
                      increaseQuantity(item.id, item.size);
                      toast("➕ Quantity increased");
                    }}
                    className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600"
                  >
                    +1
                  </button>

                  {/* remove all of this line */}
                  <button
                    onClick={() => {
                      removeFromCart(item.id, { size: item.size, removeAll: true });
                      toast.error("❌ Item removed");
                    }}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Total + Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xl font-bold text-amber-900">Total: Rs. {total}</p>

            <div className="flex gap-3">
              <a
                href={`${whatsappNumber}?text=${orderMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-green-700 transition text-lg font-semibold"
              >
                Order via WhatsApp
              </a>

              <button
                onClick={() => {
                  clearCart();
                  toast("🛒 Cart cleared!", { icon: "🧹" });
                }}
                className="bg-gray-200 text-black px-6 py-3 rounded-xl shadow hover:brightness-95"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
