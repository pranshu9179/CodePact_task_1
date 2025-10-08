export default function BestSellers(){
const products = new Array(4).fill(0).map((_,i)=>({
id:i+1,
title: ['Bamboo Jersey Hijab','Shimmer Chiffon','Muna Satin Hijab','Basic cotton hijab'][i],
price: [599,799,899,299][i],
img: `https://picsum.photos/seed/bs${i}/480/640`
}))


return (
<section className="py-10">
<h3 className="text-2xl font-serif text-center mb-6">OUR BEST SELLERS</h3>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
{products.map(p=> (
<article key={p.id} className="bg-white rounded shadow p-3 hover:shadow-lg transition">
<div className="h-56 overflow-hidden rounded">
<img src={p.img} alt="product" className="w-full h-full object-cover transform hover:scale-105 transition" />
</div>
<h4 className="mt-3 font-semibold">{p.title}</h4>
<div className="text-sm text-gray-600 mt-1">₹{p.price}</div>
<div className="mt-3 flex justify-between items-center">
<button className="text-sm px-3 py-1 border rounded">View</button>
<button className="bg-brand-600 text-white px-3 py-1 rounded">Add to Cart</button>
</div>
</article>
))}
</div>
</section>
)
}