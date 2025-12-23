import { useEffect, useState } from "react";
import { aiAPI } from "../../../services/apiHelpers";
import toast from "react-hot-toast";
import ProductCard from "../../components/ProductCard";
import TrendingProducts from "../../components/TrendingProducts";
import logo from "../../images/hero-i.jpg";

const Home = () => {
  const [aiRecommendations, setAiRecommendations] = useState([]); // initial AI picks
  const [searchResults, setSearchResults] = useState([]); // user search
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);


useEffect(() => {
  const fetchAiRecommendations = async () => {
    try {
      const res = await aiAPI.getRecommendations();
      setAiRecommendations(res.data?.products || []);
    } catch (err) {
      toast.error(err.message);
    }
  };
  fetchAiRecommendations();
}, []);


  // Debounce search input
 useEffect(() => {
   if (!search) return;

   const timeout = setTimeout(async () => {
     setLoading(true);
     try {
       const res = await aiAPI.searchProducts({ query: search });
       setSearchResults(res.data?.products || []);
     } catch (err) {
       toast.error(err.message);
     } finally {
       setLoading(false);
     }
   }, 700);

   return () => clearTimeout(timeout);
 }, [search]);


  return (
    <div className="font-sans">
      {/* Hero */}
      <section className="relative bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight tracking-wide text-gray-900">
              Discover Top Quality Products
            </h1>
            <p className="text-gray-600 text-lg md:text-xl">
              Let our AI find the perfect products for you.
            </p>
            <div className="flex gap-4 flex-col sm:flex-row">
              <input
                type="text"
                placeholder="Describe what you want..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 border rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src={logo}
              alt="Hero"
              className="rounded-lg shadow-lg max-h-96 w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* AI Recommendations / Search Results */}
      <section className="py-12 px-6 md:px-10 bg-gradient-to-b from-white to-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wide text-gray-900">
            {search ? "Search Results" : "AI Recommendations"}
          </h2>
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            {search
              ? "Products found by our AI based on your query"
              : "Products specially recommended for you by our AI system"}
          </p>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : search ? (
          searchResults.length > 0 ? (
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {searchResults.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">No products found.</p>
          )
        ) : aiRecommendations.length > 0 ? (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {aiRecommendations.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                badge="AI Pick"
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No products found.</p>
        )}
      </section>

      {/* Trending and other sections */}
      <TrendingProducts />
    </div>
  );
};

export default Home;
