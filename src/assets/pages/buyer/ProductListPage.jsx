import { debounce } from "lodash";
import { Filter } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { categoryAPI, productAPI } from "../../../services/apiHelpers";
import HeroSection from "./components/HeroSection";
import FilterSidebar from "./components/FilterSidebar";
import Toolbar from "./components/Toolbar";
import ProductList from "./components/ProductList";
import { useAuth } from "../../context/AuthContext";

const ProductListPage = () => {
  const { isAuthenticated } = useAuth();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(12);
  const [viewMode, setViewMode] = useState("grid");
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [aiSearchEnabled, setAiSearchEnabled] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [sortOption, setSortOption] = useState("newest");
  const [dateRange, setDateRange] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [ratingFilter, setRatingFilter] = useState(0);

  const [aiSearchResult, setAiSearchResult] = useState(null);
  const [isAiSearching, setIsAiSearching] = useState(false);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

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
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      if (response.data.categories) setCategories(response.data.categories);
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
          if (response.data.products?.length)
            setFilteredProducts(response.data.products);
        }
      } catch (err) {
        toast.error(
          err.response?.data?.message || err.message || "AI search failed",
        );
      } finally {
        setIsAiSearching(false);
      }
    }, 1000),
    [],
  );

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    const isComplex = query.trim().split(" ").length > 3;
    setAiSearchEnabled(isComplex);
    if (isComplex) performAiSearch(query);
    else setAiSearchResult(null);
  };

  const applyFilters = () => {
    let result = [...products];
    if (aiSearchResult && aiSearchEnabled)
      result = aiSearchResult.products || result;
    if (searchQuery && (!aiSearchEnabled || !aiSearchResult)) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name?.toLowerCase().includes(query) ||
          p.desc?.toLowerCase().includes(query) ||
          p.category?.name?.toLowerCase().includes(query),
      );
    }
    if (selectedCategory)
      result = result.filter((p) => p.category?._id === selectedCategory);
    if (priceRange.min)
      result = result.filter((p) => p.price >= parseFloat(priceRange.min));
    if (priceRange.max)
      result = result.filter((p) => p.price <= parseFloat(priceRange.max));
    if (inStockOnly) result = result.filter((p) => (p.quantity || 0) > 0);
    if (ratingFilter > 0)
      result = result.filter((p) => (p.averageRating || 0) >= ratingFilter);
    if (dateRange !== "all") {
      const now = new Date();
      let cutoff = new Date();
      switch (dateRange) {
        case "today":
          cutoff.setDate(now.getDate() - 1);
          break;
        case "week":
          cutoff.setDate(now.getDate() - 7);
          break;
        case "month":
          cutoff.setMonth(now.getMonth() - 1);
          break;
        case "year":
          cutoff.setFullYear(now.getFullYear() - 1);
          break;
        default:
          cutoff = new Date(0);
      }
      result = result.filter((p) => new Date(p.createdAt) >= cutoff);
    }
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
    setCurrentPage(1);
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

  const handlePriceChange = (type, value) =>
    setPriceRange((prev) => ({ ...prev, [type]: value }));

  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-[400px] skeleton opacity-50" />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-10 lg:flex-row">
            <div className="hidden w-72 shrink-0 skeleton rounded-3xl lg:block lg:h-[600px]" />
            <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4 lg:gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
                >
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
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onClearSearch={() => setSearchQuery("")}
        aiSearchEnabled={aiSearchEnabled}
        isAiSearching={isAiSearching}
        onAiSearch={() => performAiSearch(searchQuery)}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          <div
            className={`lg:w-1/4 ${showAdvancedFilters ? "block" : "hidden lg:block"}`}
          >
            <FilterSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              priceRange={priceRange}
              onPriceChange={handlePriceChange}
              dateRange={dateRange}
              onDateRangeChange={setDateRange}
              ratingFilter={ratingFilter}
              onRatingFilterChange={setRatingFilter}
              inStockOnly={inStockOnly}
              onStockToggle={(e) => setInStockOnly(e.target.checked)}
              aiSearchResult={aiSearchResult}
              onClearAll={clearAllFilters}
            />
          </div>

          <div className="lg:w-3/4">
            {/* Mobile filter toggle */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="w-full px-4 py-3 bg-white rounded-2xl shadow border border-slate-200 flex items-center justify-between"
              >
                <div className="flex items-center">
                  <Filter className="h-5 w-5 mr-2 text-slate-600" />
                  {showAdvancedFilters ? "Hide Filters" : "Show Filters"}
                </div>
                <div className="text-sm text-slate-600">
                  {filteredProducts.length} products
                </div>
              </button>
            </div>

            <Toolbar
              aiSearchResult={aiSearchResult}
              searchQuery={searchQuery}
              filteredCount={filteredProducts.length}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              sortOption={sortOption}
              onSortChange={setSortOption}
              categories={categories}
              selectedCategory={selectedCategory}
              onRemoveCategory={() => setSelectedCategory("")}
              priceRange={priceRange}
              onClearPrice={() => setPriceRange({ min: "", max: "" })}
              ratingFilter={ratingFilter}
              onClearRating={() => setRatingFilter(0)}
              inStockOnly={inStockOnly}
              onClearStock={() => setInStockOnly(false)}
              dateRange={dateRange}
              onClearDate={() => setDateRange("all")}
              onClearSearch={() => setSearchQuery("")}
            />

            <ProductList
              filteredProducts={filteredProducts}
              currentProducts={currentProducts}
              viewMode={viewMode}
              totalPages={totalPages}
              currentPage={currentPage}
              onPaginate={setCurrentPage}
              searchQuery={searchQuery}
              aiSearchEnabled={aiSearchEnabled}
              onDisableAiSearch={() => setAiSearchEnabled(false)}
              onClearAllFilters={clearAllFilters}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductListPage;
