import { useEffect, useState } from "react";
import { aiAPI, productAPI } from "../../../services/apiHelpers";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function HomePage() {
  const navigate = useNavigate();

  // -----------------------------
  // STATE
  // -----------------------------
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [loadingAI, setLoadingAI] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);

  // -----------------------------
  // FETCH AI RECOMMENDATIONS
  // -----------------------------
  useEffect(() => {
    const fetchAIRecommendations = async () => {
      try {
        setLoadingAI(true);
        const res = await aiAP.getRecommendations();
        console.log(res);
        // normalize
        const products = res.data?.products || [];
        setAiRecommendations(products);
      } catch (err) {
        toast.error(err);
        setAiRecommendations([]);
      } finally {
        setLoadingAI(false);
      }
    };

    fetchAIRecommendations();
  }, []);

  // -----------------------------
  // AI / MONGO SEARCH
  // -----------------------------
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      setLoadingSearch(true);

      const res = await productAPI.aiSearch({ query: searchQuery });

      let products = [];

      // Mongo-style response
      if (res.data?.products && Array.isArray(res.data.products)) {
        products = res.data.products;
      }
      // AI-style response (array directly)
      else if (Array.isArray(res.data)) {
        products = res.data;
      }

      setSearchResults(products);
    } catch (err) {
      console.error("AI search error:", err);
      setSearchResults([]);
    } finally {
      setLoadingSearch(false);
    }
  };

  // -----------------------------
  // RENDER PRODUCT CARD (NO IMAGE)
  // -----------------------------
  const ProductCard = ({ product }) => (
    <div
      className="border rounded-lg p-4 hover:shadow-md transition cursor-pointer"
      onClick={() => navigate(`/product/${product._id}`)}
    >
      <h3 className="font-semibold text-gray-800">{product.name}</h3>
      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{product.desc}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="font-bold text-blue-600">
          ${Number(product.price).toFixed(2)}
        </span>
        <span className="text-xs text-gray-500">Stock: {product.quantity}</span>
      </div>
    </div>
  );

  // -----------------------------
  // UI
  // -----------------------------
  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================= HERO ================= */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">
            Smart Shopping Powered by AI
          </h1>
          <p className="text-lg mb-8 text-blue-100">
            Search naturally. Discover intelligently.
          </p>

          <form
            onSubmit={handleSearch}
            className="max-w-2xl mx-auto flex gap-2"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Describe what you want (e.g. cheap running shoes)"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-black px-6 py-3 rounded-lg font-medium hover:bg-gray-900"
            >
              Search
            </button>
          </form>

          {loadingSearch && (
            <p className="mt-4 text-sm text-blue-100">
              AI is analyzing your request…
            </p>
          )}
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* -------- SEARCH RESULTS -------- */}
        {searchResults.length > 0 && (
          <>
            <h2 className="text-2xl font-semibold mb-6">Search Results</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {searchResults.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </>
        )}

        {/* -------- NO SEARCH RESULTS -------- */}
        {!loadingSearch && searchQuery && searchResults.length === 0 && (
          <p className="text-center text-gray-500 mt-12">
            No products found for your search.
          </p>
        )}

        {/* -------- AI RECOMMENDATIONS -------- */}
        {searchResults.length === 0 && (
          <>
            <div className="flex items-center justify-between mb-6 mt-12">
              <h2 className="text-2xl font-semibold">AI Picks for You</h2>
              <span className="text-sm text-gray-500">
                Personalized recommendations
              </span>
            </div>

            {loadingAI ? (
              <p className="text-gray-500">Loading AI recommendations…</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {aiRecommendations.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
