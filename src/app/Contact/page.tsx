export default function ContactPage() {
  return (
    <div className="py-16 px-6 text-center bg-gradient-to-r from-yellow-50 to-amber-50 min-h-screen">
      <h1 className="text-4xl font-extrabold text-amber-800 mb-6">Contact Us</h1>
      <p className="max-w-xl mx-auto text-lg text-gray-700 mb-8">
        Have questions or want to connect? We'd love to hear from you! 💌
      </p>

      <div className="space-y-4">
        <p className="text-lg font-medium text-gray-800">
          📧 Email:{" "}
          <a href="mailto:info@treasurehunt.com" className="text-amber-600 hover:underline">
            info@treasurehunt.com
          </a>
        </p>
        <p className="text-lg font-medium text-gray-800">
          📞 Phone:{" "}
          <a href="tel:+923119327162" className="text-amber-600 hover:underline">
            +92 311 9327162
          </a>
        </p>
      </div>
    </div>
  );
}
