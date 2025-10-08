// // // // // export default function NewArrivals() {
// // // // //   const products = new Array(4).fill(0).map((_, i) => ({
// // // // //     id: i + 1,
// // // // //     title: [
// // // // //       "Bamboo Jersey Hijab",
// // // // //       "Shimmer Chiffon",
// // // // //       "Autumn crochet Hijab",
// // // // //       "Summer Chiffon",
// // // // //     ][i],
// // // // //     price: [499, 699, 899, 399][i],
// // // // //     img: `https://picsum.photos/seed/na${i}/480/640`,
// // // // //   }));

// // // // //   return (
// // // // //     <section className="py-10">
// // // // //       <h3 className="text-2xl font-serif text-center mb-6">NEWEST ARRIVALS</h3>
// // // // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
// // // // //         {products.map((p) => (
// // // // //           <article
// // // // //             key={p.id}
// // // // //             className="bg-white rounded shadow p-3 hover:shadow-lg transition"
// // // // //           >
// // // // //             <div className="h-56 overflow-hidden rounded">
// // // // //               <img
// // // // //                 src={p.img}
// // // // //                 alt="product"
// // // // //                 className="w-full h-full object-cover transform hover:scale-105 transition"
// // // // //               />
// // // // //             </div>
// // // // //             <h4 className="mt-3 font-semibold">{p.title}</h4>
// // // // //             <div className="text-sm text-gray-600 mt-1">₹{p.price}</div>
// // // // //             <div className="mt-3 flex justify-between items-center">
// // // // //               <button className="text-sm px-3 py-1 border rounded">View</button>
// // // // //               <button className="bg-brand-600 text-white px-3 py-1 rounded">
// // // // //                 Add to Cart
// // // // //               </button>
// // // // //             </div>
// // // // //           </article>
// // // // //         ))}
// // // // //       </div>
// // // // //     </section>
// // // // //   );
// // // // // }

// // // // import { motion } from "framer-motion";

// // // // export default function NewArrivals() {
// // // //   const products = new Array(4).fill(0).map((_, i) => ({
// // // //     id: i + 1,
// // // //     title: [
// // // //       "Bamboo Jersey Hijab",
// // // //       "Shimmer Chiffon",
// // // //       "Autumn crochet Hijab",
// // // //       "Summer Chiffon",
// // // //     ][i],
// // // //     price: [499, 699, 899, 399][i],
// // // //     img: `https://picsum.photos/seed/na${i}/480/640`,
// // // //   }));

// // // //   return (
// // // //     <section className="py-10">
// // // //       <h3 className="text-2xl font-serif text-center mb-6">NEWEST ARRIVALS</h3>
// // // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
// // // //         {products.map((p, index) => (
// // // //           <motion.article
// // // //             key={p.id}
// // // //             className="bg-white rounded shadow p-3 hover:shadow-lg transition"
// // // //             initial={{ x: 100, opacity: 0 }}
// // // //             animate={{ x: 0, opacity: 1 }}
// // // //             transition={{ duration: 0.5, delay: index * 0.2 }}
// // // //           >
// // // //             <div className="h-56 overflow-hidden rounded">
// // // //               <img
// // // //                 src={p.img}
// // // //                 alt="product"
// // // //                 className="w-full h-full object-cover transform hover:scale-105 transition"
// // // //               />
// // // //             </div>
// // // //             <h4 className="mt-3 font-semibold">{p.title}</h4>
// // // //             <div className="text-sm text-gray-600 mt-1">₹{p.price}</div>
// // // //             <div className="mt-3 flex justify-between items-center">
// // // //               <button className="text-sm px-3 py-1 border rounded">View</button>
// // // //               <button className="bg-brand-600 text-white px-3 py-1 rounded">
// // // //                 Add to Cart
// // // //               </button>
// // // //             </div>
// // // //           </motion.article>
// // // //         ))}
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // }

// // // import { motion, useAnimation } from "framer-motion";
// // // import { useEffect, useState } from "react";

// // // export default function NewArrivals() {
// // //   const products = new Array(4).fill(0).map((_, i) => ({
// // //     id: i + 1,
// // //     title: [
// // //       "Bamboo Jersey Hijab",
// // //       "Shimmer Chiffon",
// // //       "Autumn crochet Hijab",
// // //       "Summer Chiffon",
// // //     ][i],
// // //     price: [499, 699, 899, 399][i],
// // //     img: `https://picsum.photos/seed/na${i}/480/640`,
// // //   }));

// // //   const duplicatedProducts = [...products, ...products]; // for looping
// // //   const [currentIndex, setCurrentIndex] = useState(0);
// // //   const controls = useAnimation();
// // //   const cardWidth = 280; // Width of one card (including margins)

// // //   useEffect(() => {
// // //     const interval = setInterval(() => {
// // //       setCurrentIndex((prev) => (prev + 1) % products.length);
// // //     }, 3000); // Slide every 3 seconds

// // //     return () => clearInterval(interval);
// // //   }, [products.length]);

// // //   useEffect(() => {
// // //     controls.start({
// // //       x: -currentIndex * cardWidth,
// // //       transition: { duration: 0.5, ease: "easeInOut" },
// // //     });
// // //   }, [currentIndex, controls]);

// // //   return (
// // //     <section className="py-10 overflow-hidden">
// // //       <h3 className="text-2xl font-serif text-center mb-6">NEWEST ARRIVALS</h3>

// // //       <div className="relative w-full overflow-hidden">
// // //         <motion.div
// // //           className="flex w-max"
// // //           animate={controls}
// // //           initial={{ x: 0 }}
// // //         >
// // //           {duplicatedProducts.map((p, i) => (
// // //             <article
// // //               key={`${p.id}-${i}`}
// // //               className="bg-white rounded shadow-md p-3 hover:shadow-lg transition w-64 mx-2 flex-shrink-0"
// // //             >
// // //               <div className="h-56 overflow-hidden rounded">
// // //                 <img
// // //                   src={p.img}
// // //                   alt="product"
// // //                   className="w-full h-full object-cover transform hover:scale-105 transition"
// // //                 />
// // //               </div>
// // //               <h4 className="mt-3 font-semibold">{p.title}</h4>
// // //               <div className="text-sm text-gray-600 mt-1">₹{p.price}</div>
// // //               <div className="mt-3 flex justify-between items-center">
// // //                 <button className="text-sm px-3 py-1 border rounded">View</button>
// // //                 <button className="bg-brand-600 text-white px-3 py-1 rounded">
// // //                   Add to Cart
// // //                 </button>
// // //               </div>
// // //             </article>
// // //           ))}
// // //         </motion.div>
// // //       </div>
// // //     </section>
// // //   );
// // // }

// // import { motion } from "framer-motion";

// // export default function NewArrivals() {
// //   const products = new Array(4).fill(0).map((_, i) => ({
// //     id: i + 1,
// //     title: [
// //       "Bamboo Jersey Hijab",
// //       "Shimmer Chiffon",
// //       "Autumn crochet Hijab",
// //       "Summer Chiffon",
// //     ][i],
// //     price: [499, 699, 899, 399][i],
// //     img: `https://picsum.photos/seed/na${i}/480/640`,
// //   }));

// //   const containerVariants = {
// //     hidden: {},
// //     visible: {
// //       transition: {
// //         staggerChildren: 0.15,
// //       },
// //     },
// //   };

// //   const itemVariants = {
// //     hidden: { 
// //       opacity: 0, 
// //       x: 100 
// //     },
// //     visible: { 
// //       opacity: 1, 
// //       x: 0,
// //       transition: {
// //         duration: 0.5,
// //         ease: "easeOut"
// //       }
// //     },
// //   };

// //   return (
// //     <section className="py-10">
// //       <h3 className="text-2xl font-serif text-center mb-6">NEWEST ARRIVALS</h3>
// //       <motion.div
// //         className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
// //         variants={containerVariants}
// //         initial="hidden"
// //         whileInView="visible"
// //         viewport={{ once: true, amount: 0.2 }}
// //       >
// //         {products.map((p) => (
// //           <motion.article
// //             key={p.id}
// //             className="bg-white rounded shadow p-3 hover:shadow-lg transition"
// //             variants={itemVariants}
// //           >
// //             <div className="h-56 overflow-hidden rounded">
// //               <img
// //                 src={p.img}
// //                 alt="product"
// //                 className="w-full h-full object-cover transform hover:scale-105 transition"
// //               />
// //             </div>
// //             <h4 className="mt-3 font-semibold">{p.title}</h4>
// //             <div className="text-sm text-gray-600 mt-1">₹{p.price}</div>
// //             <div className="mt-3 flex justify-between items-center">
// //               <button className="text-sm px-3 py-1 border rounded">View</button>
// //               <button className="bg-brand-600 text-white px-3 py-1 rounded">
// //                 Add to Cart
// //               </button>
// //             </div>
// //           </motion.article>
// //         ))}
// //       </motion.div>
// //     </section>
// //   );
// // }

// import { motion } from "framer-motion";

// export default function NewArrivals() {
//   const products = new Array(4).fill(0).map((_, i) => ({
//     id: i + 1,
//     title: [
//       "Bamboo Jersey Hijab",
//       "Shimmer Chiffon",
//       "Autumn crochet Hijab",
//       "Summer Chiffon",
//     ][i],
//     price: [499, 699, 899, 399][i],
//     img: `https://picsum.photos/seed/na${i}/480/640`,
//   }));

//   // Duplicate products for seamless infinite scroll
//   const duplicatedProducts = [...products, ...products];

//   return (
//     <div>
//       <h3 className="text-2xl font-serif text-center mb-6">NEWEST ARRIVALS</h3>
      
//       <motion.div
//         className="flex gap-6"
//         animate={{
//           x: ["0%", "-50%"],
//         }}
//         transition={{
//           x: {
//             delay: 3,
//             repeat: Infinity,
//             repeatType: "loop",
//             duration: 20,
//             ease: "linear",
//           },
//         }}
//       >
//         {duplicatedProducts.map((p, index) => (
//           <article
//             key={`${p.id}-${index}`}
//             className="bg-white rounded shadow p-3 hover:shadow-lg transition flex-shrink-0 w-72"
//           >
//             <div className="h-56 overflow-hidden rounded">
//               <img
//                 src={p.img}
//                 alt="product"
//                 className="w-full h-full object-cover transform hover:scale-105 transition"
//               />
//             </div>
//             <h4 className="mt-3 font-semibold">{p.title}</h4>
//             <div className="text-sm text-gray-600 mt-1">₹{p.price}</div>
//             <div className="mt-3 flex justify-between items-center">
//               <button className="text-sm px-3 py-1 border rounded">View</button>
//               <button className="bg-brand-600 text-white px-3 py-1 rounded">
//                 Add to Cart
//               </button>
//             </div>
//           </article>
//         ))}
//       </motion.div>
//   </div>
// );
// }

 import { useState } from "react";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function NewArrivals() {
const products = new Array(4).fill(0).map((_, i) => ({
id: i + 1,
title: [
"Bamboo Jersey Hijab",
"Shimmer Chiffon",
"Autumn Crochet Hijab",
"Summer Chiffon",
][i],
price: [499, 699, 899, 399][i],
img: "https://picsum.photos/seed/na${i}/480/640",
}));

const [offset, setOffset] = useState(0);
const duplicatedProducts = [...products, ...products];

const handlePrev = () => {
setOffset((prev) => Math.min(prev + 300, 0));
};

const handleNext = () => {
const maxOffset = -((duplicatedProducts.length / 2) * 288);
setOffset((prev) => Math.max(prev - 300, maxOffset));
};

return (
<div className="relative overflow-hidden py-6">
<h3 className="text-2xl font-serif text-center mb-6 tracking-wide">
NEWEST ARRIVALS
</h3>
<div className="relative">
    {/* Left Arrow Button */}
    <button
      onClick={handlePrev}
      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 rounded-full shadow-md p-2 z-10 transition"
    >
      <FaChevronLeft size={20} />
    </button>

    {/* Right Arrow Button */}
    <button
      onClick={handleNext}
      className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-700 rounded-full shadow-md p-2 z-10 transition"
    >
      <FaChevronRight size={20} />
    </button>

    {/* Scrolling Products */}
    <motion.div
      className="flex gap-6"
      animate={{
        x: [offset, offset - 600, offset],
      }}
      transition={{
        repeat: Infinity,
        duration: 20,
        ease: "linear",
      }}
    >
      {duplicatedProducts.map((p, index) => (
        <article
          key={`${p.id}-${index}`}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all flex-shrink-0 w-72 cursor-pointer"
        >
          <div className="h-60 overflow-hidden rounded-t-2xl">
            <img
              src={p.img}
              alt={p.title}
              className="w-full h-full object-cover transform hover:scale-110 transition duration-500"
            />
          </div>
          <div className="p-4">
            <h4 className="font-semibold text-lg">{p.title}</h4>
            <div className="text-gray-600 text-sm mt-1">₹{p.price}</div>
            <div className="mt-4 flex justify-between items-center">
              <button className="text-sm px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
                View
              </button>
              <button className="bg-brand-600 text-white px-3 py-1 rounded-lg hover:bg-brand-700 transition">
                Add to Cart
              </button>
            </div>
          </div>
        </article>
      ))}
    </motion.div>
  </div>
</div>
);
}