

export default function BestSellers() {
  const products = new Array(4).fill(0).map((_, i) => ({
    id: i + 1,
    title: [
      "Bamboo Jersey Hijab",
      "Shimmer Chiffon",
      "Muna Satin Hijab",
      "Basic cotton hijab",
    ][i],
    price: [599, 799, 899, 299][i],
    img: `https://picsum.photos/seed/bs${i}/480/640`,
  }));
  const gradientTextStyle = {
    background: "linear-gradient(90deg, #ffddb0, #fff5e4, #ffe0c7, #ffd2a0)",
    backgroundSize: "300% 300%",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animation: "gradientMove 6s ease infinite",
  };

  return (
    <section className="py-16 px-4 rounded-lg shadow-lg bg-gradient-to-r from-[#3b2d2f] via-[#5a3c2a] to-[#7c4d36]">
      <h3
        className="text-4xl font-serif font-bold text-center mb-12 tracking-wide  drop-shadow-lg"
        style={gradientTextStyle}
      >
        OUR BEST SELLERS
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {products.map((p) => (
          <article
            key={p.id}
            className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl shadow-md p-4 transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="h-56 overflow-hidden rounded-md">
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-full object-cover rounded-md transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <h4 className="mt-4 font-semibold text-lg text-white">{p.title}</h4>
            <div className="text-md text-amber-300 font-medium mt-1">
              ₹{p.price}
            </div>
            <div className="mt-4 flex justify-between items-center">
              <button className="text-sm px-4 py-1.5 border border-white/30 text-white rounded-md hover:bg-white/10 transition">
                View
              </button>
              <button className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-1.5 rounded-md transition">
                Add to Cart
              </button>
            </div>
          </article>
        ))}
      </div>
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
