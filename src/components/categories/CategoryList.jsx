// import { motion } from "framer-motion";

// export default function CategoryList() {
//   const cats = [
//     {
//       title: "Gift Sets",
//       img: "https://images.pexels.com/photos/11209760/pexels-photo-11209760.jpeg",
//     },
//     {
//       title: "A Bride's Need",
//       img: "https://media.istockphoto.com/id/2182795600/photo/young-woman-standing-by-plants-against-glass-window.jpg?s=1024x1024&w=is&k=20&c=Yoc0AFHyHvTBORAbMqLYcKctvfTTVXiJbrEUJ8uyaow=",
//     },
//     {
//       title: "Hijabs",
//       img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=60",
//     },
//     {
//       title: "Prayer Collections",
//       img: "https://images.pexels.com/photos/30077116/pexels-photo-30077116.jpeg",
//     },
//     {
//       title: "Jersey",
//       img: "https://images.pexels.com/photos/8955868/pexels-photo-8955868.jpeg",
//     },
//     {
//       title: "Cotton",
//       img: "https://media.istockphoto.com/id/1053814860/photo/islamic-women-friends-shopping-together-on-the-weekend.jpg?s=1024x1024&w=is&k=20&c=SdX3gO3bthDtqeVf3ZHen6taqDIObZCnu1jleybiMu8=",
//     },
//     {
//       title: "Georgette",
//       img: "https://images.pexels.com/photos/11209760/pexels-photo-11209760.jpeg",
//     },
//     {
//       title: "Satin",
//       img: "https://images.pexels.com/photos/8955868/pexels-photo-8955868.jpeg",
//     },
//   ];

//   const duplicatedCats = [...cats, ...cats];

//   const gradientTextStyle = {
//     background: "linear-gradient(90deg, #3b2d2f, #5a3c2a, #7c4d36, #1e3a5f)",
//     backgroundSize: "300% 300%",
//     WebkitBackgroundClip: "text",
//     WebkitTextFillColor: "transparent",
//     animation: "gradientMove 6s ease infinite",
//   };

//   return (
//     <section className="py-16 overflow-hidden mt-16 mb-16 bg-gradient-to-r from-[#fffaf5] via-[#fbeee2] to-[#fde9db] rounded-xl shadow-inner">
//       <h3
//         className="text-4xl font-bold text-center mb-16 mt-4 tracking-wide"
//         style={gradientTextStyle}
//       >
//         UNWRAP YOUR STYLE
//       </h3>

//       <div className="relative w-full">
//         <motion.div
//           className="flex gap-10 px-4"
//           animate={{ x: ["0%", "-50%"] }}
//           transition={{
//             x: {
//               repeat: Infinity,
//               repeatType: "loop",
//               duration: 25,
//               ease: "linear",
//             },
//           }}
//         >
//           {duplicatedCats.map((c, index) => (
//             <motion.div
//               key={`${c.title}-${index}`}
//               className="flex flex-col items-center flex-shrink-0 group"
//               whileHover={{
//                 scale: 1.08,
//                 transition: { duration: 0.4, ease: "easeInOut" },
//               }}
//             >
//               <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full border-4 border-[#ffb861] shadow-xl group-hover:shadow-[#eecfa9] transition-shadow duration-300">
//                 <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-sm group-hover:backdrop-blur-lg transition duration-300" />
//                 <img
//                   src={c.img}
//                   alt={c.title}
//                   className="w-full h-full object-cover rounded-full scale-100 group-hover:scale-110 transition-transform duration-500"
//                 />
//               </div>
//               <span className="mt-4 text-base sm:text-lg font-medium text-gray-800 group-hover:text-[#7c4d36] transition-colors duration-300">
//                 {c.title}
//               </span>
//             </motion.div>
//           ))}
//         </motion.div>
//       </div>

//       {/* Gradient animation keyframes */}
//       <style>
//         {`
//           @keyframes gradientMove {
//             0% { background-position: 0% 50%; }
//             50% { background-position: 100% 50%; }
//             100% { background-position: 0% 50%; }
//           }
//         `}
//       </style>
//     </section>
//   );
// }


import { motion } from "framer-motion";

export default function CategoryList() {
  const cats = [
    {
      title: "Gift Sets",
      img: "https://images.pexels.com/photos/11209760/pexels-photo-11209760.jpeg",
    },
    {
      title: "A Bride's Need",
      img: "https://media.istockphoto.com/id/2182795600/photo/young-woman-standing-by-plants-against-glass-window.jpg?s=1024x1024&w=is&k=20&c=Yoc0AFHyHvTBORAbMqLYcKctvfTTVXiJbrEUJ8uyaow=",
    },
    {
      title: "Hijabs",
      img: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=600&q=60",
    },
    {
      title: "Prayer Collections",
      img: "https://images.pexels.com/photos/30077116/pexels-photo-30077116.jpeg",
    },
    {
      title: "Jersey",
      img: "https://images.pexels.com/photos/8955868/pexels-photo-8955868.jpeg",
    },
    {
      title: "Cotton",
      img: "https://media.istockphoto.com/id/1053814860/photo/islamic-women-friends-shopping-together-on-the-weekend.jpg?s=1024x1024&w=is&k=20&c=SdX3gO3bthDtqeVf3ZHen6taqDIObZCnu1jleybiMu8=",
    },
    {
      title: "Georgette",
      img: "https://images.pexels.com/photos/11209760/pexels-photo-11209760.jpeg",
    },
    {
      title: "Satin",
      img: "https://images.pexels.com/photos/8955868/pexels-photo-8955868.jpeg",
    },
  ];

  const duplicatedCats = [...cats, ...cats];

  const gradientTextStyle = {
    background: "linear-gradient(90deg, #3b2d2f, #5a3c2a, #7c4d36, #1e3a5f)",
    backgroundSize: "300% 300%",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animation: "gradientMove 6s ease infinite",
  };

  return (
    <section className="py-12 sm:py-16 overflow-hidden mt-16 mb-16 bg-gradient-to-r from-[#fffaf5] via-[#fbeee2] to-[#fde9db] rounded-xl shadow-inner">
      <h3
        className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 sm:mb-16 mt-4 tracking-wide px-4"
        style={gradientTextStyle}
      >
        UNWRAP YOUR STYLE
      </h3>

      <div className="relative w-full">
        <motion.div
          className="flex gap-6 sm:gap-10 px-4 sm:px-6 md:px-10"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            },
          }}
        >
          {duplicatedCats.map((c, index) => (
            <motion.div
              key={`${c.title}-${index}`}
              className="flex flex-col items-center flex-shrink-0 group w-28 sm:w-36 md:w-40"
              whileHover={{
                scale: 1.08,
                transition: { duration: 0.4, ease: "easeInOut" },
              }}
            >
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full border-4 border-[#ffb861] shadow-xl group-hover:shadow-[#eecfa9] transition-shadow duration-300">
                <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-sm group-hover:backdrop-blur-lg transition duration-300" />
                <img
                  src={c.img}
                  alt={c.title}
                  className="w-full h-full object-cover rounded-full scale-100 group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="mt-3 text-sm sm:text-base md:text-lg font-medium text-gray-800 group-hover:text-[#7c4d36] transition-colors duration-300 text-center">
                {c.title}
              </span>
            </motion.div>
          ))}
        </motion.div>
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
