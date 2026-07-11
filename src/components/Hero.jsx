import { motion } from "framer-motion";
import { Link } from "react-scroll";
import heroImage from "../assets/images/hero.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center pt-20"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 text-center text-white">
        {/* Welcome Text */}
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="uppercase tracking-[5px] text-red-500 font-semibold mb-3"
        >
          Welcome To Up Town Ellah Abad
        </motion.p>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight"
        >
          Taste That Brings
          <br />
          People Together
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed"
        >
          Fresh Pizza, Burgers, Shawarma, Pasta, Fries & Family Deals — prepared
          with quality ingredients and served with passion.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-5 mt-10"
        >
          <Link
            to="menu"
            smooth={true}
            duration={500}
            offset={-80}
            className="cursor-pointer bg-red-600 hover:bg-red-700 px-8 py-4 rounded-full font-semibold transition w-56 text-center"
          >
            Explore Menu
          </Link>

          <Link
            to="reservation"
            smooth={true}
            duration={500}
            offset={-80}
            className="cursor-pointer border-2 border-white hover:bg-white hover:text-black px-8 py-4 rounded-full font-semibold transition w-56 text-center"
          >
            Reserve Table
          </Link>
        </motion.div>

        {/* Opening Hours */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 inline-block bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20"
        >
          <span className="font-semibold text-sm sm:text-base">
            🍽 Open Daily : 11:00 AM - 02:00 AM
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
