import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, phone, message } = formData;

    if (!name || !email || !phone || !message) {
      alert("Please fill all fields.");
      return;
    }

    const whatsappMessage = encodeURIComponent(
      `🍽️ New Contact Message

👤 Name: ${name}

📧 Email: ${email}

📱 Phone: ${phone}

💬 Message:
${message}`,
    );

    window.open(`https://wa.me/923004994858?text=${whatsappMessage}`, "_blank");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}

        <div className="text-center mb-14">
          <p className="uppercase tracking-[4px] text-red-600 font-semibold">
            Contact Us
          </p>

          <h2 className="text-4xl font-bold mt-3">
            We'd Love To Hear From You
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Visit us, call us, or send us a message anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}

          <motion.div
            initial={{ x: -80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-11"
          >
            {/* Address */}

            <a
              href="https://maps.google.com/?q=Bilal+Marriage+Hall,+Depal+Pur+Road,+Allahabad,+Pakistan"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-5 hover:shadow-xl transition"
            >
              <div className="bg-red-100 p-4 rounded-full">
                <FaMapMarkerAlt className="text-red-600 text-2xl" />
              </div>

              <div>
                <h3 className="font-bold text-xl">Address</h3>

                <p className="text-gray-500">Depalpur Road, Allahabad, Kasur</p>
              </div>
            </a>

            {/* WhatsApp */}

            <a
              href="https://wa.me/923004994858"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-5 hover:shadow-xl transition"
            >
              <div className="bg-red-100 p-4 rounded-full">
                <FaPhoneAlt className="text-red-600 text-2xl" />
              </div>

              <div>
                <h3 className="font-bold text-xl">WhatsApp</h3>

                <p className="text-gray-500">+92 300 4994858</p>
              </div>
            </a>

            {/* Email */}

            <a
              href="mailto:uptownellahabad@gmail.com"
              className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-5 hover:shadow-xl transition"
            >
              <div className="bg-red-100 p-4 rounded-full">
                <FaEnvelope className="text-red-600 text-2xl" />
              </div>

              <div>
                <h3 className="font-bold text-xl">Email</h3>

                <p className="text-gray-500">uptownellahabad@gmail.com</p>
              </div>
            </a>

            {/* Hours */}

            <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-5">
              <div className="bg-red-100 p-4 rounded-full">
                <FaClock className="text-red-600 text-2xl" />
              </div>

              <div>
                <h3 className="font-bold text-xl">Opening Hours</h3>

                <p className="text-gray-500">Monday - Sunday</p>

                <p className="text-gray-500">11:00 AM - 02:00 AM</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}

          <motion.form
            onSubmit={handleSubmit}
            initial={{ x: 80, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-3xl shadow-lg"
          >
            <h3 className="text-3xl font-bold mb-2">Send us a Message</h3>

            <p className="text-gray-500 mb-8">
              Fill out the form below and we'll receive your message instantly
              on WhatsApp.
            </p>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 mb-5 outline-none focus:border-red-600 transition"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 mb-5 outline-none focus:border-red-600 transition"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 mb-5 outline-none focus:border-red-600 transition"
            />

            <textarea
              rows="3"
              name="message"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 mb-6 outline-none resize-none focus:border-red-600 transition"
            />

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-semibold transition duration-300"
            >
              Send Message
            </button>
          </motion.form>
        </div>

        {/* Google Map */}

        <div className="mt-16 rounded-3xl overflow-hidden shadow-xl">
          <iframe
            title="Up Town Restaurant Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3424.2272539827027!2d74.06267877480043!3d30.880303078487085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391830e808205ae1%3A0x4553a2365aa0509f!2sBilal%20Marriage%20Hall!5e0!3m2!1sen!2s!4v1783778020357!5m2!1sen!2s"
            className="w-full h-112.5"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;
