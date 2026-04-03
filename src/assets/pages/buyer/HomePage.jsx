import { useEffect, useState } from "react";
import { aiAPI, productAPI } from "../../../services/apiHelpers";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { AlertCircle, Search, Sparkles, ArrowRight } from "lucide-react";
import ProductCard from "../../components/ProductCard";

export default function HomePage() {
  const navigate = useNavigate();

  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [loadingAI, setLoadingAI] = useState(false);
  const [loadingSearch, setLoadingSearch] = useState(false);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoadingAI(true);
        const products = await aiAPI.getRecommendations();
        setAiRecommendations(products.data?.products || []);
      } catch {
        toast.error("Failed to load recommendations");
      } finally {
        setLoadingAI(false);
      }
    };

    fetchRecommendations();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      setLoadingSearch(true);
      setSearchResults([]);

      const res = await productAPI.aiSearch(searchQuery.trim());
      const products =
        res.data?.products && Array.isArray(res.data.products)
          ? res.data.products
          : Array.isArray(res.data)
            ? res.data
            : [];

      setSearchResults(products);
    } catch (err) {
      console.error("Search error:", err);
      toast.error("Search failed");
      setSearchResults([]);
    } finally {
      setLoadingSearch(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/30 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-indigo-200 mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            AI-assisted discovery
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Smart shopping, simplified
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            Describe what you need in plain language. We search the catalog and
            match intent—not just keywords.
          </p>

          <form
            onSubmit={handleSearch}
            className="max-w-2xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-2xl bg-white/10 p-2 backdrop-blur-md border border-white/10"
          >
            <div className="flex flex-1 items-center gap-2 px-3 min-h-[48px]">
              <Search size={20} className="text-indigo-200 shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. wireless headphones under fifty dollars"
                className="flex-1 bg-transparent text-white placeholder:text-slate-400 focus:outline-none text-base"
              />
            </div>
            <button
              type="submit"
              disabled={loadingSearch}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-slate-900 px-6 py-3 text-sm font-semibold hover:bg-slate-100 disabled:opacity-60 transition-colors"
            >
              {loadingSearch ? "Searching…" : "Search"}
              <ArrowRight className="h-4 w-4 sm:hidden" />
            </button>
          </form>
          <p className="mt-4 text-sm text-slate-400">
            Short phrases use quick search; longer descriptions use AI routing.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {searchResults.length > 0 && (
          <>
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Search results
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  {searchResults.length} item{searchResults.length !== 1 ? "s" : ""}{" "}
                  found
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchResults([]);
                  setSearchQuery("");
                }}
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Clear
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {searchResults.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </>
        )}

        {!loadingSearch && searchQuery && searchResults.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm mb-12">
            <p className="text-slate-600 mb-4">
              No products matched your search. Try the full{" "}
              <Link
                to="/product"
                className="font-medium text-slate-900 underline underline-offset-4"
              >
                shop
              </Link>{" "}
              or rephrase your query.
            </p>
          </div>
        )}

        {searchResults.length === 0 && (
          <>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                  Recommended for you
                </h2>
                <p className="text-slate-600 text-sm mt-1">
                  Based on your activity and what shoppers like you viewed
                </p>
              </div>
              <Link
                to="/product"
                className="hidden sm:inline-flex items-center text-sm font-medium text-slate-900 hover:text-slate-600"
              >
                Browse all
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {loadingAI ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-slate-200 bg-white overflow-hidden animate-pulse"
                  >
                    <div className="h-72 bg-slate-200" />
                    <div className="p-4 space-y-3">
                      <div className="h-5 bg-slate-200 rounded w-4/5" />
                      <div className="h-4 bg-slate-200 rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : aiRecommendations.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 md:p-14 text-center shadow-sm">
                <AlertCircle className="h-14 w-14 text-amber-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  No personalized picks yet
                </h3>
                <p className="text-slate-600 max-w-md mx-auto mb-8">
                  Recommendations improve as you browse and order. Explore the
                  catalog to get started.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/product")}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-6 py-3 text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Shop now
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
