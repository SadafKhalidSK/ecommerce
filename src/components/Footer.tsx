import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-amber-600 to-yellow-700 text-white py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* Brand / About */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Treasure Hunt</h2>
          <p className="text-sm text-yellow-100">
            Discover everyday treasures — from handmade bracelets to daily essentials, 
            all in one store.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-yellow-100">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/About" className="hover:text-white transition">About</Link></li>
            <li><Link href="/Contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Get in Touch</h3>
          <p className="text-sm text-yellow-100">info@treasurehunt.com</p>
          <p className="text-sm text-yellow-100 mb-3">+92 3119327162</p>
          <div className="space-x-4">
            <a href="#" className="hover:text-white transition">Facebook</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
          </div>
        </div>
      </div>

      {/* Bottom note */}
      <div className="text-center text-yellow-100 text-sm mt-10 border-t border-yellow-500/40 pt-4">
        © 2025 Treasure Hunt. All rights reserved.
      </div>
    </footer>
  );
}
