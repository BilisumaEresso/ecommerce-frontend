import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  TrendingUp,
  Clock,
  Star,
  ShoppingBag,
  Tag,
  Filter,
  Zap,
  RefreshCw,
  AlertCircle,
  ChevronRight,
} from "lucide-react";
import ProductCard from "../../components/ProductCard";
import { useAuth } from "../../context/AuthContext";
import { aiAPI } from "../../../services/apiHelpers";
import toast from "react-hot-toast";

const AIPicksPage = () => {
  const [recommendations, setRecommendations] = useState({
    aiPicks: [],
    systemPicks: [],
    strategy: "",
    reason: "",
    confidence: 0,
    loading: true,
    error: null,
    lastUpdated: null,
    nextRefresh: null,
    message: ""
  });
  const { user } = useAuth();

  const fetchRecommendations = async () => {
    try {
      setRecommendations((prev) => ({ ...prev, loading: true, error: null }));
      const response = await aiAPI.getRecommendations();
      if (response.data.status) {
        setRecommendations({
          aiPicks: response.data.aiPicks || [],
          systemPicks: response.data.systemPicks || [],
          strategy: response.data.strategy || "Personalized",
          reason: response.data.reason || "",
          confidence: response.data.confidence || 0,
          loading: false,
          error: null,
          lastUpdated: response.data.updatedAt,
          expiresAt: response.data.expiresAt,
          nextRefresh: response.data.nextRefresh,
          message: response.data.message || ""
        });
      } else {
        setRecommendations((prev) => ({
          ...prev,
          loading: false,
          error: response.data.message || "No recommendations available",
        }));
      }
    } catch (error) {
      console.error("Fetch recommendations error:", error);
      toast.error("Failed to fetch recommendations");
      setRecommendations((prev) => ({
        ...prev,
        loading: false,
        error:
          error.response?.data?.message || "Failed to load AI recommendations",
      }));
    }
  };

  useEffect(() => {
    if (user) {
      fetchRecommendations();
    } else {
      setRecommendations((prev) => ({ ...prev, loading: false }));
    }
  }, [user]);
console.log(recommendations)
  const getStrategyIcon = (strategy) => {
    if (!strategy) return <Sparkles className="h-4 w-4" />;
    switch (strategy.toLowerCase()) {
      case "popular":
        return <TrendingUp className="h-4 w-4" />;
      case "trending":
        return <Zap className="h-4 w-4" />;
      case "recent":
        return <Clock className="h-4 w-4" />;
      default:
        return <Sparkles className="h-4 w-4" />;
    }
  };

  const getStrategyColor = (strategy) => {
    if (!strategy) return "bg-indigo-100 text-indigo-700";
    switch (strategy.toLowerCase()) {
      case "popular":
        return "bg-orange-100 text-orange-700";
      case "trending":
        return "bg-purple-100 text-purple-700";
      case "recent":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-indigo-100 text-indigo-700";
    }
  };

  if (recommendations.loading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-[400px] skeleton opacity-50" />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 mb-10">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-10 skeleton rounded-full w-32" />
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
                <div className="aspect-4/5 skeleton" />
                <div className="p-4 space-y-3">
                  <div className="h-4 skeleton rounded w-3/4" />
                  <div className="h-4 skeleton rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (recommendations.error) {
    return (
      <div className="min-h-screen bg-slate-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <AlertCircle className="h-16 w-16 text-red-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Failed to Load Recommendations
            </h2>
            <p className="text-gray-600 mb-6">Server is too busy, please again after <strong>5</strong> minutes</p>
            <button
              onClick={fetchRecommendations}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center mx-auto"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-slate-950 text-white min-h-[420px] flex items-center">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[40%] -left-[10%] w-[70%] h-[80%] rounded-full bg-indigo-600/10 blur-[120px] animate-pulse" />
          <div className="absolute -bottom-[40%] -right-[10%] w-[70%] h-[80%] rounded-full bg-purple-600/10 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
          <div className="flex items-center gap-3 mb-6 animate-in fade-in slide-in-from-left-4 duration-700">
            <Sparkles className="h-6 w-6 text-indigo-400" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-300/90">
              AI Intelligent Curation
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight animate-in fade-in slide-in-from-left-4 duration-700 delay-100">
            AI Picks <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400">
              Just For You
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed font-medium animate-in fade-in slide-in-from-left-4 duration-700 delay-200">
            Personalized recommendations based on your unique style,
            browsing history, and real-time trending patterns.
          </p>

          {recommendations.reason && (
            <div className="mb-8 p-4 bg-white/5 border border-white/10 rounded-2xl max-w-2xl animate-in fade-in slide-in-from-left-4 duration-700 delay-250">
              <p className="text-indigo-200 font-medium italic">
                "{recommendations.reason}"
              </p>
            </div>
          )}

          {/* Strategy Info */}
          <div className="flex flex-wrap items-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <div
              className={`glass-dark px-5 py-2.5 rounded-2xl flex items-center shadow-xl border border-white/10`}
            >
              <div className="p-1.5 rounded-lg bg-indigo-500/20 mr-3">
                {getStrategyIcon(recommendations.strategy)}
              </div>
              <span className="font-bold text-sm tracking-wide uppercase">
                {recommendations.strategy} Optimization
              </span>
            </div>

            <div className="flex items-center gap-4 glass-dark px-5 py-2.5 rounded-2xl border border-white/10 shadow-xl">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Confidence
              </span>
              <div className="flex items-center gap-3">
                <div className="w-24 bg-white/10 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-linear-to-r from-indigo-400 to-purple-400 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${recommendations.confidence * 100}%` }}
                  />
                </div>
                <span className="text-sm font-black text-indigo-300">
                  {(recommendations.confidence * 100).toFixed(0)}%
                </span>
              </div>
            </div>

            {recommendations.lastUpdated && (
              <div className="text-xs font-bold text-slate-500 flex items-center uppercase tracking-widest">
                <Clock className="h-3.5 w-3.5 mr-2 text-indigo-400" />
                Updated {new Date(recommendations.lastUpdated).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            )}

            <button
              type="button"
              onClick={fetchRecommendations}
              className="ml-auto inline-flex items-center gap-2 rounded-2xl bg-white text-slate-950 px-6 py-3 text-sm font-black hover:bg-indigo-50 transition-all active:scale-95 shadow-lg"
            >
              <RefreshCw className={`h-4 w-4 ${recommendations.loading ? 'animate-spin' : ''}`} />
              Re-generate
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Filter Chips */}
        <div className="flex flex-wrap gap-3 mb-12">
          <button className="px-6 py-2.5 bg-slate-900 text-white rounded-full flex items-center font-bold text-sm shadow-lg shadow-slate-200">
            <Filter className="h-4 w-4 mr-2" />
            All Picks
            <span className="ml-3 bg-white/20 px-2 py-0.5 rounded-full text-[10px]">
              {recommendations.aiPicks.length + recommendations.systemPicks.length}
            </span>
          </button>

          {[
            "Trending Now",
            "Best Sellers",
            "Based on History",
            "New Arrivals",
          ].map((filter) => (
            <button
              key={filter}
              className="px-6 py-2.5 bg-white border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 rounded-full text-slate-600 hover:text-indigo-600 font-bold text-sm transition-all shadow-sm"
            >
              {filter}
            </button>
          ))}
        </div>

        {/* AI Products Section */}
        <div className="mb-20">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                AI Personalized Picks
              </h2>
              <p className="text-slate-500 mt-1 font-medium italic">
                Hand-picked by our AI based on your unique style
              </p>
            </div>
            {recommendations.message && (
              <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
                {recommendations.message}
              </span>
            )}
          </div>

          {recommendations.aiPicks.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-8">
              {recommendations.aiPicks.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  badge="AI Pick"
                />
              ))}
            </div>
          ) : (
            <div className="bg-slate-50 rounded-[32px] p-12 text-center border-2 border-dashed border-slate-200">
              <Sparkles className="h-10 w-10 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-600">No AI picks available yet</h3>
              <p className="text-slate-400 text-sm max-w-xs mx-auto mt-2">
                Keep shopping and interacting with the store to help the AI understand your style better!
              </p>
            </div>
          )}
        </div>

        {/* System Recommendations Section */}
        <div className="mb-20">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                Trending & Popular
              </h2>
              <p className="text-slate-500 mt-1 font-medium italic">
                Our most loved items across the platform
              </p>
            </div>
            <Link
              to="/product"
              className="group inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-bold text-sm"
            >
              Explore Full Catalog
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-8">
            {recommendations.systemPicks.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                badge="Popular"
              />
            ))}
          </div>
        </div>

        {/* Stats - Modernized */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-2">Curated Total</p>
                <p className="text-4xl font-black text-slate-900">
                  {recommendations.aiPicks.length + recommendations.systemPicks.length}
                  <span className="text-lg text-slate-300 font-bold ml-1">Products</span>
                </p>
              </div>
              <div className="p-3 bg-amber-50 rounded-2xl">
                <Star className="h-6 w-6 text-amber-500 fill-amber-500" />
              </div>
            </div>
          </div>

                <div className="glass p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-2">Average Price</p>
                      <p className="text-4xl font-black text-slate-900">
                        $
                        {( (recommendations.aiPicks.length + recommendations.systemPicks.length) > 0
                          ? [...recommendations.aiPicks, ...recommendations.systemPicks].reduce(
                              (acc, p) => acc + Number(p.price || 0),
                              0
                            ) / (recommendations.aiPicks.length + recommendations.systemPicks.length)
                          : 0
                        ).toFixed(0)}
                      </p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-2xl">
                      <ShoppingBag className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </div>

                <div className="glass p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.15em] mb-2">Variety</p>
                      <p className="text-4xl font-black text-slate-900">
                        {
                          new Set(
                            [...recommendations.aiPicks, ...recommendations.systemPicks]
                              .map((p) => p.category?.name)
                              .filter(Boolean)
                          ).size
                        }
                        <span className="text-slate-300 font-bold ml-1 text-xs">Categories</span>
                      </p>
                    </div>
                    <div className="p-3 bg-purple-50 rounded-2xl">
                      <Tag className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
          </div>
        </div>

        {/* AI Explanation Integrated Section */}
        <div className="relative overflow-hidden bg-slate-950 rounded-[48px] p-10 md:p-16 text-white shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 blur-[100px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 blur-[100px] -ml-48 -mb-48" />

          <div className="relative flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-black uppercase tracking-widest mb-6">
                <Zap className="h-3 w-3" />
                Powered by Neural Search
              </div>
              <h3 className="text-3xl md:text-4xl font-black mb-6 leading-tight">
                How our AI <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-400">curates your feed</span>
              </h3>
              <p className="text-slate-400 text-lg leading-relaxed font-medium mb-8">
                Our intelligence engine analyzes millions of data points—from your interaction
                velocity to community-wide trending signals—to predict exactly what you'll love next.
              </p>

              <div className="flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-950 bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                      {i === 4 ? '+10k' : `U${i}`}
                    </div>
                  ))}
                </div>
                <div className="text-sm font-bold text-slate-500">
                  Trusted by thousands of shoppers
                </div>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Behavioral Mapping", desc: "We map your intent beyond simple keywords.", icon: <Star className="h-5 w-5" /> },
                { title: "Global Trends", desc: "Real-time updates from worldwide fashion hubs.", icon: <Zap className="h-5 w-5" /> },
                { title: "Price Optimization", desc: "Matches you with high-value products in your range.", icon: <ShoppingBag className="h-5 w-5" /> },
                { title: "Discovery Engine", desc: "Introduces you to brands you'll actually like.", icon: <Sparkles className="h-5 w-5" /> }
              ].map((item, idx) => (
                <div key={idx} className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/5 hover:border-white/10 transition-colors">
                  <div className="text-indigo-400 mb-3">{item.icon}</div>
                  <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPicksPage;
