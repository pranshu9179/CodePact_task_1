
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

//   // Duplicate the array to create seamless infinite scroll
//   const duplicatedCats = [...cats, ...cats];

//   return (
//     <section className="py-10 overflow-hidden">
//       <h3 className="text-3xl font-bold text-center mb-10" style={{ color: '#5a1a3d' }}>
//         Explore by Fabrics
//       </h3>
      
//       <div className="relative">
//         <motion.div
//           className="flex gap-12"
//           animate={{
//             x: [0, -50 + "%"],
//           }}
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
//             <div
//               key={`${c.title}-${index}`}
//               className="flex flex-col items-center flex-shrink-0"
//             >
//               <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-pink-200 shadow-lg">
//                 <img
//                   src={c.img}
//                   alt={c.title}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <span className="mt-4 text-base font-medium">{c.title}</span>
//             </div>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }


import { motion } from "framer-motion";
import { div } from "framer-motion/client";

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

  // Gradient animation classes for heading
  const gradientTextStyle = {
    background: "linear-gradient(90deg, #3b2d2f, #5a3c2a, #7c4d36, #1e3a5f)",
    backgroundSize: "300% 300%",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animation: "gradientMove 6s ease infinite",
  };

  return (
    <div className="mb-16">
      <h3
        className="text-4xl font-bold text-center mb-16 mt-8"
        style={gradientTextStyle}
      >
        {/* Alternative headings */}
        Unwrap Your Style
        {/* Or: "Fabrics That Inspire", "Unwrap Your Style", "Explore Fabric Wonders" */}
      </h3>

      <div className="relative">
        <motion.div
          className="flex gap-12"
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
            <div
              key={`${c.title}-${index}`}
              className="flex flex-col items-center flex-shrink-0"
            >
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-pink-200 shadow-lg">
                <img
                  src={c.img}
                  alt={c.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="mt-4 text-base font-medium">{c.title}</span>
            </div>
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
      </div>
  );
}
