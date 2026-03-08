export const metadata = {
  title: "Contact | Bella's Pizza",
  description: "Contact Bella's Pizza - location, hours, phone, email, and online ordering.",
};

export default function ContactPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-pizza-red text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-200">
            We&apos;d love to hear from you
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-pizza-dark mb-8">Get in Touch</h2>
              
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="bg-pizza-cream p-4 rounded-xl">
                    <span className="text-3xl">📍</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-pizza-dark">Address</h3>
                    <p className="text-gray-600">123 Main Street</p>
                    <p className="text-gray-600">New York, NY 10001</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="bg-pizza-cream p-4 rounded-xl">
                    <span className="text-3xl">📞</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-pizza-dark">Phone</h3>
                    <p className="text-gray-600">(555) 123-4567</p>
                    <a href="tel:+15551234567" className="text-pizza-red hover:underline">
                      Click to call
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-pizza-cream p-4 rounded-xl">
                    <span className="text-3xl">✉️</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-pizza-dark">Email</h3>
                    <p className="text-gray-600">info@bellaspizza.com</p>
                    <a href="mailto:info@bellaspizza.com" className="text-pizza-red hover:underline">
                      Send us an email
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="bg-pizza-cream p-4 rounded-xl">
                    <span className="text-3xl">🕐</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-pizza-dark">Hours</h3>
                    <p className="text-gray-600">Monday - Sunday</p>
                    <p className="text-pizza-red font-semibold">11:00 AM - 10:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="mt-8 p-6 bg-pizza-cream rounded-xl">
                <div className="flex items-center gap-4">
                  <span className="text-4xl font-bold text-pizza-red">4.5</span>
                  <div>
                    <div className="flex text-yellow-400 text-xl">★★★★★</div>
                    <p className="text-gray-600">200+ reviews on Google</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-pizza-cream rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-pizza-dark mb-6">Send Us a Message</h2>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pizza-red focus:ring-2 focus:ring-pizza-red focus:outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pizza-red focus:ring-2 focus:ring-pizza-red focus:outline-none"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pizza-red focus:ring-2 focus:ring-pizza-red focus:outline-none"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-1">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pizza-red focus:ring-2 focus:ring-pizza-red focus:outline-none"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="reservation">Reservation Request</option>
                    <option value="catering">Catering</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-pizza-red focus:ring-2 focus:ring-pizza-red focus:outline-none resize-none"
                    placeholder="Tell us what's on your mind..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-pizza-red text-white font-bold py-4 rounded-lg hover:bg-pizza-dark transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-pizza-cream">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-pizza-dark mb-8">Find Us</h2>
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg h-80 md:h-96 flex items-center justify-center">
            <div className="text-center p-8">
              <span className="text-6xl mb-4 block">🗺️</span>
              <p className="text-gray-600 text-lg">123 Main Street, New York, NY 10001</p>
              <p className="text-gray-500 mt-2">Located in the heart of Manhattan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-pizza-dark mb-6">Additional Information</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6">
              <span className="text-4xl mb-4 block">🎉</span>
              <h3 className="font-bold text-lg text-pizza-dark mb-2">Private Events</h3>
              <p className="text-gray-600 text-sm">
                Host your birthday parties, corporate events, or family gatherings. Call for reservations.
              </p>
            </div>
            <div className="p-6">
              <span className="text-4xl mb-4 block">🚚</span>
              <h3 className="font-bold text-lg text-pizza-dark mb-2">Delivery & Takeout</h3>
              <p className="text-gray-600 text-sm">
                Order online or call ahead. We offer delivery within 5 miles and takeout.
              </p>
            </div>
            <div className="p-6">
              <span className="text-4xl mb-4 block">🍕</span>
              <h3 className="font-bold text-lg text-pizza-dark mb-2">Catering</h3>
              <p className="text-gray-600 text-sm">
                Full catering services available for offices, parties, and events. Contact us for menu options.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
