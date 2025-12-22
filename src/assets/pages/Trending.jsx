import { Sparkles, TrendingUp, Globe,Activity } from "lucide-react";
import TrendingHero from "../components/TrendingHero";
import shoe from "../images/shoe.jpg"

const trends = [
  {
    name: "AI Resume Review Tools",
    category: "Productivity",
    reason: "Increased demand due to global hiring slowdown",
    source: "Web trend analysis",
  },
  {
    name: "Smart Home Energy Monitors",
    category: "IoT",
    reason: "Rising energy costs and sustainability concerns",
    source: "Social media signals",
  },
  {
    name: "Portable Solar Power Banks",
    category: "Electronics",
    reason: "High travel demand and eco-conscious usage",
    source: "E-commerce trend scraping",
  },
  {
    name: "AI Note-Taking Assistants",
    category: "Education",
    reason: "Rapid adoption among students and remote workers",
    source: "AI market inference",
  },
];
const products = [
  {
    name: "Portable Espresso Maker",
    price: "89.99",
    image: shoe,
  },
  {
    name: "Sleep Tracking Ring",
    price: "199.00",
    image: shoe,
  },
  {
    name: "Standing Desk Converter",
    price: "149.50",
    image: shoe,
  },
  {
    name: "Standing Desk Converter",
    price: "149.50",
    image: shoe,
  },
];

function Trending() {
  return (
    <>
      <TrendingHero />
      <section className="px-10 py-14 border-b border-gray-200">
        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <Activity className="signal-pulse text-purple-500" size={20} />
          <h2 className="text-3xl font-bold uppercase">
            Trending Products (AI-Detected)
          </h2>
        </div>

        {/* Trending List */}
        <div className=" grid grid-cols-2 gap-3">
          {trends.map((item, index) => (
            <div
              key={index}
              className="group flex gap-6 p-6 rounded-lg border border-gray-200 hover:border-purple-400 transition"
            >
              {/* Index */}
              <span className="text-2xl font-bold text-gray-300 group-hover:text-purple-500">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-gray-100 uppercase">
                    {item.category}
                  </span>
                </div>

                <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                  {item.reason}
                </p>

                <div className="mt-2 text-xs text-gray-400">
                  Source: {item.source}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="px-10 py-16 bg-gray-50">
        {/* Header */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold uppercase">Related Products</h2>
          <p className="text-gray-600 mt-2 max-w-xl">
            These products are matched by AI based on current trending signals
            across the internet.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product, index) => (
            <div
              key={index}
              className="group bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition"
            >
              {/* Image */}
              <div className="h-56 bg-gray-100 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full object-contain group-hover:scale-105 transition-transform"
                />
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-800">{product.name}</h3>
                <p className="mt-2 text-lg font-bold">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Trending;
