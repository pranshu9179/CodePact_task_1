import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function InstagramFeed() {
  const ref = useRef(null);

  // Fix offset to ensure scroll progress covers entire section
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Animate height from 0% to 100% as user scrolls
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const steps = [
    {
      id: 1,
      title: "You See Our Post ✨",
      text: "You're scrolling through your feed when—bam!—a gorgeous hijab pic steals your heart.",
      img: "https://images.pexels.com/photos/11209760/pexels-photo-11209760.jpeg",
      bg: "bg-pink-100",
    },
    {
      id: 2,
      title: "You Double-Tap ❤️",
      text: "Love at first sight? We knew it! You can’t resist liking our post.",
      img: "https://images.pexels.com/photos/8955868/pexels-photo-8955868.jpeg",
      bg: "bg-rose-100",
    },
    {
      id: 3,
      title: "You Place an Order 🛍️",
      text: "You slide into our DMs, and voilà—you’re just a delivery away from a beautiful hijab.",
      img: "https://images.pexels.com/photos/11209760/pexels-photo-11209760.jpeg",
      bg: "bg-yellow-100",
    },
    {
      id: 4,
      title: "Your Order Arrives 📦",
      text: "You’re unboxing your new favorite look—and you’re in love!",
      img: "https://images.pexels.com/photos/30077116/pexels-photo-30077116.jpeg",
      bg: "bg-fuchsia-100",
    },
  ];

  return (
    <section
      ref={ref}
      className="relative py-20 mt-12 mb-12 bg-gradient-to-b from-rose-100 to-amber-100"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          Instagram Made Easy: Reel, Like, DM, Hijab
        </motion.h2>

        <div className="relative">
          {/* Smooth animated vertical line */}
          <motion.div
            style={{ height }}
            initial={{ height: "0%" }}
            transition={{
              type: "spring",
              stiffness: 40,
              damping: 15,
              mass: 0.4,
            }}
            className="absolute top-24 md:top-36 left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-pink-400 via-rose-300 to-amber-400 hidden md:block rounded-full origin-top shadow-md"
          />

          <div className="space-y-20">
            {steps.map((step, index) => {
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  } gap-10 relative`}
                >
                  {/* Image */}
                  <div
                    className={`w-full md:w-1/2 rounded-2xl shadow-xl overflow-hidden ${step.bg}`}
                  >
                    <motion.img
                      src={step.img}
                      alt={step.title}
                      className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
                      whileHover={{ scale: 1.05 }}
                    />
                  </div>

                  {/* Text */}
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full md:w-1/2 text-center md:text-left"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{step.text}</p>
                  </motion.div>

                  {/* Step marker with emoji + number */}
                  <div className="md:block absolute left-1/2 transform -translate-x-1/2 bg-white border-4 border-pink-400 w-10 h-10 rounded-full flex items-center justify-center shadow-lg ring-2 ring-pink-300 text-pink-500 font-semibold text-sm">
                    <span className="text-base ml-3">{step.id}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-24"
        >
          <h3 className="text-2xl font-semibold mb-4">Find Us on Instagram</h3>
          <a
            href="#"
            className="inline-block bg-black text-white px-6 py-3 rounded-full font-medium tracking-wider hover:bg-pink-600 transition-all duration-300"
          >
            Click here
          </a>
        </motion.div>
      </div>
    </section>
  );
}
