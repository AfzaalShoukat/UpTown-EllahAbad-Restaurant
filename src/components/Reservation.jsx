import { motion } from "framer-motion";
import { FaCalendarAlt, FaClock, FaUsers } from "react-icons/fa";
import reservationImg from "../assets/images/reservation.jpg";

const Reservation = () => {
  return (
    <section id="reservation" className="py-20 bg-red-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">

          <p className="text-red-600 uppercase tracking-[4px] font-semibold">
            Reservation
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Reserve Your Table
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Book your table in advance and enjoy a memorable dining experience
            with your family and friends.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left */}

          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: .6 }}
            viewport={{ once: true }}
          >

            <img
              src={reservationImg}
              alt="Reservation"
              className="rounded-3xl shadow-xl w-full h-137.5 object-cover"
            />

          </motion.div>

          {/* Right */}

          <motion.form
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: .6 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-xl"
          >

            <div className="grid md:grid-cols-2 gap-5">

              <input
                type="text"
                placeholder="Your Name"
                className="border rounded-xl px-4 py-3 outline-none focus:border-red-600"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="border rounded-xl px-4 py-3 outline-none focus:border-red-600"
              />

            </div>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border rounded-xl px-4 py-3 mt-5 outline-none focus:border-red-600"
            />

            <div className="grid md:grid-cols-3 gap-5 mt-5">

              <div className="relative">

                <FaUsers className="absolute left-4 top-4 text-red-600" />

                <select className="w-full border rounded-xl py-3 pl-11 pr-4 outline-none focus:border-red-600">

                  <option>Guests</option>
                  <option>1 Person</option>
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5 People</option>
                  <option>6+ People</option>

                </select>

              </div>

              <div className="relative">

                <FaCalendarAlt className="absolute left-4 top-4 text-red-600" />

                <input
                  type="date"
                  className="w-full border rounded-xl py-3 pl-11 pr-4 outline-none focus:border-red-600"
                />

              </div>

              <div className="relative">

                <FaClock className="absolute left-4 top-4 text-red-600" />

                <input
                  type="time"
                  className="w-full border rounded-xl py-3 pl-11 pr-4 outline-none focus:border-red-600"
                />

              </div>

            </div>

            <textarea
              rows="5"
              placeholder="Special Request..."
              className="w-full border rounded-xl px-4 py-3 mt-5 outline-none focus:border-red-600 resize-none"
            ></textarea>

            <button
              className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-semibold transition"
            >
              Reserve Table
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
};

export default Reservation;