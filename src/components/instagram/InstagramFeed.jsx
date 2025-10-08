export default function InstagramFeed() {
  const items = new Array(6).fill(0).map((_, i) => ({
    id: i,
    img: `https://picsum.photos/seed/ig${i}/640/640`,
  }));

  return (
    <section className="py-10">
      <h3 className="text-xl font-semibold text-center mb-6">
        Find Us on Instagram
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {items.map((it) => (
          <div key={it.id} className="relative rounded overflow-hidden shadow">
            <img
              src={it.img}
              alt="instagram"
              className="w-full h-48 object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
