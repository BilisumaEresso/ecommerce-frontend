import { Sliders, Tag, DollarSign, Calendar, Star, Zap } from "lucide-react";

const FilterSidebar = ({
  categories,
  selectedCategory,
  onSelectCategory,
  priceRange,
  onPriceChange,
  dateRange,
  onDateRangeChange,
  ratingFilter,
  onRatingFilterChange,
  inStockOnly,
  onStockToggle,
  aiSearchResult,
  onClearAll,
}) => {
  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl p-6 sticky top-8 border border-slate-200/60">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-slate-800 flex items-center">
          <Sliders className="h-5 w-5 mr-2 text-indigo-600" />
          Filters
        </h2>
        <button
          onClick={onClearAll}
          className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Category */}
      <div className="mb-6">
        <h3 className="font-semibold text-slate-700 mb-3 flex items-center">
          <Tag className="h-4 w-4 mr-2" />
          Category
        </h3>
        <div className="space-y-1 max-h-60 overflow-y-auto pr-2 scrollbar-thin">
          <button
            onClick={() => onSelectCategory("")}
            className={`w-full text-left px-3 py-2 rounded-xl transition-colors ${
              !selectedCategory
                ? "bg-indigo-50 text-indigo-600 font-medium border border-indigo-200"
                : "hover:bg-slate-50"
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => onSelectCategory(cat._id)}
              className={`w-full text-left px-3 py-2 rounded-xl transition-colors ${
                selectedCategory === cat._id
                  ? "bg-indigo-50 text-indigo-600 font-medium border border-indigo-200"
                  : "hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center">
                <span className="w-2 h-2 rounded-full bg-indigo-400 mr-3"></span>
                {cat.name}
                <span className="ml-auto text-sm text-slate-400">
                  ({cat.productCount || 0})
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="mb-6">
        <h3 className="font-semibold text-slate-700 mb-3 flex items-center">
          <DollarSign className="h-4 w-4 mr-2" />
          Price Range
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm text-slate-600 mb-1 block">Min ($)</label>
            <input
              type="number"
              value={priceRange.min}
              onChange={(e) => onPriceChange("min", e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              placeholder="0"
              min="0"
            />
          </div>
          <div>
            <label className="text-sm text-slate-600 mb-1 block">Max ($)</label>
            <input
              type="number"
              value={priceRange.max}
              onChange={(e) => onPriceChange("max", e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none"
              placeholder="1000"
              min="0"
            />
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {[50, 100, 200, 500].map((price) => (
            <button
              key={price}
              onClick={() => onPriceChange("max", price)}
              className="px-3 py-1 text-sm border border-slate-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50 transition-colors"
            >
              Under ${price}
            </button>
          ))}
        </div>
      </div>

      {/* Date */}
      <div className="mb-6">
        <h3 className="font-semibold text-slate-700 mb-3 flex items-center">
          <Calendar className="h-4 w-4 mr-2" />
          Date Added
        </h3>
        <div className="space-y-1">
          {[
            { value: "all", label: "All Time" },
            { value: "today", label: "Today" },
            { value: "week", label: "This Week" },
            { value: "month", label: "This Month" },
            { value: "year", label: "This Year" },
          ].map((option) => (
            <label
              key={option.value}
              className="flex items-center cursor-pointer hover:bg-slate-50 p-2 rounded-xl"
            >
              <input
                type="radio"
                name="dateRange"
                value={option.value}
                checked={dateRange === option.value}
                onChange={(e) => onDateRangeChange(e.target.value)}
                className="h-4 w-4 text-indigo-600"
              />
              <span className="ml-3 text-slate-700">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="mb-6">
        <h3 className="font-semibold text-slate-700 mb-3 flex items-center">
          <Star className="h-4 w-4 mr-2" />
          Minimum Rating
        </h3>
        <div className="flex items-center space-x-2">
          {[0, 3, 4, 4.5].map((rating) => (
            <button
              key={rating}
              onClick={() => onRatingFilterChange(rating)}
              className={`px-3 py-2 rounded-xl border transition-colors ${
                ratingFilter === rating
                  ? "border-indigo-500 bg-indigo-50 text-indigo-600"
                  : "border-slate-200 hover:border-indigo-300 hover:bg-indigo-50"
              }`}
            >
              {rating === 0 ? "Any" : `${rating}+`}
              {rating > 0 && (
                <Star className="inline h-4 w-4 ml-1 text-amber-400" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Stock */}
      <div className="mb-6">
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={onStockToggle}
            className="h-5 w-5 text-indigo-600 rounded"
          />
          <span className="ml-3 text-slate-700 font-medium">In Stock Only</span>
        </label>
      </div>

      {/* AI Insights */}
      {aiSearchResult && (
        <div className="border-t border-slate-200 pt-4 mt-4">
          <h3 className="font-semibold text-slate-700 mb-3 flex items-center">
            <Zap className="h-4 w-4 mr-2 text-purple-500" />
            AI Search Insights
          </h3>
          <div className="space-y-2">
            {aiSearchResult.keywords?.length > 0 && (
              <div>
                <p className="text-sm text-slate-600 mb-1">
                  Keywords detected:
                </p>
                <div className="flex flex-wrap gap-1">
                  {aiSearchResult.keywords.map((k, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-lg"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {aiSearchResult.filters && (
              <div className="text-sm text-slate-600">
                Applied: {aiSearchResult.filters.category || "Any category"},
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
  );
};

export default FilterSidebar;
