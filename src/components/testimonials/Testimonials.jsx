
const reviews = [
  { name: "Ayesha", text: "Worth the price! Lovely fabric and fast shipping." },
  { name: "Zainab", text: "Excellent service and quality. Highly recommend." },
  { name: "Sana", text: "Beautiful finish and color as shown." },
];

export default function Testimonials() {
  return (
    <section className="py-10">
      <h3 className="text-xl font-semibold text-center mb-6">
        What Our Customers Love About Us
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((r, idx) => (
          <div key={idx} className="bg-white p-6 rounded shadow">
            <div className="text-3xl text-brand-600 mb-3">“</div>
            <p className="text-sm text-gray-700">{r.text}</p>
            <div className="mt-4 font-semibold">{r.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
