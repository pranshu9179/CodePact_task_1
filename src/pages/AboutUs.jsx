import { motion } from "framer-motion";
import { useEffect } from "react";
import image1 from "/src/assets/images/image1.png"; // adjust the path if needed

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gradient-to-b from-rose-100 via-rose-50 to-rose-100 min-h-screen flex flex-col items-center overflow-hidden">
      {/* Header */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl  font-extrabold text-gray-800 mt-20 mb-8 text-center"
      >
        About <span className="text-rose-600">Us</span>
      </motion.h1>

      {/* Hero Section */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-center w-11/12 md:w-10/12 lg:w-8/12 gap-10">
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-gray-700 leading-relaxed text-center md:text-left"
        >
          <p className="text-base md:text-lg">
            Step into a world where modesty embraces sophistication and every
            detail tells a story of grace. Discover timeless pieces that weave
            together comfort, confidence, and effortless style.
          </p>
          <p className="mt-4 text-base md:text-lg">
            Inspired by the art of elegance, our journey celebrates
            individuality and empowerment. From everyday essentials to statement
            designs, each creation is crafted to make you feel as beautiful as
            you truly are.
          </p>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <motion.img
            src={image1}
            alt="About us"
            className="w-64 md:w-80 lg:w-96 rounded-2xl shadow-lg object-cover hover:scale-105 transition-transform duration-500"
            whileHover={{ scale: 1.05, rotate: 1 }}
          />
          <motion.div
            className="absolute inset-0 rounded-2xl bg-rose-500/10 blur-2xl"
            animate={{ opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 3, repeat: Infinity }}
          ></motion.div>
        </motion.div>
      </div>

      {/* Quote Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="mt-14 max-w-3xl text-center px-6"
      >
        <p className="italic text-lg md:text-xl text-gray-600">
          “Elegance isn’t about being noticed, it’s about being remembered — a
          quiet strength that shines through grace and authenticity.”
        </p>
        <p className="font-semibold text-rose-700 mt-2">— Amina Rahman</p>
      </motion.div>

      {/* Philosophy Section */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="mt-16 px-6 md:px-0 max-w-4xl text-center md:text-left"
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Our{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
            Philosophy
          </span>
        </h2>

        <p className="text-gray-700 leading-relaxed">
          At the heart of our vision lies a simple yet profound belief — to
          blend <span className="text-rose-600 font-medium">comfort</span>,{" "}
          <span className="text-pink-600 font-medium">elegance</span>, and{" "}
          <span className="text-rose-500 font-medium">confidence</span> in every
          thread. Each creation is a reflection of timeless style that embraces
          individuality and grace while remaining effortlessly modern.
        </p>

        <p className="mt-4 text-gray-700 leading-relaxed">
          More than a label, it’s a{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-600 font-semibold">
            movement of self-expression
          </span>{" "}
          and empowerment. We believe true beauty lies in authenticity — where
          <span className="text-rose-600 font-medium"> modesty</span> meets{" "}
          <span className="text-pink-600 font-medium">purpose</span>, inspiring
          confidence with every step.
        </p>
      </motion.div>

      {/* Animation divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1 }}
        className="w-3/4 h-[1px] bg-gradient-to-r from-rose-400 via-rose-600 to-rose-400 mt-16 mb-10 origin-left"
      />

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-10 text-center mb-16"
      >
        {[
          { number: "10K+", label: "Happy Customers" },
          { number: "5+", label: "Years of Excellence" },
          { number: "50+", label: "Designs" },
          { number: "100%", label: "Satisfaction" },
        ].map((stat, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1 }}
            className="bg-white shadow-md rounded-2xl p-6 w-36 md:w-44"
          >
            <p className="text-2xl font-bold text-rose-600">{stat.number}</p>
            <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Testimonials Section */}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="w-11/12 md:w-10/12 lg:w-8/12 mb-24 text-center"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-3xl font-semibold text-gray-800 mb-12"
        >
          Voices of{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
            Grace
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              img: "https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg",
              name: "Layla Hasan",
              role: "Entrepreneur",
              quote:
                "Every design feels like poetry in motion — refined, effortless, and beautifully timeless.",
            },
            {
              img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
              name: "Amira Siddiqui",
              role: "Stylist & Creator",
              quote:
                "The attention to detail is breathtaking. Each piece tells a story of confidence and grace.",
            },
            {
              img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
              name: "Hana Qureshi",
              role: "Artist",
              quote:
                "I’ve never felt more authentic — elegant yet comfortable, just the way fashion should be.",
            },
          ].map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 flex flex-col items-center text-center transition-all duration-500"
            >
              <motion.div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full p-[2px]">
                <img
                  src={testimonial.img}
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
                />
              </motion.div>

              <div className="mt-16">
                <h3 className="font-semibold text-gray-800 text-lg">
                  {testimonial.name}
                </h3>
                <p className="text-sm text-rose-500 mb-3">{testimonial.role}</p>
                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-gray-600 text-sm italic leading-relaxed"
                >
                  “{testimonial.quote}”
                </motion.p>
              </div>

              <motion.div
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-400 rounded-b-3xl"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8 }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}


// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";
// import image1 from "/src/assets/images/image1.png"; // adjust the path if needed

// export default function AboutUs() {
//   const [scrollY, setScrollY] = useState(0);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     const handleScroll = () => setScrollY(window.scrollY);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Particle colors based on header background gradient
//   const particleColors = ["#ffe4e6", "#ffd6d9", "#ffe7eb"];

//   return (
//     <div className="bg-gradient-to-b from-rose-100 via-rose-50 to-rose-100 min-h-screen flex flex-col items-center overflow-hidden relative">

//       {/* 3D Animated Floating Particles */}
//       <div className="absolute inset-0 pointer-events-none -z-10">
//         {[...Array(30)].map((_, i) => {
//           const size = Math.random() * 10 + 5;
//           const duration = 10 + Math.random() * 7;
//           const xRadius = Math.random() * 60 + 20;
//           const yRadius = Math.random() * 30 + 10;
//           const zDepth = Math.random() * 50 - 25; // depth for 3D effect
//           const angleOffset = Math.random() * 360;
//           const color = particleColors[Math.floor(Math.random() * particleColors.length)];
//           const parallaxX = (scrollY / 50) * (Math.random() * 10 - 5);
//           const parallaxY = (scrollY / 50) * (Math.random() * 10 - 5);

//           return (
//             <motion.div
//               key={i}
//               className="absolute rounded-full"
//               style={{
//                 top: "50%",
//                 left: "50%",
//                 width: size,
//                 height: size,
//                 backgroundColor: color,
//                 zIndex: Math.floor(zDepth), // depth
//               }}
//               animate={{
//                 x: [
//                   xRadius * Math.cos(angleOffset * (Math.PI / 180)) + parallaxX,
//                   -xRadius * Math.cos(angleOffset * (Math.PI / 180)) + parallaxX,
//                   xRadius * Math.cos(angleOffset * (Math.PI / 180)) + parallaxX,
//                 ],
//                 y: [
//                   yRadius * Math.sin(angleOffset * (Math.PI / 180)) + parallaxY,
//                   -yRadius * Math.sin(angleOffset * (Math.PI / 180)) + parallaxY,
//                   yRadius * Math.sin(angleOffset * (Math.PI / 180)) + parallaxY,
//                 ],
//                 rotate: [0, 180, 360],
//                 scale: [0.7, 1.3, 0.7],
//                 opacity: [0.3, 0.7, 0.3],
//               }}
//               transition={{
//                 duration: duration,
//                 repeat: Infinity,
//                 repeatType: "mirror",
//                 ease: "easeInOut",
//                 delay: Math.random() * 5,
//               }}
//             />
//           );
//         })}
//       </div>

//       {/* Header Title */}
//       <motion.h1
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="text-4xl md:text-5xl font-extrabold text-gray-800 mt-20 mb-8 text-center"
//       >
//         About <span className="text-rose-600">Us</span>
//       </motion.h1>

//       {/* Hero Section */}
//       <div className="flex flex-col-reverse md:flex-row items-center justify-center w-11/12 md:w-10/12 lg:w-8/12 gap-10">
//         {/* Text Section */}
//         <motion.div
//           initial={{ opacity: 0, x: -60 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="text-gray-700 leading-relaxed text-center md:text-left"
//         >
//           <p className="text-base md:text-lg">
//             Step into a world where modesty embraces sophistication and every
//             detail tells a story of grace. Discover timeless pieces that weave
//             together comfort, confidence, and effortless style.
//           </p>
//           <p className="mt-4 text-base md:text-lg">
//             Inspired by the art of elegance, our journey celebrates
//             individuality and empowerment. From everyday essentials to statement
//             designs, each creation is crafted to make you feel as beautiful as
//             you truly are.
//           </p>
//         </motion.div>

//         {/* Image Section */}
//         <motion.div
//           initial={{ opacity: 0, x: 60 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="relative"
//         >
//           <motion.img
//             src={image1}
//             alt="About us"
//             className="w-64 md:w-80 lg:w-96 rounded-2xl shadow-lg object-cover hover:scale-105 transition-transform duration-500"
//             whileHover={{ scale: 1.05, rotate: 1 }}
//           />
//           <motion.div
//             className="absolute inset-0 rounded-2xl bg-rose-500/10 blur-2xl"
//             animate={{ opacity: [0.2, 0.4, 0.2] }}
//             transition={{ duration: 3, repeat: Infinity }}
//           ></motion.div>
//         </motion.div>
//       </div>

//       {/* Quote Section */}
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         viewport={{ once: true }}
//         className="mt-14 max-w-3xl text-center px-6"
//       >
//         <p className="italic text-lg md:text-xl text-gray-600">
//           “Elegance isn’t about being noticed, it’s about being remembered — a
//           quiet strength that shines through grace and authenticity.”
//         </p>
//         <p className="font-semibold text-rose-700 mt-2">— Amina Rahman</p>
//       </motion.div>

//       {/* Philosophy Section */}
//       <motion.div
//         initial={{ opacity: 0, y: 60 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         viewport={{ once: true }}
//         className="mt-16 px-6 md:px-0 max-w-4xl text-center md:text-left"
//       >
//         <h2 className="text-2xl font-semibold text-gray-800 mb-3">
//           Our{" "}
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
//             Philosophy
//           </span>
//         </h2>

//         <p className="text-gray-700 leading-relaxed">
//           At the heart of our vision lies a simple yet profound belief — to
//           blend <span className="text-rose-600 font-medium">comfort</span>,{" "}
//           <span className="text-pink-600 font-medium">elegance</span>, and{" "}
//           <span className="text-rose-500 font-medium">confidence</span> in every
//           thread. Each creation is a reflection of timeless style that embraces
//           individuality and grace while remaining effortlessly modern.
//         </p>

//         <p className="mt-4 text-gray-700 leading-relaxed">
//           More than a label, it’s a{" "}
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-600 font-semibold">
//             movement of self-expression
//           </span>{" "}
//           and empowerment. We believe true beauty lies in authenticity — where
//           <span className="text-rose-600 font-medium"> modesty</span> meets{" "}
//           <span className="text-pink-600 font-medium">purpose</span>, inspiring
//           confidence with every step.
//         </p>
//       </motion.div>

//       {/* Animation divider */}
//       <motion.div
//         initial={{ scaleX: 0 }}
//         whileInView={{ scaleX: 1 }}
//         transition={{ duration: 1 }}
//         className="w-3/4 h-[1px] bg-gradient-to-r from-rose-400 via-rose-600 to-rose-400 mt-16 mb-10 origin-left"
//       />

//       {/* Stats Section */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 1 }}
//         viewport={{ once: true }}
//         className="flex flex-wrap justify-center gap-10 text-center mb-16"
//       >
//         {[
//           { number: "10K+", label: "Happy Customers" },
//           { number: "5+", label: "Years of Excellence" },
//           { number: "50+", label: "Designs" },
//           { number: "100%", label: "Satisfaction" },
//         ].map((stat, index) => (
//           <motion.div
//             key={index}
//             whileHover={{ scale: 1.1 }}
//             className="bg-white shadow-md rounded-2xl p-6 w-36 md:w-44"
//           >
//             <p className="text-2xl font-bold text-rose-600">{stat.number}</p>
//             <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* Testimonials Section */}
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         viewport={{ once: true }}
//         className="w-11/12 md:w-10/12 lg:w-8/12 mb-24 text-center"
//       >
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="text-3xl md:text-3xl font-semibold text-gray-800 mb-12"
//         >
//           Voices of{" "}
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
//             Grace
//           </span>
//         </motion.h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {[
//             {
//               img: "https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg",
//               name: "Layla Hasan",
//               role: "Entrepreneur",
//               quote:
//                 "Every design feels like poetry in motion — refined, effortless, and beautifully timeless.",
//             },
//             {
//               img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
//               name: "Amira Siddiqui",
//               role: "Stylist & Creator",
//               quote:
//                 "The attention to detail is breathtaking. Each piece tells a story of confidence and grace.",
//             },
//             {
//               img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
//               name: "Hana Qureshi",
//               role: "Artist",
//               quote:
//                 "I’ve never felt more authentic — elegant yet comfortable, just the way fashion should be.",
//             },
//           ].map((testimonial, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               whileHover={{ scale: 1.05, y: -5 }}
//               transition={{ duration: 0.6, ease: "easeOut" }}
//               viewport={{ once: true }}
//               className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 flex flex-col items-center text-center transition-all duration-500"
//             >
//               <motion.div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full p-[2px]">
//                 <img
//                   src={testimonial.img}
//                   alt={testimonial.name}
//                   className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
//                 />
//               </motion.div>

//               <div className="mt-16">
//                 <h3 className="font-semibold text-gray-800 text-lg">
//                   {testimonial.name}
//                 </h3>
//                 <p className="text-sm text-rose-500 mb-3">{testimonial.role}</p>
//                 <motion.p
//                   initial={{ opacity: 0 }}
//                   whileInView={{ opacity: 1 }}
//                   transition={{ delay: 0.3, duration: 0.8 }}
//                   className="text-gray-600 text-sm italic leading-relaxed"
//                 >
//                   “{testimonial.quote}”
//                 </motion.p>
//               </div>

//               <motion.div
//                 className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-400 rounded-b-3xl"
//                 initial={{ scaleX: 0 }}
//                 whileInView={{ scaleX: 1 }}
//                 transition={{ duration: 0.8 }}
//               />
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>
//     </div>
//   );
// }


// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";
// import image1 from "/src/assets/images/image1.png"; // adjust the path if needed

// export default function AboutUs() {
//   const [scrollY, setScrollY] = useState(0);
//   const [particles, setParticles] = useState([]);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//     const handleScroll = () => setScrollY(window.scrollY);
//     window.addEventListener("scroll", handleScroll);

//     // Precompute particle data
//     const particleArray = Array.from({ length: 35 }, () => {
//       const size = Math.random() * 12 + 5;
//       const duration = 12 + Math.random() * 8;
//       const xRadius = Math.random() * 70 + 20;
//       const yRadius = Math.random() * 40 + 15;
//       const angleOffset = Math.random() * 360;
//       const color = ["##f6339a", "#ffd6d9", "##f6339a", "#ffe0e5"][Math.floor(Math.random() * 4)];
//       return { size, duration, xRadius, yRadius, angleOffset, color };
//     });
//     setParticles(particleArray);

//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div className="bg-gradient-to-b from-rose-100 via-rose-50 to-rose-100 min-h-screen flex flex-col items-center overflow-hidden relative">

//       {/* 3D Animated Floating Particles */}
//       <div className="absolute inset-0 pointer-events-none -z-10">
//         {particles.map((p, i) => {
//           const parallaxX = (scrollY / 50) * (Math.random() * 10 - 5);
//           const parallaxY = (scrollY / 50) * (Math.random() * 10 - 5);
//           const rad = (p.angleOffset * Math.PI) / 180;

//           return (
//             <motion.div
//               key={i}
//               className="absolute rounded-full"
//               style={{
//                 top: "50%",
//                 left: "50%",
//                 width: p.size,
//                 height: p.size,
//                 backgroundColor: p.color,
//               }}
//               animate={{
//                 x: [
//                   p.xRadius * Math.cos(rad) + parallaxX,
//                   -p.xRadius * Math.cos(rad) + parallaxX,
//                   p.xRadius * Math.cos(rad) + parallaxX,
//                 ],
//                 y: [
//                   p.yRadius * Math.sin(rad) + parallaxY,
//                   -p.yRadius * Math.sin(rad) + parallaxY,
//                   p.yRadius * Math.sin(rad) + parallaxY,
//                 ],
//                 rotate: [0, 180, 360],
//                 scale: [0.7, 1.3, 0.7],
//                 opacity: [0.3, 0.8, 0.3],
//               }}
//               transition={{
//                 duration: p.duration,
//                 repeat: Infinity,
//                 repeatType: "mirror",
//                 ease: "easeInOut",
//                 delay: Math.random() * 5,
//               }}
//             />
//           );
//         })}
//       </div>

//       {/* Header Title */}
//       <motion.h1
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="text-4xl md:text-5xl font-extrabold text-gray-800 mt-20 mb-8 text-center"
//       >
//         About <span className="text-rose-600">Us</span>
//       </motion.h1>

//       {/* Hero Section */}
//       <div className="flex flex-col-reverse md:flex-row items-center justify-center w-11/12 md:w-10/12 lg:w-8/12 gap-10">
//         {/* Text Section */}
//         <motion.div
//           initial={{ opacity: 0, x: -60 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="text-gray-700 leading-relaxed text-center md:text-left"
//         >
//           <p className="text-base md:text-lg">
//             Step into a world where modesty embraces sophistication and every
//             detail tells a story of grace. Discover timeless pieces that weave
//             together comfort, confidence, and effortless style.
//           </p>
//           <p className="mt-4 text-base md:text-lg">
//             Inspired by the art of elegance, our journey celebrates
//             individuality and empowerment. From everyday essentials to statement
//             designs, each creation is crafted to make you feel as beautiful as
//             you truly are.
//           </p>
//         </motion.div>

//         {/* Image Section */}
//         <motion.div
//           initial={{ opacity: 0, x: 60 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="relative"
//         >
//           <motion.img
//             src={image1}
//             alt="About us"
//             className="w-64 md:w-80 lg:w-96 rounded-2xl shadow-lg object-cover hover:scale-105 transition-transform duration-500"
//             whileHover={{ scale: 1.05, rotate: 1 }}
//           />
//           <motion.div
//             className="absolute inset-0 rounded-2xl bg-rose-500/10 blur-2xl"
//             animate={{ opacity: [0.2, 0.4, 0.2] }}
//             transition={{ duration: 3, repeat: Infinity }}
//           />
//         </motion.div>
//       </div>

//       {/* Quote Section */}
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         viewport={{ once: true }}
//         className="mt-14 max-w-3xl text-center px-6"
//       >
//         <p className="italic text-lg md:text-xl text-gray-600">
//           “Elegance isn’t about being noticed, it’s about being remembered — a
//           quiet strength that shines through grace and authenticity.”
//         </p>
//         <p className="font-semibold text-rose-700 mt-2">— Amina Rahman</p>
//       </motion.div>

//       {/* Philosophy Section */}
//       <motion.div
//         initial={{ opacity: 0, y: 60 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         viewport={{ once: true }}
//         className="mt-16 px-6 md:px-0 max-w-4xl text-center md:text-left"
//       >
//         <h2 className="text-2xl font-semibold text-gray-800 mb-3">
//           Our{" "}
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
//             Philosophy
//           </span>
//         </h2>

//         <p className="text-gray-700 leading-relaxed">
//           At the heart of our vision lies a simple yet profound belief — to
//           blend <span className="text-rose-600 font-medium">comfort</span>,{" "}
//           <span className="text-pink-600 font-medium">elegance</span>, and{" "}
//           <span className="text-rose-500 font-medium">confidence</span> in every
//           thread. Each creation is a reflection of timeless style that embraces
//           individuality and grace while remaining effortlessly modern.
//         </p>

//         <p className="mt-4 text-gray-700 leading-relaxed">
//           More than a label, it’s a{" "}
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-600 font-semibold">
//             movement of self-expression
//           </span>{" "}
//           and empowerment. We believe true beauty lies in authenticity — where
//           <span className="text-rose-600 font-medium"> modesty</span> meets{" "}
//           <span className="text-pink-600 font-medium">purpose</span>, inspiring
//           confidence with every step.
//         </p>
//       </motion.div>

//       {/* Divider */}
//       <motion.div
//         initial={{ scaleX: 0 }}
//         whileInView={{ scaleX: 1 }}
//         transition={{ duration: 1 }}
//         className="w-3/4 h-[1px] bg-gradient-to-r from-rose-400 via-rose-600 to-rose-400 mt-16 mb-10 origin-left"
//       />

//       {/* Stats Section */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         transition={{ duration: 1 }}
//         viewport={{ once: true }}
//         className="flex flex-wrap justify-center gap-10 text-center mb-16"
//       >
//         {[
//           { number: "10K+", label: "Happy Customers" },
//           { number: "5+", label: "Years of Excellence" },
//           { number: "50+", label: "Designs" },
//           { number: "100%", label: "Satisfaction" },
//         ].map((stat, index) => (
//           <motion.div
//             key={index}
//             whileHover={{ scale: 1.1 }}
//             className="bg-white shadow-md rounded-2xl p-6 w-36 md:w-44"
//           >
//             <p className="text-2xl font-bold text-rose-600">{stat.number}</p>
//             <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* Testimonials Section */}
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         viewport={{ once: true }}
//         className="w-11/12 md:w-10/12 lg:w-8/12 mb-24 text-center"
//       >
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//           className="text-3xl md:text-3xl font-semibold text-gray-800 mb-12"
//         >
//           Voices of{" "}
//           <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600">
//             Grace
//           </span>
//         </motion.h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {[
//             {
//               img: "https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg",
//               name: "Layla Hasan",
//               role: "Entrepreneur",
//               quote:
//                 "Every design feels like poetry in motion — refined, effortless, and beautifully timeless.",
//             },
//             {
//               img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
//               name: "Amira Siddiqui",
//               role: "Stylist & Creator",
//               quote:
//                 "The attention to detail is breathtaking. Each piece tells a story of confidence and grace.",
//             },
//             {
//               img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
//               name: "Hana Qureshi",
//               role: "Artist",
//               quote:
//                 "I’ve never felt more authentic — elegant yet comfortable, just the way fashion should be.",
//             },
//           ].map((testimonial, index) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               whileHover={{ scale: 1.05, y: -5 }}
//               transition={{ duration: 0.6, ease: "easeOut" }}
//               viewport={{ once: true }}
//               className="relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 flex flex-col items-center text-center transition-all duration-500"
//             >
//               <motion.div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-500 to-pink-600 rounded-full p-[2px]">
//                 <img
//                   src={testimonial.img}
//                   alt={testimonial.name}
//                   className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
//                 />
//               </motion.div>

//               <div className="mt-16">
//                 <h3 className="font-semibold text-gray-800 text-lg">
//                   {testimonial.name}
//                 </h3>
//                 <p className="text-sm text-rose-500 mb-3">{testimonial.role}</p>
//                 <motion.p
//                   initial={{ opacity: 0 }}
//                   whileInView={{ opacity: 1 }}
//                   transition={{ delay: 0.3, duration: 0.8 }}
//                   className="text-gray-600 text-sm italic leading-relaxed"
//                 >
//                   “{testimonial.quote}”
//                 </motion.p>
//               </div>

//               <motion.div
//                 className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-rose-400 via-pink-500 to-rose-400 rounded-b-3xl"
//                 initial={{ scaleX: 0 }}
//                 whileInView={{ scaleX: 1 }}
//                 transition={{ duration: 0.8 }}
//               />
//             </motion.div>
//           ))}
//         </div>
//       </motion.div>
//     </div>
//   );
// }
