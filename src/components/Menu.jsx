import { motion } from "framer-motion";
import menu from "../data/menuData";

const Menu = () => {
  // WhatsApp Number
  const whatsappNumber = "923004994858";

  // Generate WhatsApp Link
  const getWhatsappLink = (item) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `Hello Up Town Restaurant! 👋

I would like to order:

🍽️ Item: ${item.name}
📂 Category: ${item.category}
💰 Price: ${item.price}

Please let me know the availability.

Thank you!`,
    )}`;

  return (
    <section id="menu" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-red-600 uppercase tracking-[4px] font-semibold">
            Our Menu
          </p>

          <h2 className="text-4xl font-bold mt-3">Popular Dishes</h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Freshly prepared with premium ingredients and unforgettable taste.
          </p>
        </div>

        {/* Menu Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menu.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-60 object-cover"
              />

              <div className="p-6">
                <span className="text-sm text-red-600 font-semibold">
                  {item.category}
                </span>

                <h3 className="text-2xl font-bold mt-2">{item.name}</h3>

                <p className="text-gray-500 mt-3">{item.description}</p>

                <div className="flex justify-between items-center mt-6">
                  <span className="text-red-600 font-bold text-xl">
                    {item.price}
                  </span>

                  <a
                    href={getWhatsappLink(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-full transition font-semibold"
                  >
                    Order
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
