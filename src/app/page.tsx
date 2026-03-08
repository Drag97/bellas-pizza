import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-pizza-dark to-pizza-red text-white py-24 md:py-32">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-shadow">
            Welcome to Bella&apos;s Pizza
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Authentic Italian pizzeria since 1995
          </p>
          <p className="text-lg mb-8 text-gray-200 max-w-2xl mx-auto">
            Family-owned and operated, serving the finest wood-fired pizzas 
            and homemade pasta in New York City
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/menu" 
              className="bg-white text-pizza-red px-8 py-3 rounded-full font-bold text-lg hover:bg-yellow-100 transition shadow-lg"
            >
              View Our Menu
            </Link>
            <Link 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-pizza-red transition"
            >
              Visit Us
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-pizza-dark mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-4">
                Since 1995, Bella&apos;s Pizza has been a cornerstone of the New York 
                culinary scene. What started as a small family pizzeria has become 
                a beloved destination for authentic Italian cuisine.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Our recipes have been passed down through generations, using only 
                the freshest ingredients and traditional cooking methods. Every 
                pizza is handcrafted with love, just like Nonna used to make.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center">
                  <span className="text-4xl font-bold text-pizza-red">4.5</span>
                  <div className="ml-2">
                    <div className="flex text-yellow-400">★★★★★</div>
                    <p className="text-sm text-gray-600">200+ reviews</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-pizza-cream rounded-2xl p-8 shadow-xl">
              <div className="text-center">
                <div className="text-6xl mb-4">🍕</div>
                <h3 className="text-2xl font-bold text-pizza-dark mb-2">Wood-Fired</h3>
                <p className="text-gray-700">Authentic brick oven cooking</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialties Section */}
      <section className="py-16 md:py-24 bg-pizza-cream">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-pizza-dark mb-12">
            Our Specialties
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Margherita Pizza */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                <span className="text-8xl">🍕</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-pizza-dark mb-2">Margherita Pizza</h3>
                <p className="text-gray-600">
                  Our signature pizza with fresh mozzarella, San Marzano tomatoes, 
                  basil, and extra virgin olive oil. Simple, authentic, delicious.
                </p>
              </div>
            </div>

            {/* Buffalo Wings */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                <span className="text-8xl">🍗</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-pizza-dark mb-2">Buffalo Wings</h3>
                <p className="text-gray-600">
                  Crispy fried wings tossed in our signature buffalo sauce. 
                  Served with blue cheese dressing and celery sticks.
                </p>
              </div>
            </div>

            {/* Garlic Knots */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition">
              <div className="h-48 bg-gradient-to-br from-yellow-100 to-yellow-200 flex items-center justify-center">
                <span className="text-8xl">🧄</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-pizza-dark mb-2">Garlic Knots</h3>
                <p className="text-gray-600">
                  Fresh baked knots brushed with garlic butter and sprinkled 
                  with parmesan cheese. The perfect appetizer!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hours & Location */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-pizza-dark mb-12">
            Visit Us
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-pizza-cream rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-pizza-dark mb-6">Location</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="font-semibold text-gray-800">Bella&apos;s Pizza</p>
                    <p className="text-gray-600">123 Main Street</p>
                    <p className="text-gray-600">New York, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-semibold text-gray-800">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✉️</span>
                  <div>
                    <p className="font-semibold text-gray-800">info@bellaspizza.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-pizza-cream rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-pizza-dark mb-6">Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-800">Monday - Sunday</span>
                  <span className="text-pizza-red font-semibold">11:00 AM - 10:00 PM</span>
                </div>
                <hr className="border-gray-300" />
                <p className="text-gray-600 text-sm mt-4">
                  We accept walk-ins and takeout orders. For parties of 6 or more, 
                  please call ahead for reservations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-pizza-red text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">Ready to Taste Authentic Italian?</h2>
          <p className="text-xl mb-8 text-gray-100">
            Order online or stop by for an unforgettable dining experience
          </p>
          <Link 
            href="/menu" 
            className="inline-block bg-white text-pizza-red px-10 py-4 rounded-full font-bold text-xl hover:bg-yellow-100 transition shadow-lg"
          >
            Order Now
          </Link>
        </div>
      </section>
    </div>
  );
}
