
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function NewArrivals() {
  const cats = [
    {
      title: "Gift Sets",
      img: "https://media.istockphoto.com/id/154958913/photo/two-afghan-women-wearing-their-burkha.jpg?s=1024x1024&w=is&k=20&c=cp1Lb7_ZvhD1YgccXRdHKqTGQ731qSqia7PffDVJg1Q=",
    },
    {
      title: "A Bride's Need",
      img: "https://media.istockphoto.com/id/499378095/photo/asian-woman.jpg?s=1024x1024&w=is&k=20&c=y1UgwdkVK_7E4NAetNhFJSP0TrveAF15OXQeFfGo-IQ=",
    },
    {
      title: "Hijabs",
      img: "https://media.istockphoto.com/id/610143072/photo/beautiful-russian-girl-in-traditional-clothes.jpg?s=1024x1024&w=is&k=20&c=55f_lORwel4IEiehcx6FGF_7rJ1BvEEuKIjPc3P4FOs=",
    },
    {
      title: "Prayer Collections",
      img: "https://media.istockphoto.com/id/1206614450/photo/burqa-traditional-womens-clothing-from-afghanistan-and-pakistan.jpg?s=1024x1024&w=is&k=20&c=A-qHcrRXDBltKFkwr8DL0SxDkcGDUyNCf_R1rhKgww8=",
    },
  ];

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // ←→ Track direction
  const intervalRef = useRef();

  useEffect(() => {
    startSlider();
    return () => clearInterval(intervalRef.current);
  }, []);

  const startSlider = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      handleNext();
    }, 3000);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + cats.length) % cats.length);
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % cats.length);
  };

  const gradientTextStyle = {
    background: "linear-gradient(90deg, #ffddb0, #fff5e4, #ffe0c7, #ffd2a0)",
    backgroundSize: "300% 300%",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animation: "gradientMove 6s ease infinite",
  };

  return (
    <section
      className="py-14 relative rounded-lg shadow-lg overflow-hidden bg-gradient-to-r from-[#3b2d2f] via-[#5a3c2a] to-[#7c4d36]"
      onMouseEnter={() => clearInterval(intervalRef.current)}
      onMouseLeave={startSlider}
    >
      <h3
        className="text-3xl md:text-4xl font-serif font-bold text-center mb-10 tracking-wide drop-shadow-lg"
        style={gradientTextStyle}
      >
        OUR NEW UPCOMINGS
      </h3>

      <div className="relative flex justify-center items-center overflow-hidden">
        {/* Left Arrow */}
        <button
          aria-label="Previous"
          onClick={handlePrev}
          className="absolute top-1/2 left-[-2rem] sm:left-0 transform -translate-y-1/2 
            bg-[#7c4d36] hover:bg-[#7c4d36] text-[white] hover:text-emerald-600 p-3 rounded-full 
            shadow-lg transition-all z-10"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Product Cards */}
        <div className="overflow-hidden w-full max-w-6xl px-4 md:px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ x: direction > 0 ? 100 : -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -100 : 100, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex gap-4 md:gap-6 w-max"
            >
              {cats.map((p, i) => (
                <motion.article
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 250 }}
                  key={i}
                  className="bg-white/10 mt-8  backdrop-blur-md border border-white/10 rounded-xl shadow-md p-4 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group max-w-[75vw] sm:max-w-[45%] md:max-w-[30%] lg:max-w-[22%] ml-[1px]"
                >
                  <div className="h-52 md:h-64 overflow-hidden rounded-lg">
                    <motion.img
                      whileHover={{ scale: 1.08 }}
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 rounded-md"
                    />
                  </div>
                  <h4 className="mt-4 font-semibold text-gray-900 text-base md:text-lg text-center">
                    {p.title}
                  </h4>
                  <div className="text-sm text-gray-800 mt-1 text-center">
                    ₹499
                  </div>
                  <div className="mt-4 flex justify-center gap-3">
                    <button className="text-md font-bold px-4 py-1.5 border rounded-lg hover:bg-gray-100 transition text-[#d7a86e]">
                      View
                    </button>
                    <button className="bg-[#d7a86e] text-white px-4 py-1.5 rounded-lg hover:bg-[#c1935f] transition">
                      Add to Cart
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Arrow */}
        <button
          aria-label="Next"
          onClick={handleNext}
          className="absolute top-1/2 right-[-2rem] sm:right-0 transform -translate-y-1/2 
           bg-[#7c4d36] hover:bg-[#7c4d36] text-[white] hover:text-emerald-600 p-3 rounded-full 
            shadow-lg transition-all z-10"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex justify-center mt-6 space-x-2">
        {cats.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === i
                ? "bg-emerald-400 scale-110"
                : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
      {/* Gradient animation keyframes */}
      <style>
        {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </section>
  );
}
