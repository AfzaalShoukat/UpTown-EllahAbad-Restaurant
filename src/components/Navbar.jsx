import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/images/logo.jpg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    "Home",
    "About",
    "Menu",
    "Deals",
    "Gallery",
    "Reservation",
    "Contact",
  ];

  const whatsappLink =
    "https://wa.me/923004994858?text=Hello%20Up%20Town%20Restaurant!%20I%20would%20like%20to%20place%20an%20order.";

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Navbar */}

      <header className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-md shadow-md z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-6 lg:px-8 py-3">

          {/* Logo */}

          <Link
            to="home"
            smooth={true}
            duration={500}
            offset={-80}
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={logo}
              alt="Up Town Restaurant"
              className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full object-cover"
            />

            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-red-600 leading-none">
                UpTown
              </h1>

              <p className="text-[13px] sm:text-xs text-gray-800 flex justify-end">
                Ellahabad
              </p>
            </div>
          </Link>

          {/* Desktop Menu */}

          <ul className="hidden lg:flex items-center gap-7 font-medium">
            {navLinks.map((link) => (
              <li key={link}>
                <Link
                  to={link.toLowerCase()}
                  smooth={true}
                  spy={true}
                  duration={500}
                  offset={-80}
                  activeClass="text-red-600"
                  className="cursor-pointer hover:text-red-600 transition duration-300"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-semibold transition"
          >
            Order Now 🍕
          </a>

          {/* Mobile Toggle */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden relative z-60 w-11 h-11 flex items-center justify-center rounded-lg hover:bg-gray-100 transition"
            aria-label="Toggle Menu"
          >
            {menuOpen ? (
              <FaTimes className="text-2xl" />
            ) : (
              <FaBars className="text-2xl" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}

      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          menuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Menu */}

      <aside
        className={`fixed top-0 right-0 h-screen w-[82%] max-w-sm bg-white shadow-2xl z-50 transform transition-transform duration-300 lg:hidden ${
          menuOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <div className="pt-24 px-8">

          <nav className="flex flex-col gap-7">

            {navLinks.map((link) => (
              <Link
                key={link}
                to={link.toLowerCase()}
                smooth={true}
                spy={true}
                duration={500}
                offset={-80}
                onClick={() => setMenuOpen(false)}
                activeClass="text-red-600"
                className="text-xl font-semibold cursor-pointer hover:text-red-600 transition"
              >
                {link}
              </Link>
            ))}

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white text-center py-3 rounded-full font-semibold transition"
            >
              🍕 Order Now
            </a>

          </nav>
        </div>
      </aside>
    </>
  );
};

export default Navbar;