import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Star, ShoppingCart, Package, Eye } from "lucide-react";

const ProductListItem = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const mainImage = product.photo?.[0]?.signedUrl || "/placeholder-product.svg";

  return (
    <Link to={`/product/${product._id}`}>
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-slate-200/60 group">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/4 relative overflow-hidden">
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsWishlisted(!isWishlisted);
              }}
              className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full shadow hover:bg-white transition-colors"
            >
              <Heart
                className={`h-4 w-4 ${isWishlisted ? "fill-red-500 text-red-500" : "text-slate-600"}`}
              />
            </button>
          </div>

          <div className="md:w-3/4 p-6">
            <div className="flex flex-col h-full">
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="text-sm text-slate-400 mb-1">
                      {product.category?.name || "Uncategorized"}
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
                      {product.name}
                    </h3>
                  </div>
                  <div className="text-2xl font-bold text-indigo-600">
                    ${Number(product.price).toFixed(2)}
                  </div>
                </div>

                <p className="text-slate-600 mb-4 line-clamp-2">
                  {product.desc}
                </p>

                <div className="flex items-center space-x-6 mb-4 text-sm">
                  <div className="flex items-center">
                    <Star className="h-5 w-5 text-amber-400 mr-1" />
                    <span className="font-medium text-slate-700">
                      {Number(product.averageRating || 0).toFixed(1)}
                    </span>
                    <span className="text-slate-400 ml-1">
                      ({product.rateNumber || 0})
                    </span>
                  </div>
                  <div className="text-slate-600">
                    <ShoppingCart className="inline h-4 w-4 mr-1" />
                    {product.sold || 0} sold
                  </div>
                  <div className="text-slate-600">
                    <Package className="inline h-4 w-4 mr-1" />
                    {product.quantity || 0} in stock
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={(e) => e.preventDefault()}
                    className="p-2 text-slate-400 hover:text-indigo-600 rounded-lg hover:bg-indigo-50"
                  >
                    <Eye className="h-5 w-5" />
                  </button>
                  <button
                    onClick={(e) => e.preventDefault()}
                    className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-xl hover:bg-indigo-50 text-sm font-medium"
                  >
                    Add to Compare
                  </button>
                </div>
                <button
                  onClick={(e) => e.preventDefault()}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 flex items-center text-sm font-medium shadow-md"
                >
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

export default ProductListItem;
