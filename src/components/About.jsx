import { motion } from "framer-motion";
import { FaPizzaSlice, FaShippingFast, FaUsers, FaLeaf } from "react-icons/fa";

import aboutImage from "../assets/images/about.jpg";

const features = [
  {
    icon: <FaPizzaSlice />,
    title: "Fresh Food",
    description: "Every meal is prepared fresh using quality ingredients.",
  },
  {
    icon: <FaShippingFast />,
    title: "Fast Service",
    description: "Quick preparation and delivery without compromising quality.",
  },
  {
    icon: <FaUsers />,
    title: "Family Friendly",
    description: "A comfortable place to enjoy meals with family and friends.",
  },
  {
    icon: <FaLeaf />,
    title: "Quality Ingredients",
    description: "We carefully select ingredients to deliver great taste.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Image */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={aboutImage}
              alt="Restaurant"
              className="w-full h-112.5 object-cover rounded-3xl shadow-2xl"
            />
          </motion.div>

          {/* Right Content */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-red-600 font-semibold uppercase tracking-[4px]">
              About Us
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold mt-3">
              Welcome to Up Town Ellah Abad
            </h2>

            <p className="text-gray-600 mt-6 leading-8">
              At Up Town Ellah Abad, we believe great food brings people
              together. Our menu includes delicious pizzas, juicy burgers,
              flavorful shawarmas, creamy pasta, crispy fries, sandwiches, and
              exciting family deals prepared with fresh ingredients and served
              with care.
            </p>

            <p className="text-gray-600 mt-4 leading-8">
              Whether you're dining with family, hanging out with friends, or
              ordering your favorite meal at home, our goal is to provide
              quality food, fast service, and an unforgettable experience.
            </p>
          </motion.div>
        </div>

        {/* Why Choose Us */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:-translate-y-3 hover:shadow-2xl transition duration-300"
            >
              <div className="text-5xl text-red-600 mb-5">{item.icon}</div>

              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>

              <p className="text-gray-600 leading-7">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
