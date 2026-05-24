import { Package, ShoppingCart, Star, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../../../components/ProductCard";
import ProductListItem from "./ProductListItem";

const ProductList = ({
  filteredProducts,
  currentProducts,
  viewMode,
  totalPages,
  currentPage,
  onPaginate,
  searchQuery,
  aiSearchEnabled,
  onDisableAiSearch,
  onClearAllFilters,
}) => {
  const averagePrice = filteredProducts.length
    ? (
        filteredProducts.reduce((sum, p) => sum + Number(p.price || 0), 0) /
        filteredProducts.length
      ).toFixed(2)
    : "0.00";

  if (filteredProducts.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-slate-300 mb-4">
          <Package className="h-16 w-16 mx-auto" />
        </div>
        <h3 className="text-xl font-semibold text-slate-700 mb-2">
          No products found
        </h3>
        <p className="text-slate-600 mb-6 max-w-md mx-auto">
          {searchQuery
            ? `No results found for "${searchQuery}". Try different keywords or adjust your filters.`
            : "Try adjusting your search or filter criteria to find more products."}
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={onClearAllFilters}
            className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
          >
            Clear All Filters
          </button>
          <Link
            to="/ai-recommendation"
            className="px-6 py-2 border border-indigo-600 text-indigo-600 rounded-xl hover:bg-indigo-50"
          >
            <Sparkles className="inline h-4 w-4 mr-2" />
            Get AI Recommendations
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {aiSearchEnabled && (
        <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-2xl backdrop-blur-sm">
          <div className="flex items-center">
            <Sparkles className="h-6 w-6 text-purple-600 mr-3" />
            <div>
              <h3 className="font-semibold text-slate-800">AI Search Active</h3>
              <p className="text-sm text-slate-600">
                Understanding natural language queries and applying intelligent
                filters
              </p>
            </div>
            <button
              onClick={onDisableAiSearch}
              className="ml-auto text-sm text-purple-600 hover:text-purple-800"
            >
              Switch to basic search
            </button>
          </div>
        </div>
      )}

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
            onClick={() => onPaginate(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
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
                onClick={() => onPaginate(pageNum)}
                className={`w-10 h-10 rounded-xl ${
                  currentPage === pageNum
                    ? "bg-indigo-600 text-white shadow-md"
                    : "border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => onPaginate(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/60">
          <div className="text-sm text-slate-500">Total Products</div>
          <div className="text-2xl font-bold text-slate-800">
            {filteredProducts.length}
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/60">
          <div className="text-sm text-slate-500">Avg Price</div>
          <div className="text-2xl font-bold text-slate-800">
            ${averagePrice}
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/60">
          <div className="text-sm text-slate-500">Avg Rating</div>
          <div className="text-2xl font-bold text-slate-800">
            {(
              filteredProducts.reduce(
                (sum, p) => sum + (p.averageRating || 0),
                0,
              ) / filteredProducts.length || 0
            ).toFixed(1)}
            <Star className="inline h-5 w-5 ml-1 text-amber-400" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/60">
          <div className="text-sm text-slate-500">In Stock</div>
          <div className="text-2xl font-bold text-slate-800">
            {filteredProducts.filter((p) => (p.quantity || 0) > 0).length}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductList;
