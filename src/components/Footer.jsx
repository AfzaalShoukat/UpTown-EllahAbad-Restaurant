import { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const [feedback, setFeedback] = useState("");

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleFeedback = () => {
    if (!feedback.trim()) {
      alert("Please enter your feedback.");
      return;
    }

    const message = encodeURIComponent(`🍕 Customer Feedback

💬 Feedback:
${feedback}

Thank you for your valuable feedback!`);

    window.open(`https://wa.me/923004994858?text=${message}`, "_blank");

    setFeedback("");
  };

  return (
    <footer className="bg-gray-950 text-white pt-16">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 md:grid-cols-2 gap-10">
        {/* About */}

        <div>
          <h2 className="text-3xl font-bold text-red-500">UpTownEllahAbad</h2>

          <p className="text-gray-400 mt-5 leading-8">
            Experience delicious food made with fresh ingredients, premium taste
            and unforgettable hospitality.
          </p>

          <div className="flex gap-4 mt-6">
            <a
              href="https://web.facebook.com/people/Uptown-Ellah-Abad/61579020420226/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 p-3 rounded-full hover:bg-red-700 transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-linear-to-r from-pink-500 to-orange-500 p-3 rounded-full hover:opacity-90 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://wa.me/923004994858?text=Hello%20Up%20Town%20Restaurant!%20I%20would%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 p-3 rounded-full hover:bg-green-600 transition"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* Quick Links */}

        <div>
          <h3 className="text-2xl font-semibold mb-6">Quick Links</h3>

          <ul className="space-y-2 text-gray-400">
            <li>
              <a href="#home" className="hover:text-red-500">
                Home
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-red-500">
                About
              </a>
            </li>

            <li>
              <a href="#menu" className="hover:text-red-500">
                Menu
              </a>
            </li>

            <li>
              <a href="#deals" className="hover:text-red-500">
                Deals
              </a>
            </li>

            <li>
              <a href="#gallery" className="hover:text-red-500">
                Gallery
              </a>
            </li>

            <li>
              <a href="#reservation" className="hover:text-red-500">
                Reservation
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-red-500">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}

        <div>
          <h3 className="text-2xl font-semibold mb-6">Contact</h3>

          <div className="space-y-5 text-gray-400">
            <a
              href="https://maps.google.com/?q=Bilal+Marriage+Hall,+Depal+Pur+Road,+Allahabad,+Pakistan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 hover:text-red-500 transition"
            >
              <FaMapMarkerAlt className="text-red-500 mt-1" />
              <span>Depalpur Road, Allahabad, Kasur</span>
            </a>

            <a
              href="https://wa.me/923004994858?text=Hello%20Up%20Town%20Restaurant!%20I%20would%20like%20to%20place%20an%20order."
              className="flex gap-3 hover:text-red-500 transition"
              target="_blank"
            >
              <FaPhoneAlt className="text-red-500 mt-1" />
              <span>+92 300 4994858</span>
            </a>

            <a
              href="mailto:uptownellahabad@gmail.com"
              className="flex gap-3 hover:text-red-500 transition"
            >
              <FaEnvelope className="text-red-500 mt-1" />
              <span>uptownellahabad@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Customer Feedback */}

        <div>
          <h3 className="text-2xl font-semibold mb-6">Customer Feedback</h3>

          <p className="text-gray-400 mb-5">
            We'd love to hear your thoughts about our food and service.
          </p>

          <textarea
            rows="5"
            placeholder="Write your feedback..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-gray-900 border border-gray-700 text-white placeholder-gray-400 outline-none resize-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition"
          />

          <button
            onClick={handleFeedback}
            className="w-full mt-4 bg-red-600 hover:bg-red-700 py-3 rounded-xl font-semibold transition"
          >
            Send Feedback
          </button>
        </div>
      </div>

      <hr className="border-gray-800 my-10" />

      <div className="max-w-7xl mx-auto px-6 pb-8 flex flex-col md:flex-row justify-between items-center">
        <div className="text-center md:text-left">
          <p className="text-gray-500">
            © {new Date().getFullYear()} Up Town Restaurant. All Rights
            Reserved.
          </p>

          <p className="text-gray-400 text-sm mt-2">
            Designed & Developed by{" "}
            <a
              href="https://github.com/AfzaalShoukat"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-500 font-semibold hover:text-red-400 transition"
            >
              Afzaal Shoukat
            </a>
          </p>

          <p className="text-gray-500 text-xs">
            Full-Stack Software Engineer (MERN)
          </p>
        </div>

        <button
          onClick={scrollTop}
          className="mt-6 md:mt-0 bg-red-600 hover:bg-red-700 p-4 rounded-full transition"
        >
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
