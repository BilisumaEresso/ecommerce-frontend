import { ArrowUpDown, Grid, List, X } from "lucide-react";

const Toolbar = ({
  aiSearchResult,
  searchQuery,
  filteredCount,
  viewMode,
  onViewModeChange,
  sortOption,
  onSortChange,
  categories,
  selectedCategory,
  onRemoveCategory,
  priceRange,
  onClearPrice,
  ratingFilter,
  onClearRating,
  inStockOnly,
  onClearStock,
  dateRange,
  onClearDate,
  onClearSearch,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 mb-6 border border-slate-200/60">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            {aiSearchResult ? "AI Search Results" : "All Products"}
          </h2>
          <p className="text-slate-600">
            {filteredCount} products found
            {searchQuery && ` for "${searchQuery}"`}
            {aiSearchResult && " using AI"}
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => onViewModeChange("grid")}
              className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-white shadow" : ""}`}
            >
              <Grid className="h-5 w-5" />
            </button>
            <button
              onClick={() => onViewModeChange("list")}
              className={`p-2 rounded-lg ${viewMode === "list" ? "bg-white shadow" : ""}`}
            >
              <List className="h-5 w-5" />
            </button>
          </div>

          <div className="relative">
            <select
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value)}
              className="pl-10 pr-8 py-2 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 appearance-none outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
            </select>
            <ArrowUpDown className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
          </div>
        </div>
      </div>

      {/* Active Filters */}
      <div className="flex flex-wrap gap-2 mt-4">
        {searchQuery && (
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center">
            Search: {searchQuery}
            <button onClick={onClearSearch} className="ml-2">
              <X className="h-3 w-3" />
            </button>
          </span>
        )}
        {selectedCategory && (
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm flex items-center">
            {categories.find((c) => c._id === selectedCategory)?.name}
            <button onClick={onRemoveCategory} className="ml-2">
              <X className="h-3 w-3" />
            </button>
          </span>
        )}
        {(priceRange.min || priceRange.max) && (
          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm flex items-center">
            Price: {priceRange.min || "0"}-{priceRange.max || "∞"}
            <button onClick={onClearPrice} className="ml-2">
              <X className="h-3 w-3" />
            </button>
          </span>
        )}
        {ratingFilter > 0 && (
          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center">
            Rating: {ratingFilter}+
            <button onClick={onClearRating} className="ml-2">
              <X className="h-3 w-3" />
            </button>
          </span>
        )}
        {inStockOnly && (
          <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm flex items-center">
            In Stock Only
            <button onClick={onClearStock} className="ml-2">
              <X className="h-3 w-3" />
            </button>
          </span>
        )}
        {dateRange !== "all" && (
          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm flex items-center">
            {dateRange.charAt(0).toUpperCase() + dateRange.slice(1)}
            <button onClick={onClearDate} className="ml-2">
              <X className="h-3 w-3" />
            </button>
          </span>
        )}
      </div>
    </div>
  );
};

export default Toolbar;
