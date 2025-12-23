// src/components/ProductCard.jsx
import { Link } from "react-router-dom";
import { Star, ShoppingCart, Heart, Eye, Package } from "lucide-react";
import { useState } from "react";

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const mainImage = product.photo?.[0]?.signedUrl || "/api/placeholder/300/300";
  const rating = product.averageRating || 0;
  const reviews = product.rateNumber || 0;
  const isInStock = (product.quantity || 0) > 0;
  const soldCount = product.sold || 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    // Add to cart logic
    console.log("Added to cart:", product._id);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    // Quick view logic
    console.log("Quick view:", product._id);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    setIsWishlisted(!isWishlisted);
    // Wishlist logic
  };

  return (
    <Link to={`/product/${product._id}`}>
      <div
        className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Product Image */}
        <div className="relative overflow-hidden bg-gray-100">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {!isInStock && (
              <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded">
                Out of Stock
              </span>
            )}
            {soldCount > 100 && (
              <span className="px-2 py-1 bg-orange-500 text-white text-xs font-bold rounded">
                Best Seller
              </span>
            )}
            {product.averageRating >= 4.5 && (
              <span className="px-2 py-1 bg-green-500 text-white text-xs font-bold rounded">
                Top Rated
              </span>
            )}
          </div>

          {/* Quick Actions */}
          <div
            className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${
              isHovered
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-4"
            }`}
          >
            <button
              onClick={handleQuickView}
              className="p-2 bg-white rounded-full shadow hover:bg-gray-50 transition-colors"
              title="Quick View"
            >
              <Eye className="h-4 w-4" />
            </button>
            <button
              onClick={handleWishlist}
              className={`p-2 rounded-full shadow transition-colors ${
                isWishlisted
                  ? "bg-pink-500 text-white hover:bg-pink-600"
                  : "bg-white hover:bg-gray-50"
              }`}
              title="Add to Wishlist"
            >
              <Heart
                className={`h-4 w-4 ${isWishlisted ? "fill-white" : ""}`}
              />
            </button>
          </div>

          {/* Stock Indicator */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Package className="h-3 w-3 mr-1" />
                {isInStock ? `${product.quantity} in stock` : "Out of stock"}
              </div>
              {soldCount > 0 && <span>{soldCount} sold</span>}
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          {product.category?.name && (
            <div className="text-xs text-gray-500 mb-1 truncate">
              {product.category.name}
            </div>
          )}

          {/* Product Name */}
          <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.desc || "No description available"}
          </p>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-4 w-4 ${
                    star <= rating
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">({reviews})</span>
          </div>

          {/* Price & Action */}
          <div className="flex justify-between items-center">
            <div>
              <span className="text-xl font-bold text-gray-900">
                ${product.price?.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="ml-2 text-sm text-gray-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!isInStock}
              className={`p-2 rounded-lg transition-colors ${
                isInStock
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
              title={isInStock ? "Add to cart" : "Out of stock"}
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Add to Cart Button (Mobile/Tablet) */}
        <button
          onClick={handleAddToCart}
          disabled={!isInStock}
          className={`w-full py-3 text-center font-medium transition-colors ${
            isInStock
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {isInStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
