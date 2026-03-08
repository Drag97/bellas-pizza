import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bella's Pizza | Authentic Italian Pizzeria",
  description: "Family-owned Italian pizzeria since 1995. Known for authentic wood-fired pizzas and homemade pasta.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="bg-pizza-red text-white shadow-lg">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              <Link href="/" className="text-2xl font-bold flex items-center gap-2">
                🍕 Bella&apos;s Pizza
              </Link>
              <div className="hidden md:flex space-x-8">
                <Link href="/" className="hover:text-yellow-200 transition">Home</Link>
                <Link href="/menu" className="hover:text-yellow-200 transition">Menu</Link>
                <Link href="/contact" className="hover:text-yellow-200 transition">Contact</Link>
              </div>
              {/* Mobile menu button placeholder */}
              <div className="md:hidden">
                <Link href="/menu" className="bg-white text-pizza-red px-3 py-1 rounded font-semibold text-sm">
                  Order Now
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-pizza-dark text-white py-8">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
              <div>
                <h3 className="font-bold text-lg mb-2">Bella&apos;s Pizza</h3>
                <p className="text-sm text-gray-200">Family-owned since 1995</p>
                <p className="text-sm text-gray-200">Authentic Italian flavors</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Hours</h3>
                <p className="text-sm text-gray-200">Mon-Sun: 11am - 10pm</p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Contact</h3>
                <p className="text-sm text-gray-200">123 Main Street</p>
                <p className="text-sm text-gray-200">New York, NY 10001</p>
                <p className="text-sm text-gray-200">(555) 123-4567</p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-600 text-center text-sm text-gray-300">
              © 2025 Bella&apos;s Pizza. All rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
