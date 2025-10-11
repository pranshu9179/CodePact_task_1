// // // const reviews = [
// // //   { name: "Ayesha", text: "Worth the price! Lovely fabric and fast shipping." },
// // //   { name: "Zainab", text: "Excellent service and quality. Highly recommend." },
// // //   { name: "Sana", text: "Beautiful finish and color as shown." },
// // // ];

// // // export default function Testimonials() {
// // //   return (
// // //     <section className="py-10">
// // //       <h3 className="text-xl font-semibold text-center mb-6">
// // //         What Our Customers Love About Us
// // //       </h3>
// // //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// // //         {reviews.map((r, idx) => (
// // //           <div key={idx} className="bg-white p-6 rounded shadow">
// // //             <div className="text-3xl text-brand-600 mb-3">“</div>
// // //             <p className="text-sm text-gray-700">{r.text}</p>
// // //             <div className="mt-4 font-semibold">{r.name}</div>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // import { useState } from "react";
// // import { ChevronLeft, ChevronRight } from "lucide-react";

// // const reviews = [
// //   {
// //     name: "Sana",
// //     role: "Customer",
// //     text: "Kal hi product received ho gya but review aj de rhi hun. Best quality pehle bhi kiya tha order. Iss bar 5 piece crinkle cotton and muna satin.",
// //     title: "Best quality of all!",
// //     image: "https://i.ibb.co/WfvkX3S/review1.jpg", // replace with your own
// //     rating: 5,
// //   },
// //   {
// //     name: "Tehreen",
// //     role: "Influencer",
// //     text: "Just received my hijabs today, and I’m absolutely in love! Quality is top-notch — soft, comfortable, and luxurious. Highly recommend!",
// //     title: "Everything Perfect!",
// //     image: "https://i.ibb.co/4VY2MZg/review2.jpg",
// //     rating: 5,
// //   },
// //   {
// //     name: "Aisha",
// //     role: "Customer",
// //     text: "Assalam Walekum. Thank you for these amazing hijabs. May Allah bless you with immense success. Loads of love.",
// //     title: "Gratitude!",
// //     image: "https://i.ibb.co/Yj4VykX/review3.jpg",
// //     rating: 5,
// //   },
// // ];

// // export default function Testimonials() {
// //   const [index, setIndex] = useState(0);
// //   const current = reviews[index];

// //   const handlePrev = () => setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
// //   const handleNext = () => setIndex((prev) => (prev + 1) % reviews.length);

// //   return (
// //     <section className="py-16 bg-white px-4 text-center">
// //       {/* Heading */}
// //       <h2 className="text-3xl md:text-4xl font-bold font-serif text-gray-800">
// //         What Our Customers Love About Us!
// //       </h2>
// //       <p className="text-lg text-gray-500 mt-2">
// //         Real stories, words, and genuine gratitude from our valued customers
// //       </p>

// //       {/* Review Card */}
// //       <div className="relative mt-12 max-w-4xl mx-auto px-4">
// //         <div className="bg-white shadow-xl rounded-xl p-8 md:p-10 transition-all duration-500 ease-in-out">
// //           <div className="text-4xl text-green-400 leading-none">“</div>

// //           {/* Image */}
// //           <img
// //             src={current.image}
// //             alt={current.name}
// //             className="w-24 h-24 mx-auto rounded-full object-cover border-4 border-white shadow-md mt-4"
// //           />

// //           {/* Title */}
// //           <h3 className="text-xl font-semibold mt-4">{current.title}</h3>

// //           {/* Text */}
// //           <p className="mt-4 text-gray-700 text-sm leading-relaxed">
// //             {current.text}
// //           </p>

// //           {/* Name */}
// //           <div className="mt-6 font-semibold text-base text-gray-900">
// //             {current.name}
// //           </div>
// //           <div className="text-sm text-gray-500">{current.role}</div>

// //           {/* Stars */}
// //           <div className="flex justify-center mt-2 text-yellow-400">
// //             {Array.from({ length: current.rating }).map((_, i) => (
// //               <span key={i}>★</span>
// //             ))}
// //           </div>

// //           {/* Bottom quote mark */}
// //           <div className="text-4xl text-green-400 mt-4">”</div>
// //         </div>

// //         {/* Arrows */}
// //         <button
// //           onClick={handlePrev}
// //           className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-gray-100 hover:bg-gray-200 p-2 rounded-full shadow transition"
// //         >
// //           <ChevronLeft className="w-5 h-5" />
// //         </button>

// //         <button
// //           onClick={handleNext}
// //           className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-gray-100 hover:bg-gray-200 p-2 rounded-full shadow transition"
// //         >
// //           <ChevronRight className="w-5 h-5" />
// //         </button>
// //       </div>
// //     </section>
// //   );
// // }

// // import { useState } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { ChevronLeft, ChevronRight } from "lucide-react";

// // const reviews = [
// //   {
// //     name: "Sana",
// //     role: "Customer",
// //     text: "Kal hi product received ho gya but review aj de rhi hun. Best quality pehle bhi kiya tha order. Iss bar 5 piece crinkle cotton and muna satin.",
// //     title: "Best quality of all!",
// //     image: "https://i.ibb.co/WfvkX3S/review1.jpg",
// //     rating: 5,
// //   },
// //   {
// //     name: "Tehreen",
// //     role: "Influencer",
// //     text: "Just received my hijabs today, and I’m absolutely in love! Quality is top-notch — soft, comfortable, and luxurious. Highly recommend!",
// //     title: "Everything Perfect!",
// //     image: "https://i.ibb.co/4VY2MZg/review2.jpg",
// //     rating: 5,
// //   },
// //   {
// //     name: "Aisha",
// //     role: "Customer",
// //     text: "Assalam Walekum. Thank you for these amazing hijabs. May Allah bless you with immense success. Loads of love.",
// //     title: "Gratitude!",
// //     image: "https://i.ibb.co/Yj4VykX/review3.jpg",
// //     rating: 5,
// //   },
// // ];

// // export default function Testimonials() {
// //   const [index, setIndex] = useState(0);
// //   const current = reviews[index];

// //   const handlePrev = () =>
// //     setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
// //   const handleNext = () => setIndex((prev) => (prev + 1) % reviews.length);

// //   return (
// //     <section className="py-16 bg-gradient-to-r from-[#f3f6f8] via-[#e8edea] to-[#f3f6f8] px-4">
// //       <div className="max-w-6xl mx-auto text-center">
// //         <h2 className="text-4xl font-serif font-bold text-gray-900">
// //           What Our Customers Love About Us!
// //         </h2>
// //         <p className="text-gray-600 mt-2 mb-12 text-lg">
// //           Real stories, words, and genuine gratitude from our valued customers
// //         </p>

// //         <div className="relative max-w-3xl mx-auto">
// //           {/* AnimatePresence to animate slide changes */}
// //           <AnimatePresence mode="wait" initial={false}>
// //             <motion.div
// //               key={index}
// //               initial={{ opacity: 0, x: 50 }}
// //               animate={{ opacity: 1, x: 0 }}
// //               exit={{ opacity: 0, x: -50 }}
// //               transition={{ duration: 0.6, ease: "easeInOut" }}
// //               className="bg-white rounded-2xl p-10 shadow-xl"
// //             >
// //               <div className="text-green-500 text-6xl leading-none">“</div>

// //               <img
// //                 src={current.image}
// //                 alt={current.name}
// //                 className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-white shadow-md -mt-16 mb-6"
// //               />

// //               <h3 className="text-2xl font-semibold">{current.title}</h3>

// //               <p className="text-gray-700 mt-4 text-base leading-relaxed">
// //                 {current.text}
// //               </p>

// //               <div className="mt-6 font-semibold text-lg text-gray-900">
// //                 {current.name}
// //               </div>
// //               <div className="text-sm text-gray-500">{current.role}</div>

// //               <div className="flex justify-center mt-2 text-yellow-400 text-xl">
// //                 {Array(current.rating)
// //                   .fill(0)
// //                   .map((_, i) => (
// //                     <span key={i}>★</span>
// //                   ))}
// //               </div>

// //               <div className="text-green-500 text-6xl mt-6 leading-none">”</div>
// //             </motion.div>
// //           </AnimatePresence>

// //           {/* Navigation Buttons */}
// //           <button
// //             aria-label="Previous"
// //             onClick={handlePrev}
// //             className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition"
// //           >
// //             <ChevronLeft className="w-6 h-6 text-gray-700" />
// //           </button>
// //           <button
// //             aria-label="Next"
// //             onClick={handleNext}
// //             className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition"
// //           >
// //             <ChevronRight className="w-6 h-6 text-gray-700" />
// //           </button>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // import { useState } from "react";
// // import { motion, AnimatePresence } from "framer-motion";
// // import { ChevronLeft, ChevronRight } from "lucide-react";

// // const reviews = [
// //   {
// //     name: "Sana",
// //     role: "Customer",
// //     text: "Kal hi product received ho gya but review aj de rhi hun. Best quality pehle bhi kiya tha order. Iss bar 5 piece crinkle cotton and muna satin.",
// //     title: "Best quality of all!",
// //     image: "https://i.ibb.co/WfvkX3S/review1.jpg",
// //     rating: 5,
// //   },
// //   {
// //     name: "Tehreen",
// //     role: "Influencer",
// //     text: "Just received my hijabs today, and I’m absolutely in love! Quality is top-notch — soft, comfortable, and luxurious. Highly recommend!",
// //     title: "Everything Perfect!",
// //     image: "https://i.ibb.co/4VY2MZg/review2.jpg",
// //     rating: 5,
// //   },
// //   {
// //     name: "Aisha",
// //     role: "Customer",
// //     text: "Assalam Walekum. Thank you for these amazing hijabs. May Allah bless you with immense success. Loads of love.",
// //     title: "Gratitude!",
// //     image: "https://i.ibb.co/Yj4VykX/review3.jpg",
// //     rating: 5,
// //   },
// // ];

// // export default function Testimonials() {
// //   const [index, setIndex] = useState(0);
// //   const current = reviews[index];

// //   const handlePrev = () =>
// //     setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
// //   const handleNext = () => setIndex((prev) => (prev + 1) % reviews.length);

// //   return (
// //     <section className="py-20 px-4 bg-gradient-to-r from-[#faf3ea] via-[#f7ede8] to-[#f0eae3] font-sans">
// //       <div className="max-w-6xl mx-auto text-center">
// //         <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-2 leading-tight">
// //           What Our Customers Love About Us!
// //         </h2>
// //         <p className="text-gray-600 text-lg md:text-xl mb-12 font-light">
// //           Real stories, words, and genuine gratitude from our valued customers
// //         </p>

// //         <div className="relative max-w-3xl mx-auto">
// //           <AnimatePresence mode="wait" initial={false}>
// //             <motion.div
// //               key={index}
// //               initial={{ opacity: 0, x: 50 }}
// //               animate={{ opacity: 1, x: 0 }}
// //               exit={{ opacity: 0, x: -50 }}
// //               transition={{ duration: 0.6, ease: "easeInOut" }}
// //               className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl border border-gray-100"
// //             >
// //               <div className="text-4xl md:text-5xl text-emerald-400 mb-4">“</div>

// //               <img
// //                 src={current.image}
// //                 alt={current.name}
// //                 className="w-24 h-24 md:w-28 md:h-28 rounded-full mx-auto object-cover border-4 border-white shadow-md -mt-14 mb-4"
// //               />

// //               <h3 className="text-xl md:text-2xl font-semibold font-serif text-gray-800">
// //                 {current.title}
// //               </h3>

// //               <p className="text-gray-700 mt-4 text-base md:text-lg leading-relaxed font-light">
// //                 {current.text}
// //               </p>

// //               <div className="mt-6 font-semibold text-lg text-gray-900">
// //                 {current.name}
// //               </div>
// //               <div className="text-sm text-gray-500">{current.role}</div>

// //               <div className="flex justify-center mt-2 text-yellow-400 text-xl">
// //                 {Array(current.rating)
// //                   .fill(0)
// //                   .map((_, i) => (
// //                     <span key={i}>★</span>
// //                   ))}
// //               </div>

// //               <div className="text-4xl md:text-5xl text-emerald-400 mt-6 leading-none">”</div>
// //             </motion.div>
// //           </AnimatePresence>

// //           {/* Navigation Buttons */}
// //           <button
// //             aria-label="Previous"
// //             onClick={handlePrev}
// //             className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white hover:bg-emerald-50 text-gray-700 hover:text-emerald-500 p-3 rounded-full shadow-md transition-all"
// //           >
// //             <ChevronLeft className="w-5 h-5" />
// //           </button>
// //           <button
// //             aria-label="Next"
// //             onClick={handleNext}
// //             className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white hover:bg-emerald-50 text-gray-700 hover:text-emerald-500 p-3 rounded-full shadow-md transition-all"
// //           >
// //             <ChevronRight className="w-5 h-5" />
// //           </button>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const reviews = [
//   {
//     name: "Sana",
//     role: "Customer",
//     text: "Kal hi product received ho gya but review aj de rhi hun. Best quality pehle bhi kiya tha order. Iss bar 5 piece crinkle cotton and muna satin.",
//     title: "Best quality of all!",
//     image: "https://i.ibb.co/WfvkX3S/review1.jpg",
//     rating: 5,
//   },
//   {
//     name: "Tehreen",
//     role: "Influencer",
//     text: "Just received my hijabs today, and I’m absolutely in love! Quality is top-notch — soft, comfortable, and luxurious. Highly recommend!",
//     title: "Everything Perfect!",
//     image: "https://i.ibb.co/4VY2MZg/review2.jpg",
//     rating: 5,
//   },
//   {
//     name: "Aisha",
//     role: "Customer",
//     text: "Assalam Walekum. Thank you for these amazing hijabs. May Allah bless you with immense success. Loads of love.",
//     title: "Gratitude!",
//     image: "https://i.ibb.co/Yj4VykX/review3.jpg",
//     rating: 5,
//   },
// ];

// export default function Testimonials() {
//   const [index, setIndex] = useState(0);
//   const current = reviews[index];

//   const handlePrev = () =>
//     setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
//   const handleNext = () => setIndex((prev) => (prev + 1) % reviews.length);

//   return (
//     <section className="py-20 px-4 bg-gradient-to-r from-[#2e1d1a] via-[#4b2e28] to-[#6d4033] font-sans text-white">
//       <div className="max-w-6xl mx-auto text-center">
//         <h2 className="text-4xl md:text-5xl font-serif font-bold mb-3 leading-tight">
//           What Our Customers Love About Us!
//         </h2>
//         <p className="text-white/80 text-lg md:text-xl mb-12 font-light">
//           Real stories, kind words & genuine gratitude from our customers
//         </p>

//         <div className="relative max-w-3xl mx-auto">
//           {/* Animated Testimonial Card */}
//           <AnimatePresence mode="wait" initial={false}>
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, scale: 0.95, x: 50 }}
//               animate={{ opacity: 1, scale: 1, x: 0 }}
//               exit={{ opacity: 0, scale: 0.95, x: -50 }}
//               transition={{ duration: 0.6, ease: "easeInOut" }}
//               className="rounded-3xl p-8 md:p-10 shadow-2xl border border-white/10 bg-gradient-to-br from-[#fdf9f5]/80 to-[#f2e7db]/90 text-gray-800"
//             >
//               <div className="text-4xl md:text-5xl text-emerald-400 mb-4">“</div>

//               <img
//                 src={current.image}
//                 alt={current.name}
//                 className="w-24 h-24 md:w-28 md:h-28 rounded-full mx-auto object-cover border-4 border-white shadow-md -mt-14 mb-4"
//               />

//               <h3 className="text-xl md:text-2xl font-semibold font-serif text-gray-900">
//                 {current.title}
//               </h3>

//               <p className="text-gray-700 mt-4 text-base md:text-lg leading-relaxed font-light">
//                 {current.text}
//               </p>

//               <div className="mt-6 font-semibold text-lg text-gray-900">
//                 {current.name}
//               </div>
//               <div className="text-sm text-gray-500">{current.role}</div>

//               <div className="flex justify-center mt-2 text-yellow-400 text-xl">
//                 {Array(current.rating)
//                   .fill(0)
//                   .map((_, i) => (
//                     <span key={i}>★</span>
//                   ))}
//               </div>

//               <div className="text-4xl md:text-5xl text-emerald-400 mt-6 leading-none">”</div>
//             </motion.div>
//           </AnimatePresence>

//           {/* Navigation Buttons */}
//           <button
//             aria-label="Previous"
//             onClick={handlePrev}
//             className="absolute top-1/2 left-[-2rem] sm:left-0 transform -translate-y-1/2 bg-white/90 hover:bg-emerald-100 text-gray-700 hover:text-emerald-600 p-3 rounded-full shadow-lg transition-all"
//           >
//             <ChevronLeft className="w-5 h-5" />
//           </button>
//           <button
//             aria-label="Next"
//             onClick={handleNext}
//             className="absolute top-1/2 right-[-2rem] sm:right-0 transform -translate-y-1/2 bg-white/90 hover:bg-emerald-100 text-gray-700 hover:text-emerald-600 p-3 rounded-full shadow-lg transition-all"
//           >
//             <ChevronRight className="w-5 h-5" />
//           </button>

//           {/* Dot Indicators */}
//           <div className="flex justify-center mt-6 space-x-2">
//             {reviews.map((_, i) => (
//               <button
//                 key={i}
//                 onClick={() => setIndex(i)}
//                 className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                   index === i
//                     ? "bg-emerald-500 scale-110"
//                     : "bg-white/50 hover:bg-white/70"
//                 }`}
//                 aria-label={`Go to testimonial ${i + 1}`}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Sana",
    role: "Customer",
    text: "Kal hi product received ho gya but review aj de rhi hun. Best quality pehle bhi kiya tha order. Iss bar 5 piece crinkle cotton and muna satin.",
    title: "Best quality of all!",
    image: "https://i.ibb.co/WfvkX3S/review1.jpg",
    rating: 5,
  },
  {
    name: "Tehreen",
    role: "Influencer",
    text: "Just received my hijabs today, and I’m absolutely in love! Quality is top-notch — soft, comfortable, and luxurious. Highly recommend!",
    title: "Everything Perfect!",
    image: "https://i.ibb.co/4VY2MZg/review2.jpg",
    rating: 5,
  },
  {
    name: "Aisha",
    role: "Customer",
    text: "Assalam Walekum. Thank you for these amazing hijabs. May Allah bless you with immense success. Loads of love.",
    title: "Gratitude!",
    image: "https://i.ibb.co/Yj4VykX/review3.jpg",
    rating: 5,
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = reviews[index];
  const [direction, setDirection] = useState(0); // ➕ Track animation direction

  const handlePrev = () => {
    setDirection(-1); // ➖ Animate from left
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setDirection(1); // ➕ Animate from right
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section className="py-8 rounded-lg bg-gradient-to-r from-[#3b2d2f] via-[#5a3c2a] to-[#7c4d36] font-sans mb-12 text-white">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-3 leading-tight">
          What Our Customers Love About Us!
        </h2>
        <p className="text-white/80 text-lg md:text-xl mb-8 font-light">
          Real stories, kind words & genuine gratitude from our customers
        </p>

        <div className="relative max-w-3xl mx-auto">
          {/* Animated Testimonial Card */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, x: direction > 0 ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -50 : 50 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="rounded-3xl p-8 md:p-10 shadow-2xl border border-white/10 
              bg-gradient-to-br from-[#5a3c2a]/90 via-[#7c4d36]/90 to-[#3b2d2f]/90 
              backdrop-blur-sm text-white"
            >
              <div className="text-4xl md:text-5xl text-emerald-400 mb-4">
                “
              </div>

              <img
                src={current.image}
                alt={current.name}
                className="w-24 h-24 md:w-28 md:h-28 rounded-full mx-auto object-cover border-4 border-[#3b2d2f] shadow-md -mt-14 mb-4"
              />

              <h3 className="text-xl md:text-2xl font-semibold font-serif text-white">
                {current.title}
              </h3>

              <p className="text-white/90 mt-4 text-base md:text-lg leading-relaxed font-light">
                {current.text}
              </p>

              <div className="mt-6 font-semibold text-lg text-white">
                {current.name}
              </div>
              <div className="text-sm text-white/70">{current.role}</div>

              <div className="flex justify-center mt-2 text-yellow-400 text-xl">
                {Array(current.rating)
                  .fill(0)
                  .map((_, i) => (
                    <span key={i}>★</span>
                  ))}
              </div>

              <div className="text-4xl md:text-5xl text-emerald-400 mt-6 leading-none">
                ”
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            aria-label="Previous"
            onClick={handlePrev}
            className="absolute top-1/2 left-[-2rem] sm:left-0 transform -translate-y-1/2 
            bg-[#7c4d36] hover:bg-[#7c4d36] text-[white] hover:text-emerald-600 p-3 rounded-full 
            shadow-lg transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            aria-label="Next"
            onClick={handleNext}
            className="absolute top-1/2 right-[-2rem] sm:right-0 transform -translate-y-1/2 
           bg-[#7c4d36] hover:bg-[#7c4d36] text-[white] hover:text-emerald-600 p-3 rounded-full 
            shadow-lg transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dot Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {reviews.map((_, i) => (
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
        </div>
      </div>
    </section>
  );
}
