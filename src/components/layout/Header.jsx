// import { Link,  useLocation } from "react-router-dom";
// import { FaShoppingCart, FaUser, FaBars, FaTimes } from "react-icons/fa";
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export default function Header() {
//   const [open, setOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const location = useLocation();

//     const navItems = [
//     { name: "Home", path: "/" },
//     { name: "Shop", path: "/shop" },
//     { name: "About Us", path: "/about_us" },
//     { name: "Contact Us", path: "/contact" },
//   ];


//   return (
//     <header
//       className={`fixed w-full top-0 z-50 transition-all duration-300 ${
//         scrolled
//           ? "bg-white/90 backdrop-blur-md shadow-md"
//           : "bg-gradient-to-r from-[#d88e69] via-[#7a4c2f] to-[#d88961]"
//       }`}
//     >
//       <div className="container mx-auto px-4 py-4 flex justify-between items-center text-white md:text-gray-800">
//         {/* Logo */}
//         {/* <Link to="/" className="flex items-center">
//           <img
//             src="/src/assets/images/logo.png"
//             alt="Logo"
//             className="w-24 sm:w-28 rounded-full transition-transform duration-300 hover:scale-105 shadow-lg"
//             onError={(e) =>
//               (e.currentTarget.style.display = "none")
//             } // Hide if not found
//           />
//         </Link> */}

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex gap-8 text-[20px] font-bold items-center">
//           {["Home", "Shop", "About Us", "Contact Us"].map((item) => (
//             <NavLink
//               key={item}
//               to={`/${item.toLowerCase()}`}
//               className={({ isActive }) =>
//                 `relative tracking-wide transition-all duration-300 ${
//                   isActive
//                     ? "text-transparent bg-clip-text bg-gradient-to-r from-[#d7a86e] to-[#c49a6c]"
//                     : "hover:text-[#d7a86e]"
//                 }`
//               }
//             >
//               {item}
//               {/* Animated underline */}
//               <motion.span
//                 layoutId={item} // Separate underline for each item
//                 className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-[#d7a86e] to-[#c49a6c]"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 exit={{ opacity: 0 }}
//                 transition={{ duration: 0.3 }}
//               />
//             </NavLink>
//           ))}
//         </nav>

//         {/* Icons */}
//         <div className="flex gap-5 items-center text-xl text-gray-800 md:text-gray-800">
//           <FaUser className="cursor-pointer hover:text-[#d7a86e] transition duration-300" />
//           <FaShoppingCart className="cursor-pointer hover:text-[#d7a86e] transition duration-300" />

//           {/* Mobile Toggle */}
//           <button
//             className="md:hidden text-2xl text-gray-800 focus:outline-none"
//             onClick={() => setOpen((o) => !o)}
//             aria-label="Toggle menu"
//           >
//             {open ? <FaTimes /> : <FaBars />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.3 }}
//             className="md:hidden overflow-hidden bg-gradient-to-b from-[#3b2d2f] to-[#5a3c2a] text-white shadow-lg"
//           >
//             <div className="px-6 pb-4 flex flex-col gap-4 text-lg pt-4">
//               {["Home", "Shop", "About", "Contact"].map((item) => (
//                 <NavLink
//                   key={item}
//                   to={`/${item.toLowerCase()}`}
//                   onClick={() => setOpen(false)}
//                   className={({ isActive }) =>
//                     `transition-colors duration-300 ${
//                       isActive
//                         ? "text-[#d7a86e] font-semibold"
//                         : "hover:text-[#d7a86e]"
//                     }`
//                   }
//                 >
//                   {item}
//                 </NavLink>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </header>
//   );
// }





import { Link, useLocation } from "react-router-dom";
import { FaShoppingCart, FaUser, FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "About Us", path: "/about_us" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md"
          : "bg-gradient-to-r from-[#d88e69] via-[#7a4c2f] to-[#d88961]"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center text-white md:text-gray-800">
        {/* Logo (commented in your version) */}
        {/* <Link to="/" className="flex items-center">
          <img
            src="/src/assets/images/logo.png"
            alt="Logo"
            className="w-24 sm:w-28 rounded-full transition-transform duration-300 hover:scale-105 shadow-lg"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        </Link> */}

        {/* Desktop Navigation (updated to use useLocation) */}
        <nav className="hidden md:flex gap-8 text-[20px] font-bold items-center">
          {navItems.map(({ name, path }) => {
            const active = location.pathname === path;
            return (
              <div key={name} className="relative">
                <Link
                  to={path}
                  className={`tracking-wide transition-all duration-300 ${
                    active
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-[#d7a86e] to-[#c49a6c]"
                      : "hover:text-[#d7a86e]"
                  }`}
                >
                  {name}
                </Link>
                {active && (
                  <motion.span
                    layoutId="underline"
                    className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-[#d7a86e] to-[#c49a6c]"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>
            );
          })}
        </nav>

        {/* Icons */}
        <div className="flex gap-5 items-center text-xl text-gray-800 md:text-gray-800">
          <FaUser className="cursor-pointer hover:text-[#d7a86e] transition duration-300" />
          <FaShoppingCart className="cursor-pointer hover:text-[#d7a86e] transition duration-300" />

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-2xl text-gray-800 focus:outline-none"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-gradient-to-b from-[#3b2d2f] to-[#5a3c2a] text-white shadow-lg"
          >
            <div className="px-6 pb-4 flex flex-col gap-4 text-lg pt-4">
              {navItems.map(({ name, path }) => {
                const active = location.pathname === path;
                return (
                  <Link
                    key={name}
                    to={path}
                    onClick={() => setOpen(false)}
                    className={`transition-colors duration-300 ${
                      active
                        ? "text-[#d7a86e] font-semibold"
                        : "hover:text-[#d7a86e]"
                    }`}
                  >
                    {name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
