import { Link, NavLink } from "react-router-dom";
import { FaShoppingCart, FaUser, FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md"
          : "bg-gradient-to-r from-[#3b2d2f] via-[#5a3c2a] to-[#7c4d36]"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center text-white md:text-gray-800">
        {/* Logo */}
        {/* <Link to="/">
          <img
            src="/src/assets/images/logo.png"
            alt="Logo"
            className="w-28 rounded-full transition-transform duration-300 hover:scale-105"
          />
        </Link> */}

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-[15px] font-medium items-center">
          {["Home", "Shop", "About", "Contact"].map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              className={({ isActive }) =>
                `relative tracking-wide ${
                  isActive
                    ? "text-transparent bg-clip-text bg-gradient-to-r from-[#d7a86e] to-[#c49a6c] font-semibold"
                    : "hover:text-[#d7a86e]"
                } transition-all duration-300`
              }
            >
              {item}
              {/* Animated underline */}
              <motion.span
                layoutId="underline"
                className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-[#d7a86e] to-[#c49a6c]"
                initial={false}
                animate={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </NavLink>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex gap-5 items-center text-xl text-white md:text-gray-800">
          <FaUser className="cursor-pointer hover:text-[#d7a86e] transition" />
          <FaShoppingCart className="cursor-pointer hover:text-[#d7a86e] transition" />

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-2xl text-white"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: open ? "auto" : 0 }}
        className="md:hidden overflow-hidden bg-gradient-to-b from-[#3b2d2f] to-[#5a3c2a] text-white shadow-lg"
      >
        <div className="px-6 pb-4 flex flex-col gap-4 text-lg">
          {["Home", "Shop", "About", "Contact"].map((item) => (
            <NavLink
              key={item}
              to={`/${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-[#d7a86e] font-semibold"
                  : "hover:text-[#d7a86e]"
              }
            >
              {item}
            </NavLink>
          ))}
        </div>
      </motion.div>
    </header>
  );
}
