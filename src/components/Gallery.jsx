import { motion } from "framer-motion";
import gallery from "../data/galleryData";

const Gallery = () => {
  return (
    <section
      id="gallery"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">

          <p className="uppercase tracking-[4px] text-red-600 font-semibold">
            Our Gallery
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Delicious Moments
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Take a look at our delicious food, cozy atmosphere,
            and unforgettable dining experience.
          </p>

        </div>

        {/* Gallery Grid */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {gallery.map((item) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: .6 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl group shadow-lg"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-full h-80 object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">

                <h3 className="text-white text-2xl font-bold">
                  {item.title}
                </h3>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default Gallery;