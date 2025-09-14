"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiShoppingCart, FiMenu, FiX, FiSearch } from "react-icons/fi";
import { useCart } from "@/context/CartContext"; // ✅ import cart context

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();
  const { cart } = useCart(); // ✅ get cart items

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim() !== "") {
      router.push(`/search?query=${encodeURIComponent(searchTerm)}`);
      setSearchTerm("");
      setMenuOpen(false);
    }
  };

  return (
    <header className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wide">Treasure Hunt</h1>

        <nav className="hidden md:flex items-center space-x-6 text-lg">
          <Link href="/" className="hover:text-yellow-200 transition">Home</Link>
          <Link href="/About" className="hover:text-yellow-200 transition">About</Link>
          <Link href="/Contact" className="hover:text-yellow-200 transition">Contact</Link>

          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="pl-10 pr-4 py-1 rounded-md text-black focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="absolute left-0 top-0 h-full w-10 flex items-center justify-center">
              <FiSearch className="text-gray-500" />
            </button>
          </form>

          {/* Cart with count */}
          <Link href="/cart" className="ml-4 relative">
            <FiShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
        </nav>

        <button className="md:hidden focus:outline-none" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-amber-500 px-6 py-4 space-y-4">
          <Link href="/" className="block hover:text-yellow-200 transition">Home</Link>
          <Link href="/About" className="block hover:text-yellow-200 transition">About</Link>
          <Link href="/Contact" className="block hover:text-yellow-200 transition">Contact</Link>
          <Link href="/cart" className="block hover:text-yellow-200 transition flex items-center">
            <FiShoppingCart className="mr-2" /> Cart
            {cart.length > 0 && (
              <span className="ml-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
              </span>
            )}
          </Link>

          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="pl-10 pr-4 py-1 rounded-md text-black w-full focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="absolute left-0 top-0 h-full w-10 flex items-center justify-center">
              <FiSearch className="text-gray-500" />
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
