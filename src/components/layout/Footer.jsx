import { useEffect, useState } from "react";
import SocialIcons from "../../icons/SocialIcons";
import { motion } from "framer-motion";

export default function Footer() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const btn = document.querySelector(".back-to-top");
      if (window.scrollY > 300) {
        btn?.classList.add("show");
      } else {
        btn?.classList.remove("show");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const glowColors = ["#fff1e0", "#f4d7b0", "#ffd27f"];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-r from-[#d88e69] via-[#7a4c2f] to-[#d88961] text-white py-16 px-6 sm:px-10">
      {/* Floating Animated Gradient Background */}
      <motion.div
        className="absolute inset-0 -z-10"
        animate={{ rotate: [0, 45, 0] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#d88e69]/40 via-[#7a4c2f]/40 to-[#d88961]/40 animate-gradient-slow" />
      </motion.div>

      {/* Subtle Floating Light */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.05),transparent_70%)] pointer-events-none animate-pulse-slow" />

      {/* Animated Particles with Parallax */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => {
          const size = Math.random() * 6 + 4;
          const duration = 10 + Math.random() * 5;
          const xOffset = Math.random() * 30 - 15;
          const yOffset = Math.random() * 30 - 15;
          const color =
            glowColors[Math.floor(Math.random() * glowColors.length)];
          const parallaxY = (scrollY / 100) * (Math.random() * 10 - 5);
          const parallaxX = (scrollY / 100) * (Math.random() * 10 - 5);
          return (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                width: size,
                height: size,
                backgroundColor: color,
              }}
              animate={{
                x: [0 + parallaxX, xOffset + parallaxX, 0 + parallaxX],
                y: [0 + parallaxY, yOffset + parallaxY, 0 + parallaxY],
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
                delay: Math.random() * 5,
              }}
            />
          );
        })}
      </div>

      {/* Vertical Glow Streaks with Parallax */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => {
          const initialColor =
            glowColors[Math.floor(Math.random() * glowColors.length)];
          const nextColor =
            glowColors[Math.floor(Math.random() * glowColors.length)];
          const parallaxY = (scrollY / 100) * (Math.random() * 10 - 5);
          return (
            <motion.div
              key={i}
              className="absolute w-1 h-24 md:h-32 rounded-full blur-xl"
              style={{
                top: `${Math.random() * 80}%`,
                left: `${Math.random() * 100}%`,
                background: initialColor,
              }}
              animate={{
                y: [0 + parallaxY, -20 + parallaxY, 0 + parallaxY],
                opacity: [0.1, 0.4, 0.1],
                backgroundColor: [initialColor, nextColor, initialColor],
              }}
              transition={{
                duration: 6 + Math.random() * 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 3,
              }}
            />
          );
        })}
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-14">
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-4"
        >
          <img
            src="/src/assets/images/logo.png"
            alt="logo"
            className="w-28 mb-2 hover:scale-110 transition-transform duration-500 rounded-full shadow-md"
          />
          <p className="text-lg text-white/80 leading-relaxed">
            Crafted for those who embrace{" "}
            <span className="text-[#fff1e0] font-semibold">grace</span> and{" "}
            <span className="text-[#f4d7b0] font-semibold">elegance</span> in
            every detail.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h4 className="font-semibold text-2xl mb-4 text-[#fff1e0]">
            Customer Care
          </h4>
          <ul className="space-y-2 text-white/80 text-lg">
            {["Shipping", "Returns", "Support", "FAQ"].map((item, idx) => (
              <li
                key={idx}
                className="hover:text-[#f4d7b0] hover:translate-x-1 transition-all duration-300 cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Explore */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h4 className="font-semibold text-2xl mb-4 text-[#fff1e0]">
            Explore
          </h4>
          <ul className="space-y-2 text-white/80 text-lg">
            {["About Us", "Collections", "Blog", "Contact"].map((item, idx) => (
              <li
                key={idx}
                className="hover:text-[#f4d7b0] hover:translate-x-1 transition-all duration-300 cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Social */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center md:text-left"
        >
          <h4 className="font-semibold text-2xl mb-4 text-[#fff1e0]">
            Connect With Us
          </h4>
          <SocialIcons className="mt-6 flex justify-center md:justify-start space-x-4" />
          <p className="mt-4 text-white/70 text-base leading-relaxed">
            Stay inspired with our latest styles and stories.
          </p>
        </motion.div>
      </div>

      {/* Divider */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1 }}
        className="border-t border-white/20 mt-12 pt-6"
      />

      {/* Footer Bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="text-center text-sm text-white/70"
      >
        &copy; {new Date().getFullYear()}{" "}
        <span className="font-semibold text-[#fff1e0] tracking-wide">
          Designed with Love
        </span>{" "}
        — All Rights Reserved.
      </motion.div>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-50 bg-[#f4d7b0] hover:bg-[#fff1e0] text-[#3b2d2f] text-3xl p-3 rounded-full h-16 w-16 shadow-lg transition-all duration-500 opacity-0 pointer-events-none back-to-top hover:shadow-[#f4d7b0]/40"
        aria-label="Back to top"
      >
        ↑
      </button>

      <style>
        {`
          .back-to-top.show {
            opacity: 1 !important;
            pointer-events: auto;
            transform: scale(1);
          }
          @keyframes pulse-slow {
            0%,100% {opacity:0.05;}
            50% {opacity:0.1;}
          }
          .animate-pulse-slow {
            animation: pulse-slow 6s ease-in-out infinite;
          }
          @keyframes gradient-slow {
            0% {background-position:0% 50%;}
            50% {background-position:100% 50%;}
            100% {background-position:0% 50%;}
          }
          .animate-gradient-slow {
            background-size: 200% 200%;
            animation: gradient-slow 60s ease-in-out infinite;
          }
        `}
      </style>
    </footer>
  );
}
