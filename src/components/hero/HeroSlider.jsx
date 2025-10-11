// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const slides = [
//   {
//     id: 1,
//     title: "Grace in Every Layer",
//     subtitle: "Embrace timeless modest fashion with effortless charm.",
//     image:
//       "https://images.pexels.com/photos/9919901/pexels-photo-9919901.jpeg?auto=compress&cs=tinysrgb&w=1200",
//   },
//   {
//     id: 2,
//     title: "Redefining Elegance",
//     subtitle: "Where comfort meets couture — crafted for modern women.",
//     image:
//       "https://images.pexels.com/photos/4646233/pexels-photo-4646233.jpeg?auto=compress&cs=tinysrgb&w=1200",
//   },
//   {
//     id: 3,
//     title: "Drape Yourself in Luxury",
//     subtitle: "Explore our latest arrivals and let your style speak softly.",
//     image:
//       "https://images.pexels.com/photos/14264360/pexels-photo-14264360.jpeg?auto=compress&cs=tinysrgb&w=1200",
//   },
// ];

// export default function HeroSlider() {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
//     return () => clearInterval(t);
//   }, []);

//   return (
//     <section className="relative overflow-hidden pt-[55px]">
//       <div className="relative h-[520px] md:h-[560px] lg:h-[600px] flex items-center justify-center">
//         {/* Background Image */}
//         <img
//           src={slides[index].image}
//           alt="hero background"
//           className="absolute inset-0 w-full h-full object-cover brightness-75 transition-all duration-700"
//         />

//         {/* Warm Overlay Gradient — matches header colors */}
//         <div className="absolute inset-0 bg-gradient-to-r from-[#3b2d2f]/70 via-[#5a3c2a]/50 to-transparent"></div>

//         <AnimatePresence initial={false} mode="wait">
//           <motion.div
//             key={slides[index].id}
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             exit={{ opacity: 0, x: -50 }}
//             transition={{ duration: 0.8 }}
//             className="relative z-10 container mx-auto px-6 flex flex-col md:flex-row items-center gap-8"
//           >
//             <div className="md:w-1/2 text-white">
//               <h2 className="text-4xl md:text-6xl font-serif tracking-wide mb-4 drop-shadow-lg">
//                 {slides[index].title}
//               </h2>
//               <p className="mb-6 max-w-xl text-white/90 leading-relaxed drop-shadow-md">
//                 {slides[index].subtitle}
//               </p>
//               <div className="flex gap-3">
//                 <button className="bg-[#d7a86e] hover:bg-[#c49a6c] text-white px-5 py-2 rounded shadow transition">
//                   Shop Now
//                 </button>
//                 <button className="border border-white px-5 py-2 rounded text-white hover:bg-white/10 transition">
//                   Explore
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       {/* Slide Indicators */}
//       <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
//         {slides.map((s, i) => (
//           <button
//             key={s.id}
//             onClick={() => setIndex(i)}
//             className={`w-3 h-3 rounded-full transition-all duration-300 ${
//               i === index ?   "bg-emerald-400 scale-110"
//                 : "bg-white/40 hover:bg-white/60"
//             }`}
//             aria-label={`go to slide ${i + 1}`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }


// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const slides = [
//   {
//     id: 1,
//     title: "Grace in Every Layer",
//     subtitle: "Embrace timeless modest fashion with effortless charm.",
//     image:
//       "https://images.pexels.com/photos/9919901/pexels-photo-9919901.jpeg?auto=compress&cs=tinysrgb&w=1200",
//   },
//   {
//     id: 2,
//     title: "Redefining Elegance",
//     subtitle: "Where comfort meets couture — crafted for modern women.",
//     image:
//       "https://images.pexels.com/photos/4646233/pexels-photo-4646233.jpeg?auto=compress&cs=tinysrgb&w=1200",
//   },
//   {
//     id: 3,
//     title: "Drape Yourself in Luxury",
//     subtitle: "Explore our latest arrivals and let your style speak softly.",
//     image:
//       "https://images.pexels.com/photos/14264360/pexels-photo-14264360.jpeg?auto=compress&cs=tinysrgb&w=1200",
//   },
// ];

// export default function HeroSlider() {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
//     return () => clearInterval(t);
//   }, []);

//   return (
//     <section className="relative overflow-hidden pt-[55px]">
//       <div className="relative h-[500px] sm:h-[520px] md:h-[560px] lg:h-[600px] flex items-center justify-center">
//         {/* Background Image */}
//         <img
//           src={slides[index].image}
//           alt="hero background"
//           className="absolute inset-0 w-full h-full object-cover brightness-75 transition-all duration-700"
//         />

//         {/* Warm Overlay Gradient */}
//         <div className="absolute inset-0 bg-gradient-to-r from-[#3b2d2f]/70 via-[#5a3c2a]/50 to-transparent" />

//         <AnimatePresence initial={false} mode="wait">
//           <motion.div
//             key={slides[index].id}
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             exit={{ opacity: 0, x: -50 }}
//             transition={{ duration: 0.8 }}
//             className="relative z-10 container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left"
//           >
//             <div className="w-full md:w-1/2 text-white">
//               <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif tracking-wide mb-4 drop-shadow-lg leading-tight">
//                 {slides[index].title}
//               </h2>
//               <p className="mb-6 max-w-xl mx-auto md:mx-0 text-white/90 text-sm sm:text-base md:text-lg leading-relaxed drop-shadow-md">
//                 {slides[index].subtitle}
//               </p>
//               <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3">
//                 <button className="bg-[#d7a86e] hover:bg-[#c49a6c] text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded shadow transition text-sm sm:text-base">
//                   Shop Now
//                 </button>
//                 <button className="border border-white px-5 py-2 sm:px-6 sm:py-2.5 rounded text-white hover:bg-white/10 transition text-sm sm:text-base">
//                   Explore
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         </AnimatePresence>
//       </div>

//       {/* Slide Indicators */}
//       <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
//         {slides.map((s, i) => (
//           <button
//             key={s.id}
//             onClick={() => setIndex(i)}
//             className={`w-3 h-3 rounded-full transition-all duration-300 ${
//               i === index
//                 ? "bg-emerald-400 scale-110"
//                 : "bg-white/40 hover:bg-white/60"
//             }`}
//             aria-label={`go to slide ${i + 1}`}
//           />
//         ))}
//       </div>
//     </section>
//   );
// }


import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "Grace in Every Layer",
    subtitle: "Embrace timeless modest fashion with effortless charm.",
    image:
      "https://images.pexels.com/photos/9919901/pexels-photo-9919901.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 2,
    title: "Redefining Elegance",
    subtitle: "Where comfort meets couture — crafted for modern women.",
    image:
      "https://images.pexels.com/photos/4646233/pexels-photo-4646233.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  {
    id: 3,
    title: "Drape Yourself in Luxury",
    subtitle: "Explore our latest arrivals and let your style speak softly.",
    image:
      "https://images.pexels.com/photos/14264360/pexels-photo-14264360.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative overflow-hidden pt-[55px]">
      <div className="relative h-[500px] sm:h-[520px] md:h-[560px] lg:h-[600px] flex items-center justify-center">
        {/* Background Image */}
        <img
          src={slides[index].image}
          alt="hero background"
          className="absolute inset-0 w-full h-full object-cover brightness-75 transition-all duration-700"
        />

        {/* Warm Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#3b2d2f]/70 via-[#5a3c2a]/50 to-transparent" />

        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={slides[index].id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-6 md:gap-8 text-center md:text-left"
          >
            <div className="w-full md:w-1/2 text-white">
              <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-serif tracking-wide mb-4 drop-shadow-lg leading-tight">
                {slides[index].title}
              </h2>
              <p className="mb-6 max-w-sm sm:max-w-md md:max-w-xl mx-auto md:mx-0 text-white/90 text-sm sm:text-base md:text-lg leading-relaxed drop-shadow-md">
                {slides[index].subtitle}
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-2 sm:gap-3">
                <button className="bg-[#d7a86e] hover:bg-[#c49a6c] text-white px-5 py-2 sm:px-6 sm:py-2.5 rounded shadow transition text-sm sm:text-base">
                  Shop Now
                </button>
                <button className="border border-white px-5 py-2 sm:px-6 sm:py-2.5 rounded text-white hover:bg-white/10 transition text-sm sm:text-base">
                  Explore
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
              i === index
                ? "bg-emerald-400 scale-110"
                : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
