// src/components/ProductCard.jsx
import { Link } from "react-router-dom";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  const mainImage = product.photo?.[0]?.signedUrl || "/api/placeholder/300/300";
  const rating = product.averageRating || 0;
  const reviews = product.rateNumber || 0;

  return (
    <Link to={`/product/${product._id}`} className="group">
      <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Image */}
        <div className="relative overflow-hidden bg-gray-100">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3">
            {product.sold > 50 && (
              <span className="px-2 py-1 bg-orange-500 text-white text-xs font-bold rounded">
                Trending
              </span>
            )}
          </div>

          {/* Wishlist Button */}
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

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          {product.category?.name && (
            <div className="text-xs text-gray-500 mb-1 truncate">
              {product.category.name}
            </div>
          )}

          {/* Name */}
          <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1 group-hover:text-blue-600">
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
                ${product.price?.toFixed(2) || "0.00"}
              </span>
            </div>

            <button
              onClick={(e) => {
                e.preventDefault();
                // Add to cart logic
              }}
              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <ShoppingCart className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
