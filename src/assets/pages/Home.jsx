import logo from "../images/hero-i.jpg";
import nike from "../images/icons/brand-nike-svgrepo-com.svg";
import apple from "../images/icons/apple-svgrepo-com.svg";
import adidas from "../images/icons/adidas-4-logo-svgrepo-com.svg";
import microsoft from "../images/icons/microsoft-windows-svgrepo-com.svg";
import samsung from "../images/icons/samsung-svgrepo-com.svg";
import sony from "../images/icons/sony-2-logo-svgrepo-com.svg";
import hp from "../images/icons/hp-svgrepo-com.svg";
import dell from "../images/icons/dell-2-logo-svgrepo-com.svg";
import lenovo from "../images/icons/lenovo-svgrepo-com.svg";
import shoe from "../images/shoe.jpg";
import { Star } from "lucide-react";

const Home = () => {
  return (
    <>
      <div>
        <section className="hero bg-gray-200 py-25 px-8 grid grid-cols-2 gap-8">
          <div className="flex flex-col justify-between">
            <h1 className="text-6xl font-bold uppercase pb-5 tracking-wide">
              Lorem ipsum dolor sit amet consectetur.
            </h1>
            <p className="text-sm text-gray-500">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. At
              assumenda ratione quibusdam quod qui vel quas nulla architecto
              dolores placeat ipsa dolorum illo, sit exercitationem itaque
              commodi pariatur. Exercitationem, cupiditate?
            </p>
            <button className="cursor-pointer bg-black text-white py-3 mt-4 hover:bg-gray-800 w-fit px-15 rounded-full">
              Shop Now
            </button>
            <div className="flex mt-8">
              <span className="px-6">
                <h1 className="text-5xl">200+</h1>
                <p className="text-sm text-gray-500">International Brands</p>
              </span>
              <span className="border-x px-6 border-x-gray-400">
                <h1 className="text-5xl">2,000+</h1>
                <p className="text-sm text-gray-500">High quality products</p>
              </span>
              <span className="px-6">
                <h1 className="text-5xl">30,000+</h1>
                <p className="text-sm text-gray-500">Happy Customers</p>
              </span>
            </div>
          </div>
          <div className="items-center mx-auto">
            <img className="rounded-lg h-120 " src={logo} alt="" />
          </div>
        </section>
        <div className="bg-white py-6 overflow-hidden relative">
          {/* Gradient fade edges (optional) */}
          <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <ul className="flex gap-20 animate-marquee items-center whitespace-nowrap">
            {[nike, apple, adidas, hp, samsung, sony, microsoft, lenovo, dell]
              .concat([
                nike,
                apple,
                adidas,
                hp,
                samsung,
                sony,
                microsoft,
                lenovo,
                dell,
              ])
              .map((brand, index) => (
                <li key={index} className="flex-shrink-0">
                  <img
                    src={brand}
                    alt="brand logo"
                    className="h-10 opacity-90 hover:opacity-100 transition duration-300"
                  />
                </li>
              ))}
          </ul>
        </div>
        <section className="ai py-12 px-6 md:px-10 bg-linear-to-b from-white to-gray-100 font-sans">
          {/* Heading */}
          <div className="text-center  mb-10">
            <h1 className="text-4xl md:text-5xl font-bold uppercase text-gray-900 tracking-wide relative inline-block">
              AI Recommendations
            </h1>
            <p className="text-gray-600 mt-2 text-sm md:text-base">
              Products specially recommended for you by our AI system
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[1, 2, 3, 4].map((_, idx) => (
              <div key={idx} className="relative group">
                {/* Product Card */}
                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-2 transition duration-300">
                  <div className="h-80 flex items-center justify-center bg-gray-100 p-3 relative">
                    <img
                      className="rounded-md max-h-full"
                      src={shoe}
                      alt="Product"
                    />
                    {/* AI Tag */}
                    <span className="absolute top-3 left-3 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded">
                      AI Pick
                    </span>
                  </div>
                  {/* Product Info */}
                  <div className="p-4 flex flex-col gap-2">
                    <h2 className="text-lg font-semibold text-gray-800 hover:text-black transition">
                      Lorem ipsum dolor sit.
                    </h2>

                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          size={16}
                          className={`${
                            i <= 4
                              ? "text-yellow-400 fill-yellow-300"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                      <span className="text-gray-500 text-sm">(123)</span>
                    </div>

                    {/* Price */}
                    <div className="text-lg font-bold text-gray-900">
                      $129.99
                    </div>

                    {/* Add to Cart */}
                    <button className="mt-2 bg-black text-sm text-white py-2 px-4 rounded-md hover:bg-gray-800 transition">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="flex justify-center mt-10">
            <button className="border py-3 text-sm font-medium hover:bg-black hover:text-white px-10 rounded-full border-gray-300 transition">
              View All
            </button>
          </div>
        </section>
        <section className="new py-10 m-10 font-bold border-b border-gray-300 text-4xl">
          <h1 className="text-center ">NEW ARRIVALS</h1>
          <div className="grid m-10 gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <div className="">
              {/* Product Card */}
              <div className="bg-gray-200 rounded-md overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="h-80 flex items-center justify-center bg-gray-100 p-3">
                  <img
                    className="rounded-md max-h-full"
                    src={shoe}
                    alt="Product"
                  />
                </div>
                {/* Product Info */}
                <div className="p-4 flex flex-col gap-2">
                  <h2 className="text-lg font-semibold text-gray-800 hover:text-black transition">
                    Lorem ipsum dolor sit.
                  </h2>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={15}
                        className={`${
                          i <= 4
                            ? "text-yellow-400 fill-yellow-300"
                            : "text-gray-300 "
                        }`}
                      />
                    ))}
                    <span className="text-gray-600 text-sm">(123)</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900">$129.99</div>
                  <button className="mt-2 bg-black text-sm text-white py-2 px-4 rounded-md hover:bg-gray-800 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
            <div className="">
              {/* Product Card */}
              <div className="bg-gray-200 rounded-md overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="h-80 flex items-center justify-center bg-gray-100 p-3">
                  <img
                    className="rounded-md max-h-full"
                    src={shoe}
                    alt="Product"
                  />
                </div>
                {/* Product Info */}
                <div className="p-4 flex flex-col gap-2">
                  <h2 className="text-lg font-semibold text-gray-800 hover:text-black transition">
                    Lorem ipsum dolor sit.
                  </h2>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={15}
                        className={`${
                          i <= 4
                            ? "text-yellow-400 fill-yellow-300"
                            : "text-gray-300 "
                        }`}
                      />
                    ))}
                    <span className="text-gray-600 text-sm">(123)</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900">$129.99</div>
                  <button className="mt-2 bg-black text-sm text-white py-2 px-4 rounded-md hover:bg-gray-800 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
            <div className="">
              {/* Product Card */}
              <div className="bg-gray-200 rounded-md overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="h-80 flex items-center justify-center bg-gray-100 p-3">
                  <img
                    className="rounded-md max-h-full"
                    src={shoe}
                    alt="Product"
                  />
                </div>
                {/* Product Info */}
                <div className="p-4 flex flex-col gap-2">
                  <h2 className="text-lg font-semibold text-gray-800 hover:text-black transition">
                    Lorem ipsum dolor sit.
                  </h2>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={15}
                        className={`${
                          i <= 4
                            ? "text-yellow-400 fill-yellow-300"
                            : "text-gray-300 "
                        }`}
                      />
                    ))}
                    <span className="text-gray-600 text-sm">(123)</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900">$129.99</div>
                  <button className="mt-2 bg-black text-sm text-white py-2 px-4 rounded-md hover:bg-gray-800 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
            <div className="">
              {/* Product Card */}
              <div className="bg-gray-200 rounded-md overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="h-80 flex items-center justify-center bg-gray-100 p-3">
                  <img
                    className="rounded-md max-h-full"
                    src={shoe}
                    alt="Product"
                  />
                </div>
                {/* Product Info */}
                <div className="p-4 flex flex-col gap-2">
                  <h2 className="text-lg font-semibold text-gray-800 hover:text-black transition">
                    Lorem ipsum dolor sit.
                  </h2>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={15}
                        className={`${
                          i <= 4
                            ? "text-yellow-400 fill-yellow-300"
                            : "text-gray-300 "
                        }`}
                      />
                    ))}
                    <span className="text-gray-600 text-sm">(123)</span>
                  </div>
                  <div className="text-lg font-bold text-gray-900">$129.99</div>
                  <button className="mt-2 bg-black text-sm text-white py-2 px-4 rounded-md hover:bg-gray-800 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="justify-center my-5 flex">
            <button className="border py-3 text-sm font-normal hover:bg-black hover:text-white px-15 rounded-full border-gray-200">
              View All
            </button>
          </div>
        </section>
        <section className="trending py-12 px-6 md:px-10 bg-gray-50 font-sans">
          {/* Heading */}
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold uppercase text-gray-900 tracking-wide relative inline-block">
              Trending Products
              <span className="absolute left-0 bottom-0 w-16 h-1 bg-yellow-400 rounded-full animate-pulse"></span>
            </h1>
            <p className="text-gray-600 mt-2 text-sm md:text-base">
              Popular products across the internet, hand-picked for you
            </p>
          </div>

          {/* Trending List */}
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[
              {
                name: "Wireless Noise-Canceling Headphones",
                reason: "High demand due to latest audio tech release",
              },
              {
                name: "Smart Home LED Bulbs",
                reason: "Trending for energy efficiency and automation",
              },
              {
                name: "Portable Solar Chargers",
                reason: "Eco-friendly and travel essential",
              },
              {
                name: "AI Writing Assistant Subscriptions",
                reason: "Surge in content creation demand",
              },
              {
                name: "Electric Scooters",
                reason: "Popular urban commuting solution",
              },
              {
                name: "Fitness Smartwatches",
                reason: "Health and activity tracking boom",
              },
              {
                name: "3D Printing Pens",
                reason: "Trending for creative DIY projects",
              },
              {
                name: "Streaming Service Subscriptions",
                reason: "Spike due to new popular shows and series",
              },
            ].map((product, idx) => (
              <div
                key={idx}
                className="bg-white p-5 rounded-lg shadow-md hover:shadow-xl transition duration-300 flex flex-col gap-2"
              >
                <h2 className="text-lg font-semibold text-gray-800 hover:text-black transition">
                  {product.name}
                </h2>
                <p className="text-gray-600 text-sm">{product.reason}</p>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="flex justify-center mt-10">
            <button className="border py-3 text-sm font-medium hover:bg-black hover:text-white px-10 rounded-full border-gray-300 transition">
              View All Trending
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
