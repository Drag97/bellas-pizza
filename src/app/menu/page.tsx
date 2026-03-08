export const metadata = {
  title: "Menu | Bella's Pizza",
  description: "Explore our authentic Italian menu - wood-fired pizzas, buffalo wings, garlic knots, and more.",
};

export default function MenuPage() {
  const menuItems = {
    pizzas: [
      { name: "Margherita", description: "Fresh mozzarella, San Marzano tomatoes, basil, olive oil", price: "$16" },
      { name: "Pepperoni", description: "Classic pepperoni, mozzarella, marinara", price: "$18" },
      { name: "Veggie Deluxe", description: "Bell peppers, mushrooms, onions, olives, tomatoes", price: "$19" },
      { name: "Meat Lovers", description: "Pepperoni, sausage, bacon, ham, ground beef", price: "$21" },
      { name: "BBQ Chicken", description: "Grilled chicken, BBQ sauce, red onions, cilantro", price: "$20" },
      { name: "Four Cheese", description: "Mozzarella, parmesan, gorgonzola, ricotta", price: "$19" },
    ],
    appetizers: [
      { name: "Garlic Knots (6pc)", description: "Fresh baked with garlic butter and parmesan", price: "$7" },
      { name: "Buffalo Wings (10pc)", description: "Crispy wings tossed in buffalo sauce", price: "$14" },
      { name: "Mozzarella Sticks (6pc)", description: "Golden fried with marinara sauce", price: "$10" },
      { name: "Bruschetta", description: "Toasted bread, tomatoes, basil, garlic", price: "$9" },
    ],
    pasta: [
      { name: "Spaghetti & Meatballs", description: "Homemade meatballs, marinara, parmesan", price: "$18" },
      { name: "Fettuccine Alfredo", description: "Creamy alfredo sauce, parmesan, parsley", price: "$17" },
      { name: "Penne Arrabbiata", description: "Spicy tomato sauce, garlic, red chili", price: "$16" },
      { name: "Lasagna", description: "Layers of pasta, meat sauce, ricotta, mozzarella", price: "$20" },
    ],
    desserts: [
      { name: "Tiramisu", description: "Classic Italian coffee-flavored dessert", price: "$8" },
      { name: "Cannoli (2pc)", description: "Sweet ricotta filling, chocolate chips", price: "$7" },
      { name: "Cheesecake", description: "New York style with strawberry topping", price: "$8" },
    ],
    drinks: [
      { name: "Soft Drinks", description: "Coke, Sprite, Fanta, etc.", price: "$3" },
      { name: "Italian Soda", description: "Sparkling water with flavored syrup", price: "$4" },
      { name: "House Wine", description: "Red or White (glass)", price: "$8" },
      { name: "Beer", description: "Local craft beers available", price: "$6-$9" },
    ],
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-pizza-red text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Menu</h1>
          <p className="text-xl text-gray-200">
            Authentic Italian cuisine made with love
          </p>
        </div>
      </section>

      {/* Pizzas */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-5xl">🍕</span>
            <h2 className="text-4xl font-bold text-pizza-dark">Wood-Fired Pizzas</h2>
          </div>
          <p className="text-gray-600 mb-8">All pizzas come with our signature tomato sauce and mozzarella. Custom toppings available.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.pizzas.map((pizza, index) => (
              <div key={index} className="bg-pizza-cream rounded-xl p-6 hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-pizza-dark">{pizza.name}</h3>
                  <span className="text-pizza-red font-bold text-xl">{pizza.price}</span>
                </div>
                <p className="text-gray-600 text-sm">{pizza.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appetizers */}
      <section className="py-16 bg-pizza-cream">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-5xl">🍗</span>
            <h2 className="text-4xl font-bold text-pizza-dark">Appetizers</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems.appetizers.map((app, index) => (
              <div key={index} className="bg-white rounded-xl p-6 hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-pizza-dark">{app.name}</h3>
                  <span className="text-pizza-red font-bold">{app.price}</span>
                </div>
                <p className="text-gray-600 text-sm">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pasta */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-px-4">
          <div className="flex items-center gap-4 mb-8">
            <span className="text-5xl">🍝</span>
            <h2 className="text-4xl font-bold text-pizza-dark">Homemade Pasta</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuItems.pasta.map((pasta, index) => (
              <div key={index} className="bg-pizza-cream rounded-xl p-6 hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-pizza-dark">{pasta.name}</h3>
                  <span className="text-pizza-red font-bold">{pasta.price}</span>
                </div>
                <p className="text-gray-600 text-sm">{pasta.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Desserts & Drinks */}
      <section className="py-16 bg-pizza-cream">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-5xl">🍰</span>
                <h2 className="text-3xl font-bold text-pizza-dark">Desserts</h2>
              </div>
              <div className="space-y-4">
                {menuItems.desserts.map((dessert, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-pizza-dark">{dessert.name}</h3>
                      <p className="text-gray-600 text-sm">{dessert.description}</p>
                    </div>
                    <span className="text-pizza-red font-bold">{dessert.price}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-5xl">🥤</span>
                <h2 className="text-3xl font-bold text-pizza-dark">Beverages</h2>
              </div>
              <div className="space-y-4">
                {menuItems.drinks.map((drink, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-pizza-dark">{drink.name}</h3>
                      <p className="text-gray-600 text-sm">{drink.description}</p>
                    </div>
                    <span className="text-pizza-red font-bold">{drink.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-12 bg-pizza-red text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-lg mb-6 text-gray-200">
            Call us at (555) 123-4567 or stop by for takeout
          </p>
          <a 
            href="tel:+15551234567"
            className="inline-block bg-white text-pizza-red px-8 py-3 rounded-full font-bold hover:bg-yellow-100 transition"
          >
            Call Now
          </a>
        </div>
      </section>
    </div>
  );
}
