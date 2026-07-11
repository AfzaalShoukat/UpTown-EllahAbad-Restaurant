import { motion } from "framer-motion";
import deals from "../data/dealsData";

const Deals = () => {
  // WhatsApp Number
  const whatsappNumber = "923004994858";

  // Generate WhatsApp Link
  const getWhatsappLink = (deal) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      `Hello Up Town Restaurant! 👋

I would like to order:

🍽️ Deal: ${deal.title}
💰 Price: ${deal.price}

Please let me know the availability.

Thank you!`,
    )}`;

  return (
    <section id="deals" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="uppercase tracking-[4px] text-red-600 font-semibold">
            Special Offers
          </p>

          <h2 className="text-4xl font-bold mt-3">Today's Best Deals</h2>

          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Enjoy delicious meals at unbeatable prices.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {deals.map((deal) => (
            <motion.div
              key={deal.id}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl shadow-lg overflow-hidden"
            >
              <div className="relative">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-64 object-cover"
                />

                <span className="absolute top-4 left-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  {deal.discount}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold">{deal.title}</h3>

                <p className="text-gray-500 mt-3">{deal.description}</p>

                <div className="flex justify-between items-center mt-6">
                  <span className="text-2xl font-bold text-red-600">
                    {deal.price}
                  </span>

                  <a
                    href={getWhatsappLink(deal)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full transition font-semibold"
                  >
                    Order Now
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

export default Deals;
