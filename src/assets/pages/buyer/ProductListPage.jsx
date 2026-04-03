import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  X,
  Sparkles,
  Tag,
  DollarSign,
  Calendar,
  Star,
  ShoppingCart,
  ChevronRight,
  Sliders,
  RefreshCw,
  Package,
  ArrowUpDown,
  Grid,
  List,
  Zap,
} from "lucide-react";
import ProductCard from "../../components/ProductCard";
import { categoryAPI, productAPI, cartAPI } from "../../../services/apiHelpers";
import { debounce } from "lodash";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

const ProductListPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(12);
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'list'
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [aiSearchEnabled, setAiSearchEnabled] = useState(false);

  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [sortOption, setSortOption] = useState("newest");
  const [dateRange, setDateRange] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [ratingFilter, setRatingFilter] = useState(0);

  // AI Search Results
  const [aiSearchResult, setAiSearchResult] = useState(null);
  const [isAiSearching, setIsAiSearching] = useState(false);

  // Fetch initial data
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Apply filters when dependencies change
  useEffect(() => {
    applyFilters();
  }, [
    searchQuery,
    selectedCategory,
    priceRange,
    sortOption,
    dateRange,
    inStockOnly,
    ratingFilter,
    products,
    aiSearchResult,
    aiSearchEnabled,
  ]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll();
      if (response.data.status) {
        setProducts(response.data.products);
        setFilteredProducts(response.data.products);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Load failed");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll();

      if (response.data.categories) {
        setCategories(response.data.categories);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Load failed");
    }
  };

  const performAiSearch = useCallback(
    debounce(async (query) => {
      if (!query.trim() || query.trim().split(" ").length <= 3) {
        setAiSearchResult(null);
        return;
      }

      try {
        setIsAiSearching(true);
        const response = await productAPI.aiSearch(query);

        if (response.data) {
          setAiSearchResult({
            strategy: response.data.aiResult?.strategy || "AI Search",
            keywords: response.data.aiResult?.keywords || [],
            filters: response.data.aiResult?.filters || {},
            products: response.data.products || [],
          });

          // Update filtered products with AI results
          if (response.data.products && response.data.products.length > 0) {
            setFilteredProducts(response.data.products);
          }
        }
      } catch (err) {
        toast.error(
          err.response?.data?.message || err.message || "AI search failed"
        );
      } finally {
        setIsAiSearching(false);
      }
    }, 1000),
    []
  );

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    // Enable AI search for complex queries
    const isComplex = query.trim().split(" ").length > 3;
    setAiSearchEnabled(isComplex);

    if (isComplex) {
      performAiSearch(query);
    } else {
      setAiSearchResult(null);
    }
  };

  const averagePrice = filteredProducts.length
    ? (
        filteredProducts.reduce((sum, p) => sum + Number(p.price || 0), 0) /
        filteredProducts.length
      ).toFixed(2)
    : "0.00";

  const applyFilters = () => {
    let result = [...products];

    // Apply AI search results if available
    if (aiSearchResult && aiSearchEnabled) {
      result = aiSearchResult.products || result;
    }

    // Apply text search (if not using AI or as fallback)
    if (searchQuery && (!aiSearchEnabled || !aiSearchResult)) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (product) =>
          product.name?.toLowerCase().includes(query) ||
          product.desc?.toLowerCase().includes(query) ||
          product.category?.name?.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (selectedCategory) {
      result = result.filter(
        (product) => product.category?._id === selectedCategory
      );
    }

    // Apply price filter
    if (priceRange.min) {
      result = result.filter(
        (product) => product.price >= parseFloat(priceRange.min)
      );
    }
    if (priceRange.max) {
      result = result.filter(
        (product) => product.price <= parseFloat(priceRange.max)
      );
    }

    // Apply stock filter
    if (inStockOnly) {
      result = result.filter((product) => (product.quantity || 0) > 0);
    }

    // Apply rating filter
    if (ratingFilter > 0) {
      result = result.filter(
        (product) => (product.averageRating || 0) >= ratingFilter
      );
    }

    // Apply date filter
    if (dateRange !== "all") {
      const now = new Date();
      let cutoffDate = new Date();

      switch (dateRange) {
        case "today":
          cutoffDate.setDate(now.getDate() - 1);
          break;
        case "week":
          cutoffDate.setDate(now.getDate() - 7);
          break;
        case "month":
          cutoffDate.setMonth(now.getMonth() - 1);
          break;
        case "year":
          cutoffDate.setFullYear(now.getFullYear() - 1);
          break;
        default:
          cutoffDate = new Date(0); // All time
      }

      result = result.filter(
        (product) => new Date(product.createdAt) >= cutoffDate
      );
    }

    // Apply sorting
    switch (sortOption) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        result.sort((a, b) => (b.sold || 0) - (a.sold || 0));
        break;
      case "rating":
        result.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
        break;
      case "newest":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case "oldest":
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      default:
        break;
    }

    setFilteredProducts(result);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("");
    setPriceRange({ min: "", max: "" });
    setSortOption("newest");
    setDateRange("all");
    setInStockOnly(false);
    setRatingFilter(0);
    setAiSearchResult(null);
    setAiSearchEnabled(false);
  };

  const handlePriceChange = (type, value) => {
    setPriceRange((prev) => ({
      ...prev,
      [type]: value,
    }));
  };

  const handleSortChange = (option) => {
    setSortOption(option);
  };

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="h-48 animate-pulse bg-slate-200/80" />
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row">
            <div className="hidden w-80 shrink-0 animate-pulse rounded-2xl bg-slate-200/90 lg:block lg:h-[520px]" />
            <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div
                  key={i}
                  className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="aspect-[4/5] bg-slate-200" />
                  <div className="space-y-2 p-4">
                    <div className="h-4 rounded bg-slate-200" />
                    <div className="h-4 w-2/3 rounded bg-slate-200" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="relative overflow-hidden border-b border-slate-800/20 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 90% 60% at 50% -30%, rgba(99,102,241,0.35), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300/90">
            Catalog
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Shop all products
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Filter by category and price, sort results, or type a detailed phrase
            for AI-assisted search.
          </p>

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <div className="flex min-h-[52px] flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white px-4 py-2 shadow-lg shadow-black/20">
                <Search
                  className="h-5 w-5 shrink-0 text-slate-400"
                  strokeWidth={2}
                  aria-hidden
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search products or describe what you need…"
                  className="min-w-0 flex-1 border-0 bg-transparent py-2 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    aria-label="Clear search"
                  >
                    <X className="h-5 w-5" strokeWidth={2} />
                  </button>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => performAiSearch(searchQuery)}
                disabled={!searchQuery.trim() || isAiSearching}
                className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-6 text-sm font-semibold text-slate-900 shadow-lg transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isAiSearching ? (
                  <RefreshCw className="h-5 w-5 animate-spin" strokeWidth={2} />
                ) : (
                  <Sparkles className="h-5 w-5 text-indigo-600" strokeWidth={2} />
                )}
                {isAiSearching ? "Searching…" : "Search"}
              </button>
            </div>

            {aiSearchEnabled ? (
              <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-indigo-200">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1">
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
                  AI search (4+ words)
                </span>
                {aiSearchResult?.strategy ? (
                  <span className="rounded-full bg-indigo-500/30 px-2.5 py-0.5 text-xs font-medium text-indigo-100">
                    {aiSearchResult.strategy}
                  </span>
                ) : null}
                {isAiSearching ? (
                  <span className="inline-flex items-center gap-2 text-indigo-200/90">
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    Analyzing…
                  </span>
                ) : null}
              </div>
            ) : (
              <p className="mt-3 text-xs text-slate-400">
                Short queries use instant text match; longer phrases trigger AI
                routing.
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div
            className={`lg:w-1/4 ${
              showAdvancedFilters ? "block" : "hidden lg:block"
            }`}
          >
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-8 border border-gray-200">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <Sliders className="h-5 w-5 mr-2" />
                  Filters
                </h2>
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  Clear All
                </button>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
                  <Tag className="h-4 w-4 mr-2" />
                  Category
                </h3>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                  <button
                    onClick={() => setSelectedCategory("")}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                      !selectedCategory
                        ? "bg-blue-50 text-blue-600 font-medium border border-blue-200"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    All Categories
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category._id}
                      onClick={() => setSelectedCategory(category._id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === category._id
                          ? "bg-blue-50 text-blue-600 font-medium border border-blue-200"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center">
                        <span className="w-2 h-2 rounded-full bg-blue-400 mr-3"></span>
                        {category.name}
                        <span className="ml-auto text-sm text-gray-500">
                          ({category.productCount || 0})
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Price Range
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">
                      Min ($)
                    </label>
                    <input
                      type="number"
                      value={priceRange.min}
                      onChange={(e) => handlePriceChange("min", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="0"
                      min="0"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-1 block">
                      Max ($)
                    </label>
                    <input
                      type="number"
                      value={priceRange.max}
                      onChange={(e) => handlePriceChange("max", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="1000"
                      min="0"
                    />
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[50, 100, 200, 500].map((price) => (
                    <button
                      key={price}
                      onClick={() => handlePriceChange("max", price)}
                      className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:border-blue-300 hover:bg-blue-50"
                    >
                      Under ${price}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  Date Added
                </h3>
                <div className="space-y-2">
                  {[
                    { value: "all", label: "All Time" },
                    { value: "today", label: "Today" },
                    { value: "week", label: "This Week" },
                    { value: "month", label: "This Month" },
                    { value: "year", label: "This Year" },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
                    >
                      <input
                        type="radio"
                        name="dateRange"
                        value={option.value}
                        checked={dateRange === option.value}
                        onChange={(e) => setDateRange(e.target.value)}
                        className="h-4 w-4 text-blue-600"
                      />
                      <span className="ml-3 text-gray-700">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
                  <Star className="h-4 w-4 mr-2" />
                  Minimum Rating
                </h3>
                <div className="flex items-center space-x-2">
                  {[0, 3, 4, 4.5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setRatingFilter(rating)}
                      className={`px-3 py-2 rounded-lg border transition-colors ${
                        ratingFilter === rating
                          ? "border-blue-500 bg-blue-50 text-blue-600"
                          : "border-gray-300 hover:border-blue-300 hover:bg-blue-50"
                      }`}
                    >
                      {rating === 0 ? "Any" : `${rating}+`}
                      {rating > 0 && (
                        <Star className="inline h-4 w-4 ml-1 text-yellow-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stock Filter */}
              <div className="mb-6">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="h-5 w-5 text-blue-600 rounded"
                  />
                  <span className="ml-3 text-gray-700 font-medium">
                    In Stock Only
                  </span>
                </label>
              </div>

              {/* AI Search Results Summary */}
              {aiSearchResult && (
                <div className="border-t pt-4 mt-4">
                  <h3 className="font-semibold text-gray-700 mb-3 flex items-center">
                    <Zap className="h-4 w-4 mr-2 text-purple-500" />
                    AI Search Insights
                  </h3>
                  <div className="space-y-2">
                    {aiSearchResult.keywords?.length > 0 && (
                      <div>
                        <p className="text-sm text-gray-600 mb-1">
                          Keywords detected:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {aiSearchResult.keywords.map((keyword, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {aiSearchResult.filters && (
                      <div className="text-sm text-gray-600">
                        Applied:{" "}
                        {aiSearchResult.filters.category || "Any category"},
                        {aiSearchResult.filters.price?.min
                          ? ` $${aiSearchResult.filters.price.min}+`
                          : ""}
                        {aiSearchResult.filters.price?.max
                          ? ` up to $${aiSearchResult.filters.price.max}`
                          : ""}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Mobile Filter Toggle and Stats */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="w-full px-4 py-3 bg-white rounded-xl shadow border flex items-center justify-between"
              >
                <div className="flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  {showAdvancedFilters ? "Hide Filters" : "Show Filters"}
                </div>
                <div className="text-sm text-gray-600">
                  {filteredProducts.length} products
                </div>
              </button>
            </div>

            {/* Toolbar */}
            <div className="bg-white rounded-xl shadow p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {aiSearchResult ? "AI Search Results" : "All Products"}
                  </h2>
                  <p className="text-gray-600">
                    {filteredProducts.length} products found
                    {searchQuery && ` for "${searchQuery}"`}
                    {aiSearchResult && " using AI"}
                  </p>
                </div>

                <div className="flex items-center space-x-4">
                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-gray-100 p-1 rounded-lg">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded-md ${
                        viewMode === "grid" ? "bg-white shadow" : ""
                      }`}
                    >
                      <Grid className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded-md ${
                        viewMode === "list" ? "bg-white shadow" : ""
                      }`}
                    >
                      <List className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <select
                      value={sortOption}
                      onChange={(e) => handleSortChange(e.target.value)}
                      className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
                    >
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="price_asc">Price: Low to High</option>
                      <option value="price_desc">Price: High to Low</option>
                      <option value="popular">Most Popular</option>
                      <option value="rating">Highest Rated</option>
                    </select>
                    <ArrowUpDown className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              <div className="flex flex-wrap gap-2 mt-4">
                {searchQuery && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center">
                    Search: {searchQuery}
                    <button onClick={() => setSearchQuery("")} className="ml-2">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {selectedCategory && (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center">
                    {categories.find((c) => c._id === selectedCategory)?.name}
                    <button
                      onClick={() => setSelectedCategory("")}
                      className="ml-2"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {(priceRange.min || priceRange.max) && (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm flex items-center">
                    Price: {priceRange.min || "0"}-{priceRange.max || "∞"}
                    <button
                      onClick={() => setPriceRange({ min: "", max: "" })}
                      className="ml-2"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {ratingFilter > 0 && (
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center">
                    Rating: {ratingFilter}+
                    <button onClick={() => setRatingFilter(0)} className="ml-2">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {inStockOnly && (
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm flex items-center">
                    In Stock Only
                    <button
                      onClick={() => setInStockOnly(false)}
                      className="ml-2"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
                {dateRange !== "all" && (
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm flex items-center">
                    {dateRange.charAt(0).toUpperCase() + dateRange.slice(1)}
                    <button
                      onClick={() => setDateRange("all")}
                      className="ml-2"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}
              </div>
            </div>

            {/* AI Search Indicator */}
            {aiSearchEnabled && (
              <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl">
                <div className="flex items-center">
                  <Sparkles className="h-6 w-6 text-purple-600 mr-3" />
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      AI Search Active
                    </h3>
                    <p className="text-sm text-gray-600">
                      Understanding natural language queries and applying
                      intelligent filters
                    </p>
                  </div>
                  <button
                    onClick={() => setAiSearchEnabled(false)}
                    className="ml-auto text-sm text-purple-600 hover:text-purple-800"
                  >
                    Switch to basic search
                  </button>
                </div>
              </div>
            )}

            {/* Products Grid/List */}
            {filteredProducts.length > 0 ? (
              <>
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {currentProducts.map((product) => (
                      <ProductCard key={product._id} product={product} />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {currentProducts.map((product) => (
                      <ProductListItem key={product._id} product={product} />
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center mt-8 space-x-2">
                    <button
                      onClick={() => paginate(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>

                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }

                      return (
                        <button
                          key={pageNum}
                          onClick={() => paginate(pageNum)}
                          className={`w-10 h-10 rounded-lg ${
                            currentPage === pageNum
                              ? "bg-blue-600 text-white"
                              : "border border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    <button
                      onClick={() => paginate(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                )}

                {/* Product Stats */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-white p-4 rounded-xl shadow border">
                    <div className="text-sm text-gray-600">Total Products</div>
                    <div className="text-2xl font-bold text-gray-800">
                      {filteredProducts.length}
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow border">
                    <div className="text-sm text-gray-600">Avg Price</div>
                    <div className="text-2xl font-bold text-gray-800">
                      ${averagePrice}
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow border">
                    <div className="text-sm text-gray-600">Avg Rating</div>
                    <div className="text-2xl font-bold text-gray-800">
                      {(
                        filteredProducts.reduce(
                          (sum, p) => sum + (p.averageRating || 0),
                          0
                        ) / filteredProducts.length || 0
                      ).toFixed(1)}
                      <Star className="inline h-5 w-5 ml-1 text-yellow-400" />
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-xl shadow border">
                    <div className="text-sm text-gray-600">In Stock</div>
                    <div className="text-2xl font-bold text-gray-800">
                      {
                        filteredProducts.filter((p) => (p.quantity || 0) > 0)
                          .length
                      }
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Package className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No products found
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  {searchQuery
                    ? `No results found for "${searchQuery}". Try different keywords or adjust your filters.`
                    : "Try adjusting your search or filter criteria to find more products."}
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    onClick={clearAllFilters}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Clear All Filters
                  </button>
                  <Link
                    to="/ai-recommendation"
                    className="px-6 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50"
                  >
                    <Sparkles className="inline h-4 w-4 mr-2" />
                    Get AI Recommendations
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Product List Item Component for List View
const ProductListItem = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const mainImage =
    product.photo?.[0]?.signedUrl || "/placeholder-product.svg";

  return (
    <Link to={`/product/${product._id}`}>
      <div className="bg-white rounded-xl mt-5 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Product Image */}
          <div className="md:w-1/4 relative">
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-48 md:h-full object-cover"
            />
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsWishlisted(!isWishlisted);
              }}
              className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:bg-gray-50"
            >
              <Heart
                className={`h-4 w-4 ${
                  isWishlisted ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </button>
          </div>

          {/* Product Details */}
          <div className="md:w-3/4 p-6">
            <div className="flex flex-col h-full">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="text-sm text-gray-500 mb-1">
                      {product.category?.name || "Uncategorized"}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {product.name}
                    </h3>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    ${Number(product.price).toFixed(2)}
                  </div>
                </div>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {product.desc}
                </p>

                <div className="flex items-center space-x-6 mb-4">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-yellow-400 mr-1" />
                    <span className="font-medium">
                      {Number(product.averageRating || 0).toFixed(1)}
                    </span>
                    <span className="text-gray-500 ml-1">
                      ({product.rateNumber || 0} reviews)
                    </span>
                  </div>
                  <div className="text-gray-600">
                    <ShoppingCart className="inline h-4 w-4 mr-1" />
                    {product.sold || 0} sold
                  </div>
                  <div className="text-gray-600">
                    <Package className="inline h-4 w-4 mr-1" />
                    {product.quantity || 0} in stock
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-600 hover:text-blue-600">
                    <Eye className="h-5 w-5" />
                  </button>
                  <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
                    Add to Compare
                  </button>
                </div>
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductListPage;
